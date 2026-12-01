import "jsr:@supabase/functions-js/edge-runtime.d.ts";

// HardFit coach: recebe o prompt (e imagens) do app e chama a IA.
// Usa a API do Claude se ANTHROPIC_API_KEY existir; senão, o Gemini gratuito do Google (GEMINI_API_KEY).
// No Gemini, tenta de novo e troca de modelo gratuito quando um deles está sobrecarregado ou lento.
// json: true pede resposta em JSON puro (avaliação por foto, calorias, planos) e dá mais espaço para a resposta.
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function viaClaude(key: string, prompt: string, images: string[], tier: string) {
  const model = tier === "quick" ? "claude-haiku-5-5" : "claude-sonnet-5-5";
  const content = [
    ...images.map((data) => ({ type: "image", source: { type: "base64", media_type: "image/jpeg", data } })),
    { type: "text", text: prompt },
  ];
  const r = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
    body: JSON.stringify({ model, max_tokens: tier === "complex" ? 6000 : 2000, messages: [{ role: "user", content }] }),
  });
  const out = await r.json().catch(() => ({}));
  if (!r.ok) {
    const msg = out?.error?.message || "Erro na API do Claude";
    return { err: { code: r.status === 429 ? "rate_limited" : /credit|balance/i.test(msg) ? "no_credit" : "api_error", message: msg }, status: r.status === 429 ? 429 : 502 };
  }
  return { text: (out.content || []).filter((b: { type: string }) => b.type === "text").map((b: { text: string }) => b.text).join(""), model, stop: out.stop_reason };
}

const GEMINI_MODELS = () => {
  const pref = Deno.env.get("GEMINI_MODEL");
  const list = ["gemini-3.6-flash", "gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
  return pref ? [pref, ...list.filter((m) => m !== pref)] : list;
};

async function viaGemini(key: string, prompt: string, images: string[], tier: string, asJson: boolean) {
  const parts = [...images.map((data) => ({ inline_data: { mime_type: "image/jpeg", data } })), { text: prompt }];
  const generationConfig: Record<string, unknown> = { maxOutputTokens: tier === "complex" ? 24000 : 8000 };
  if (asJson) generationConfig.responseMimeType = "application/json";
  const body = JSON.stringify({ contents: [{ role: "user", parts }], generationConfig });
  let last = { code: "api_error", message: "Erro na API do Gemini" }, lastStatus = 502;
  const t0 = Date.now(), BUDGET = 100000; // o celular desiste se demorar demais: no máximo ~100 s no total
  for (const model of GEMINI_MODELS()) {
    for (let attempt = 0; attempt < 2; attempt++) {
      const left = BUDGET - (Date.now() - t0);
      if (left < 8000) break;
      let r: Response;
      try {
        r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
          method: "POST", headers: { "x-goog-api-key": key, "content-type": "application/json" }, body,
          signal: AbortSignal.timeout(Math.min(tier === "complex" ? 70000 : 40000, left)),
        });
      } catch (e) {
        console.log(JSON.stringify({ model, timeout: true, ms: Date.now() - t0 }));
        last = { code: "overloaded", message: "A IA demorou demais para responder" }; lastStatus = 503;
        break; // demorou: passa para o próximo modelo
      }
      const out = await r.json().catch(() => ({}));
      if (!r.ok) console.log(JSON.stringify({ model, status: r.status, ms: Date.now() - t0, msg: String(out?.error?.message || "").slice(0, 160) }));
      if (r.ok) {
        const cand = out.candidates?.[0];
        const text = (cand?.content?.parts || []).filter((p: { thought?: boolean }) => !p.thought).map((p: { text?: string }) => p.text || "").join("");
        const stop = cand?.finishReason || out.promptFeedback?.blockReason || "";
        console.log(JSON.stringify({ model, tier, json: asJson, images: images.length, stop, chars: text.length, ms: Date.now() - t0 }));
        if (text && stop !== "MAX_TOKENS") return { text, model, stop };
        if (/SAFETY|PROHIBITED|BLOCK/i.test(stop)) { last = { code: "blocked", message: "A IA do Google recusou as imagens (filtro de segurança). Tente com short ou bermuda e fundo neutro." }; lastStatus = 422; break; }
        last = { code: "empty", message: stop === "MAX_TOKENS" ? "A resposta da IA ficou grande demais e veio cortada" : "A IA não devolveu texto" };
        if (text) return { text, model, stop };
        break;
      }
      const msg = out?.error?.message || "Erro na API do Gemini";
      last = { code: r.status === 429 ? "rate_limited" : r.status === 503 ? "overloaded" : "api_error", message: msg };
      lastStatus = r.status === 429 ? 429 : 503;
      if ((r.status === 503 || r.status === 500) && attempt === 0) { await sleep(1200); continue; }
      break;
    }
    if (last.code === "blocked" || Date.now() - t0 > BUDGET - 8000) break;
    if (last.code === "api_error" && !/not found|not supported|unavailable|quota|exhausted/i.test(last.message)) break;
  }
  return { err: last, status: lastStatus };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ code: "method", message: "Use POST" }, 405);
  const claudeKey = Deno.env.get("ANTHROPIC_API_KEY"), geminiKey = Deno.env.get("GEMINI_API_KEY");
  if (!claudeKey && !geminiKey) return json({ code: "no_key", message: "Nenhuma chave de IA configurada" }, 503);
  let body: { prompt?: string; images?: string[]; tier?: string; json?: boolean };
  try { body = await req.json(); } catch { return json({ code: "bad_json", message: "Corpo inválido" }, 400); }
  const prompt = String(body.prompt || "").slice(0, 120000);
  if (!prompt) return json({ code: "empty", message: "Prompt vazio" }, 400);
  const images = (body.images || []).slice(0, 8);
  const tier = body.tier || "default";
  const r = claudeKey ? await viaClaude(claudeKey, prompt, images, tier) : await viaGemini(geminiKey!, prompt, images, tier, !!body.json);
  if ("err" in r && r.err) return json(r.err, r.status);
  return json({ text: r.text, model: r.model, stop: r.stop });
});
