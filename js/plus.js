/* ===== v36: check-in que enxerga o treino do dia, treinos por categoria, GLP-1, macros e fibras,
   nota da alimentação, trocas do cardápio, calendário de frequência e menu em pílula.
   Base: plano alimentar do nutricionista e prescrição do médico. O app nunca muda dose. ===== */

/* ---------- macros do plano do nutri (por opção de refeição, mesmas kcal e proteína do MEAL_K) ---------- */
const MEAL_M=[[{c:40,g:14,f:12},{c:78,g:6,f:11}],[{c:66,g:10,f:11}],[{c:62,g:6,f:5},{c:40,g:10,f:8}],[{c:50,g:5,f:6}],[{c:26,g:1,f:1}]];
function mealMacro(k,i){const m=((S.days[k]||{}).meals)||{};const o=Math.min(m['o'+i]||0,MEAL_K[i].length-1);return{k:MEAL_K[i][o].k,p:MEAL_K[i][o].p,...MEAL_M[i][o]}}
function dayMacros(k){const m=((S.days[k]||{}).meals)||{};const F=foodsOn(k);const t={p:0,c:0,g:0,f:0},meta={p:0,c:0,g:0,f:0};
 for(let i=0;i<5;i++){const pl=mealMacro(k,i);if(i<4)['p','c','g','f'].forEach(x=>meta[x]+=pl[x]);const fs=F.filter(f=>f.meal===i);
  if(fs.length)fs.forEach(f=>['p','c','g','f'].forEach(x=>t[x]+=+f.r[x]||0));else if(m[i])['p','c','g','f'].forEach(x=>t[x]+=pl[x])}
 F.filter(f=>f.meal===5||f.meal==null).forEach(f=>['p','c','g','f'].forEach(x=>t[x]+=+f.r[x]||0));
 meta.f=Math.max(meta.f,30);Object.keys(t).forEach(x=>t[x]=Math.round(t[x]));return{...t,meta}}
function ring(v,max,cor,lab,sub){const p=Math.max(0,Math.min(1,max?v/max:0));const r=24,C=2*Math.PI*r;
 return`<div style="text-align:center;flex:1;min-width:0"><svg viewBox="0 0 60 60" width="60" height="60"><circle cx="30" cy="30" r="${r}" fill="none" stroke="var(--s3)" stroke-width="6"/><circle cx="30" cy="30" r="${r}" fill="none" stroke="${cor}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C*p} ${C}" transform="rotate(-90 30 30)"/><text x="30" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="var(--chalk)">${Math.round(p*100)}%</text></svg><div class="tiny" style="font-weight:700;margin-top:2px">${lab}</div><div class="tiny mut">${sub}</div></div>`}
function macroRings(k){const M=dayMacros(k);return`<div class="flex" style="gap:4px;margin-top:14px;padding-top:12px;border-top:1px solid var(--line)">
 ${ring(M.p,M.meta.p,'var(--grn)','Proteína',M.p+'/'+M.meta.p+' g')}${ring(M.c,M.meta.c,'var(--yel)','Carbo',M.c+'/'+M.meta.c+' g')}${ring(M.g,M.meta.g,'#e07a2f','Gordura',M.g+'/'+M.meta.g+' g')}${ring(M.f,M.meta.f,'var(--blue)','Fibras',M.f+'/'+M.meta.f+' g')}</div>`}

/* ---------- nota da alimentação do dia ---------- */
function dayScore(k){const K=dayKcal(k);if(!K.reg)return null;const M=dayMacros(k);const D=S.days[k]||{};const agua=(D.water||0)/DIET.agua;const T=[];let s=0;
 const pp=M.p/M.meta.p;if(pp>=.9){s+=3;T.push(['Alto em proteína',1])}else if(pp>=.7)s+=2;else T.push(['Pouca proteína',0]);
 if(M.f>=25){s+=2;T.push(['Alto em fibra',1])}else if(M.f>=15)s+=1;else T.push(['Pouca fibra',0]);
 const kc=K.kcal/K.alvo;if(kc>=.85&&kc<=1.1){s+=2;T.push(['Calorias no alvo',1])}else if(kc>1.25)T.push(['Acima das calorias',0]);else if(kc<.6&&k<dk())T.push(['Comeu pouco: risco de perder músculo',0]);else s+=1;
 if(!K.furos){s+=2;T.push(['Sem escapes',1])}else T.push([K.furos+' escape(s)',0]);
 if(agua>=.8){s+=1;T.push(['Hidratado',1])}else T.push(['Pouca água',0]);
 return{s,tags:T}}
const scoreCor=s=>s==null?'var(--s3)':s>=8?'var(--grn)':s>=5?'var(--yel)':'var(--red)';
function tagsHtml(T){return`<div class="flex" style="gap:6px;flex-wrap:wrap;margin-top:10px">${T.map(([t,ok])=>`<span class="tag" style="color:${ok?'var(--grn)':'var(--yel)'}">${ok?'✓':'!'} ${esc(t)}</span>`).join('')}</div>`}

/* ---------- treino do dia para o coach ---------- */
function trainsDetail(k){const L=[];
 Object.values(S.logs).filter(l=>l.date===k).forEach(l=>L.push({tipo:'Musculação · '+(SESS[l.sess]?SESS[l.sess].name:l.sess),min:l.end&&l.start?Math.round((l.end-l.start)/6e4):null,hora:l.end?new Date(l.end).toTimeString().slice(0,5):null,series:(l.sets||[]).length}));
 Object.values(S.cardio).filter(c=>c.date===k).forEach(c=>L.push({tipo:c.mod==='indoor'&&INDOOR[c.indoor]?'Treino em casa · '+INDOOR[c.indoor].n:ACT[c.mod]?ACT[c.mod].n:c.mod,min:num(c.min)||null,pse:c.pse||undefined,resultado:c.res||undefined,km:c.km||undefined,wod:c.wod||undefined,obs:c.notes||undefined,hora:c.t?new Date(c.t).toTimeString().slice(0,5):undefined}));
 return L}
const trainSig=k=>trainsOn(k).map(x=>x.n+':'+x.min).join('|');

/* ---------- GLP-1 ---------- */
const GLP_LOC=['Abdômen esquerdo','Abdômen direito','Coxa esquerda','Coxa direita','Braço esquerdo','Braço direito'];
const GLP_KE=Math.LN2/120,GLP_KA=0.13; /* meia-vida ~5 dias; pico em ~1 dia (bula: 8 a 72 h) */
function glpDoses(){const L=[];Object.entries(S.days).forEach(([k,d])=>{if(d.glp)L.push({date:k,...d.glp});else if(d.hab&&d.hab.med)L.push({date:k})});return L.sort((a,b)=>a.date<b.date?-1:1)}
function glpT(x){const h=x.hora?x.hora.split(':').map(Number):[20,0];const d=parseDk(x.date);d.setHours(h[0],h[1]||0,0,0);return d.getTime()}
function glpMg(x){const m=medOf();return num(x.mg)||num(m&&m.dose)||1}
function glpLevel(t,D){let c=0;D.forEach(d=>{const h=(t-glpT(d))/36e5;if(h>0)c+=glpMg(d)*GLP_KA/(GLP_KA-GLP_KE)*(Math.exp(-GLP_KE*h)-Math.exp(-GLP_KA*h))});return c}
const GLP_PH={
 sobe:{n:'Subindo',cor:'var(--blue)',d:'Dia da aplicação: o remédio está começando a agir.',comida:['Refeições do plano normalmente; à noite, prefira a versão mais leve','Água: comece a reforçar hoje'],treino:['Treine normal. Se for aplicar hoje, aplique depois do treino']},
 pico:{n:'Pico',cor:'var(--grn)',d:'Efeito mais forte: menos fome, e é quando enjoo e cansaço aparecem mais.',comida:['As mesmas refeições do plano; com enjoo, porções menores, mas não pule refeição','Proteína primeiro: ovos, frango, tilápia, whey do plano','Evite fritura, gordura e álcool, que pioram o enjoo','Água extra: a meta do plano é 5 L'],treino:['Força normal se estiver bem','Evite HIIT ou CrossFit em jejum','Com enjoo ou tontura, troque por caminhada leve (Z2)']},
 estavel:{n:'Estável',cor:'var(--yel)',d:'Efeito estável, energia de volta.',comida:['Plano completo, com todas as refeições','Mantenha a proteína em todas as refeições'],treino:['Melhor janela para CrossFit, EMOM e AMRAP','Bom dia para buscar carga no treino de força']},
 fome:{n:'Fome voltando',cor:'#e07a2f',d:'O nível está baixando; a fome tende a voltar, principalmente à noite.',comida:['Use as opções do plano com mais volume: salada à vontade, vegetais, ceia de melancia','Lanche da tarde com whey: segura a fome da noite','Fome mais forte agora é o remédio baixando, não é falha sua'],treino:['Treino normal','Caminhe 10 min depois das refeições: ajuda a glicose e a fome']},
 atraso:{n:'Dose atrasada',cor:'var(--red)',d:'Já passou de 7 dias da última aplicação registrada.',comida:['Siga o plano; a fome pode voltar mais forte'],treino:['Treino normal']}};
function glpState(){const D=glpDoses();const last=D[D.length-1];if(!last)return null;const ds=(Date.now()-glpT(last))/864e5;
 const ph=ds<1?'sobe':ds<3?'pico':ds<5?'estavel':ds<=7.5?'fome':'atraso';const nxt=addDays(last.date,7);
 const usados=D.filter(x=>x.local).map(x=>x.local);const lu=usados[usados.length-1];const sug=GLP_LOC[(GLP_LOC.indexOf(lu)+1)%GLP_LOC.length]||GLP_LOC[0];
 return{D,last,ds,dia:Math.floor(ds)+1,ph,P:GLP_PH[ph],nxt,sug}}
function glpCtx(){const m=medOf();if(!m)return null;const g=glpState();
 const fx=lastDays(7).map(k=>({d:k,...((S.days[k]||{}).glpfx||{})})).filter(x=>Object.keys(x).length>1);
 return{medicamento:m.nome,dose_prescrita:m.dose||null,ultima_aplicacao:g?g.last.date:null,local:g?g.last.local||null:null,dia_desde_aplicacao:g?g.dia:null,fase_estimada:g?g.P.n:null,proxima_aplicacao:g?g.nxt:null,efeitos_7_dias:fx.length?fx:null,regra:'Fase estimada pela meia-vida. Use só para ajustar porções do plano e intensidade do treino; nunca sugira mudar dose ou dia.'}}
function glpCurve(g){const now=Date.now(),t0=now-21*864e5,t1=now+7*864e5,N=140;const D=g.D.slice();
 const fut=parseDk(g.nxt);fut.setHours(new Date(glpT(g.last)).getHours());if(fut.getTime()>now)D.push({date:g.nxt,hora:g.last.hora,mg:g.last.mg,fut:1});
 const pts=[...Array(N+1)].map((_,i)=>{const t=t0+(t1-t0)*i/N;return[t,glpLevel(t,D.filter(d=>!d.fut||t>now?1:0))]});
 const mx=Math.max(...pts.map(p=>p[1]))||1;const W=340,H=120,x=t=>(t-t0)/(t1-t0)*W,y=v=>H-6-v/mx*(H-16);
 const past=pts.filter(p=>p[0]<=now),fu=pts.filter(p=>p[0]>=now);const path=a=>a.map((p,i)=>(i?'L':'M')+x(p[0]).toFixed(1)+' '+y(p[1]).toFixed(1)).join('');
 return`<svg viewBox="0 0 ${W} ${H+18}" style="width:100%;margin-top:10px"><path d="${path(past)} L${x(now)} ${H} L0 ${H}Z" fill="var(--grn)" opacity=".12"/><path d="${path(past)}" fill="none" stroke="var(--grn)" stroke-width="2.4"/><path d="${path(fu)}" fill="none" stroke="var(--grn)" stroke-width="2" stroke-dasharray="4 4" opacity=".6"/>
 <line x1="${x(now)}" x2="${x(now)}" y1="4" y2="${H}" stroke="var(--chalk)" stroke-width="1.5"/><text x="${x(now)}" y="${H+14}" text-anchor="middle" font-size="10" fill="var(--chalk)" font-weight="700">hoje</text>
 ${g.D.filter(d=>glpT(d)>=t0).map(d=>`<circle cx="${x(glpT(d))}" cy="${H}" r="4" fill="var(--blue)"/>`).join('')}
 <text x="2" y="${H+14}" font-size="10" fill="var(--steel2)">3 sem atrás</text><text x="${W-2}" y="${H+14}" text-anchor="end" font-size="10" fill="var(--steel2)">+7 dias</text></svg>
 <div class="tiny mut">Curva estimada pela meia-vida do remédio (cerca de 5 dias), não é exame de sangue. Pontos azuis: aplicações.</div>`}
function glpBody(){const m=medOf();
 if(!m)return`<div class="panel" style="margin-top:12px"><h3>Acompanhamento de GLP-1</h3><p class="small mut" style="margin:6px 0 12px">Diga qual remédio o médico receitou para o app acompanhar as aplicações e ajustar comida e treino pela fase.</p><button class="btn" onclick="medSheet()">Definir remédio</button></div>`;
 const g=glpState();const fx=lastDays(7).map(k=>[k,(S.days[k]||{}).glpfx]).filter(x=>x[1]);
 const NV=['nenhum','leve','moderado','forte'];
 return`<p class="tiny mut" style="margin:2px 0 10px">Registro e orientação de rotina com base no seu plano alimentar e na prescrição do médico. Dose e dia de aplicação sempre com o médico.</p>
 ${g?`<div class="panel" style="border-color:${g.P.cor}"><div class="between"><div><div class="small mut">${esc(m.nome)}${m.dose?' '+esc(m.dose):''} · dia ${g.dia} desde a aplicação</div><h2 style="margin-top:4px;color:${g.P.cor}">${g.P.n}</h2></div><button class="btn sm" style="width:auto" onclick="glpDoseSheet()">Registrar aplicação</button></div>
  <p class="small" style="margin:8px 0 0">${g.P.d}</p>${glpCurve(g)}</div>
  <div class="strip" style="margin-bottom:12px"><div><b>${fmtD(g.last.date)}</b><span>última${g.last.local?' · '+esc(g.last.local.split(' ')[0].toLowerCase()):''}</span></div><div><b>${fmtD(g.nxt)}</b><span>${daysBetween(dk(),g.nxt)>0?'em '+daysBetween(dk(),g.nxt)+' dia(s)':daysBetween(dk(),g.nxt)===0?'hoje':'atrasada'}</span></div><div><b style="font-size:13px">${esc(g.sug)}</b><span>próximo local</span></div></div>
  <div class="g2"><div class="panel" style="margin:0"><h3>Comida hoje</h3>${g.P.comida.map(x=>`<p class="small" style="margin:8px 0 0">• ${x}</p>`).join('')}</div><div class="panel" style="margin:0"><h3>Treino hoje</h3>${g.P.treino.map(x=>`<p class="small" style="margin:8px 0 0">• ${x}</p>`).join('')}</div></div>
  ${g.ph==='atraso'?`<div class="hint"><span class="sw" style="background:var(--red)"></span><div class="small">Pela bula, com até 4 dias de atraso aplica-se assim que lembrar; mais do que isso, pula-se a dose e segue o dia normal. Confirme com o seu médico.</div></div>`:''}`
 :`<div class="panel"><h3>Nenhuma aplicação registrada</h3><p class="small mut" style="margin:6px 0 12px">Registre a última aplicação (pode ser de dias atrás) para o app montar a curva e a fase de hoje.</p><button class="btn" onclick="glpDoseSheet()">Registrar aplicação</button></div>`}
 <div class="sec"><h3>Como você está</h3><button onclick="glpFxSheet()">Registrar hoje</button></div>
 ${fx.length?`<div class="rows">${fx.map(([k,f])=>`<div class="row"><div class="grow"><div class="t">${fmtD(k)}</div><div class="d">Fome ${f.fome||'–'}/5 · enjoo ${NV[f.enjoo||0]} · energia ${f.energia||'–'}/5${f.intestino&&f.intestino!=='normal'?' · intestino '+f.intestino:''}</div></div></div>`).join('')}</div>`:`<div class="panel small mut">Marque fome, enjoo e energia nos dias depois da aplicação. O coach usa isso para ajustar porções e treino.</div>`}
 <div class="sec"><h3>Aplicações</h3><button onclick="medSheet()">Remédio e dose</button></div>
 ${g?`<div class="rows">${g.D.slice(-6).reverse().map(d=>`<div class="row"><span class="sw" style="background:var(--blue)"></span><div class="grow"><div class="t">${fmtD(d.date)}${d.hora?' às '+d.hora:''}</div><div class="d">${d.mg?esc(String(d.mg))+' · ':''}${d.local?esc(d.local):'local não informado'}</div></div><button class="small" style="color:var(--red)" onclick="ask('Apagar esta aplicação?',()=>glpDel('${d.date}'),'Apagar')">Apagar</button></div>`).join('')}</div>`:''}`}
V.glp=()=>`${hdr('GLP-1')}${glpBody()}`;
function glpDoseSheet(k){const m=medOf()||{};const g=glpState();const sug=g?g.sug:GLP_LOC[0];k=k||dk();window._gloc=sug;
 openSheet(`<h2>Registrar aplicação</h2><p class="small mut" style="margin:6px 0 12px">${esc(m.nome||'GLP-1')}. Pode ser uma aplicação de dias atrás.</p>
 <div class="g2"><div class="field"><label>Data</label><input id="gl_d" type="date" value="${k}" max="${dk()}"></div><div class="field"><label>Hora</label><input id="gl_h" type="time" value="${new Date().toTimeString().slice(0,5)}"></div></div>
 <div class="field"><label>Dose (como na receita)</label><input id="gl_mg" value="${esc(m.dose||'')}" placeholder="Ex.: 5 mg"></div>
 <div class="field"><label>Local${g?' · sugerido: '+esc(sug):''}</label><div class="chips" id="glloc">${GLP_LOC.map(l=>`<button class="chip ${l===sug?'on':''}" onclick="window._gloc='${l}';document.querySelectorAll('#glloc .chip').forEach(b=>b.classList.toggle('on',b.textContent==='${l}'))">${l}</button>`).join('')}</div><div class="tiny mut" style="margin-top:6px">Trocar o local a cada aplicação ajuda a pele e a absorção.</div></div>
 <button class="btn" onclick="glpSave()">Salvar aplicação</button>`)}
function glpSave(){const k=$('#gl_d').value||dk();const d=day(k);d.glp={hora:$('#gl_h').value||'20:00',mg:$('#gl_mg').value.trim(),local:window._gloc};d.hab=d.hab||{};d.hab.med=true;d.wt=Date.now();touch('days/'+k);
 const f=S.cfg.fase;if(f&&f.med){const wd=parseDk(k).getDay();if(f.med.dia!==wd){f.med.dia=wd;touch('cfg/main')}if(d.glp.mg&&!f.med.dose){f.med.dose=d.glp.mg;touch('cfg/main')}}
 closeSheet();render();toast('Aplicação registrada')}
function glpDel(k){const d=day(k);delete d.glp;if(d.hab)d.hab.med=false;touch('days/'+k);render()}
let GFX={};
function glpFxSheet(){const k=dk();GFX={...((S.days[k]||{}).glpfx||{fome:3,enjoo:0,energia:3,intestino:'normal'})};drawFx()}
function drawFx(){const sc=(key,lab,n,names)=>`<div class="field"><label>${lab}</label><div class="pse">${[...Array(n)].map((_,i)=>{const v=names?i:i+1;return`<button class="${GFX[key]===v?'on':''}" onclick="GFX.${key}=${v};drawFx()">${names?names[i]:v}</button>`}).join('')}</div></div>`;
 openSheet(`<h2>Como você está hoje</h2>${sc('fome','Fome (1 nenhuma, 5 muita)',5)}${sc('enjoo','Enjoo',4,['Nenhum','Leve','Moderado','Forte'])}${sc('energia','Energia (1 sem energia, 5 ótima)',5)}
 <div class="field"><label>Intestino</label><div class="chips">${['normal','preso','solto'].map(x=>`<button class="chip ${GFX.intestino===x?'on':''}" onclick="GFX.intestino='${x}';drawFx()">${x}</button>`).join('')}</div></div>
 ${GFX.enjoo>=3?'<p class="small" style="color:var(--yel)">Enjoo forte que não passa, vômitos ou dor abdominal forte: fale com o seu médico.</p>':''}
 <button class="btn" onclick="const d=day(dk());d.glpfx={...GFX};touch('days/'+dk());closeSheet();render();toast('Registrado')">Salvar</button>`)}
function glpRow(){const m=medOf();if(!m)return'';const g=glpState();const today=medHabit(dk());const hoje=today&&!today.set&&!((S.days[dk()]||{}).hab||{}).med;
 return`<button class="panel" style="width:100%;text-align:left;margin-top:10px;border-color:${g?g.P.cor:'var(--line)'}" onclick="push('glp')"><div class="flex" style="gap:12px;align-items:center"><div style="width:38px;height:38px;flex:none;border-radius:10px;display:grid;place-items:center;background:var(--s2);color:${g?g.P.cor:'var(--steel2)'};font-weight:900;font-size:13px">${g?'D'+g.dia:'?'}</div><div class="grow" style="min-width:0"><div class="t" style="font-weight:750">${esc(m.nome)}${g?' · '+g.P.n:''}${hoje?' · hoje é dia de aplicar':''}</div><div class="small mut" style="white-space:normal">${g?esc(g.P.comida[0]):'Registre a última aplicação para ver a fase de hoje.'}</div></div><span class="chev"></span></div></button>`}
/* marcar o hábito do remédio abre o registro completo (data, hora, local) */
{const HT=habTog;habTog=function(k,id){if(id==='med'&&!((S.days[k]||{}).hab||{}).med){glpDoseSheet(k);return}HT(k,id)}}

/* ---------- contexto do coach e leitura do dia ---------- */
{const C2=ctx;ctx=function(days=14){let o;try{o=JSON.parse(C2(days))}catch(e){return C2(days)}
 const k=dk();const td=trainsDetail(k),yd=trainsDetail(addDays(k,-1));o.treino_hoje=td.length?td:'nenhum registrado ainda';o.treino_ontem=yd.length?yd:'nenhum';
 const ci=(S.days[k]||{}).ci;if(ci&&ci.t)o.checkin_hoje_feito_as=new Date(ci.t).toTimeString().slice(0,5);o.agora=new Date().toTimeString().slice(0,5);
 const M=dayMacros(k);o.macros_hoje={proteina_g:M.p+' de '+M.meta.p,carbo_g:M.c+' de '+M.meta.c,gordura_g:M.g+' de '+M.meta.g,fibras_g:M.f+' de '+M.meta.f,origem:'metas do plano do nutricionista'};
 const sc=dayScore(addDays(k,-1));if(sc)o.alimentacao_ontem={nota:sc.s,pontos:sc.tags.map(t=>t[0])};
 const g=glpCtx();if(g)o.glp1=g;return JSON.stringify(o)}}
aiCheckin=async function(k,onText){const m=dayMode();const td=trainsDetail(k);
 return aiAsk(`Contexto (JSON): ${ctx(10)}

Tarefa: leitura do coach para hoje (${k}), agora são ${new Date().toTimeString().slice(0,5)}. Modo do dia: ${m.k==='reset'?'protocolo de retomada, dia '+(m.st.i+1)+' de 3':m.k==='evento'?'preparação para '+m.e.name+' em '+m.e.date:m.k==='sugere'?'ele saiu do trilho ('+m.why+')':'rotina normal'}.
${td.length?`IMPORTANTE: ele JÁ TREINOU hoje (${td.map(t=>t.tipo+(t.min?' '+t.min+' min':'')+(t.resultado?' · '+t.resultado:'')).join(' + ')}). A leitura é pós-treino: reconheça esse treino com os números, NÃO mande treinar de novo; fale de recuperação, da comida e água depois do treino e de como fica o treino de amanhã.`:'Ele ainda não registrou treino hoje: dê a decisão de treino para hoje.'}
Cruze tudo: check-in e dores, sono, o que comeu ontem e hoje (kcal, macros e furos), água, treinos de hoje e de ontem e a carga, exames, avaliação física, protocolo do nutricionista e metas.${o_glp()}
Escreva 4 a 6 tópicos curtos com "- ":
- como ele chegou hoje e por quê (cite os dados);
- ${td.length?'o treino que ele fez hoje e a recuperação':'a decisão de treino para hoje (treino do plano, reduzir para 2 work sets e PSE até 7, Z2 leve ou descanso)'};
- comida e água de hoje, a partir do plano do nutricionista;
- um ponto dos exames ou da avaliação física, só se for relevante hoje;
- uma frase de motivação verdadeira.`,{tier:'quick',onText})};
function o_glp(){const g=glpState();return g?`\nRemédio GLP-1: dia ${g.dia} desde a aplicação, fase estimada "${g.P.n}". Ajuste porções do plano e intensidade do treino a essa fase, sem falar em mudar dose.`:''}
{const R0=runCheckinAI;runCheckinAI=async function(){const k=dk();const sig=trainSig(k);await R0();const d=S.days[k];if(d&&d.ai&&d.aiSig!==sig){d.aiSig=sig;touch('days/'+k)}}}
const CIREF={};

/* ---------- Hoje: GLP, macros e leitura que se atualiza com o treino ---------- */
{const H=V.hoje;V.hoje=()=>{const k=dk();const D=S.days[k]||{};let h=H();
 h=h.replace('<!--/train-->','<!--/train-->'+glpRow());
 h=h.replace(/(onclick="openReg\(\)">Comi outra coisa<\/button><\/div>)(<\/div>)/,'$1'+`<div class="g2" style="margin-top:12px"><button class="btn ghost sm" onclick="push('prato')">${I.cam} Foto do prato</button><button class="btn ghost sm" onclick="PRTXT=1;push('prato')">Escrever o que comi</button></div>`+macroRings(k)+'$2');
 const sig=trainSig(k);if(D.ci&&D.ai&&aiOn()&&(D.aiSig||'')!==sig&&!CIREF[k+sig]){CIREF[k+sig]=1;after.push(()=>{const b=$('#aibox');if(b)b.insertAdjacentHTML('afterbegin','<div class="small mut" style="margin-bottom:8px">Atualizando a leitura com o treino de hoje…</div>');runCheckinAI()})}
 return h}}

/* ---------- Dieta: trocas do nutri e equivalentes do coach ---------- */
V.dieta=(()=>{const D0=V.dieta;return()=>{const k=DK||dk();let h=D0();let n=0;const M=dayMacros(k);const sc=dayScore(k);
 h=h.replace(/<li>(.*?)<\/li>/g,(all,inner)=>{const id=n++;return`<li style="margin-bottom:4px">${inner} <button class="small" style="color:var(--blue);font-weight:700;margin-left:4px" onclick="subSheet(${id})">Trocar</button></li>`});
 h=h.replace('<div class="sec"><h3>Refeições</h3></div>',`<div class="panel"><div class="between"><h3>Macros do dia</h3>${sc?`<b class="n" style="color:${scoreCor(sc.s)}">${sc.s}/10</b>`:''}</div>${macroRings(k)}${sc?tagsHtml(sc.tags):'<p class="tiny mut" style="margin:10px 0 0">Metas do seu plano alimentar. Marque as refeições para ver a nota do dia.</p>'}</div><div class="sec"><h3>Refeições</h3></div>`);
 return h}})();
function dietItems(k){const L=[];const m=((S.days[k]||{}).meals)||{};DIET.meals.forEach((ml,i)=>{const o=ml.opts[Math.min(m['o'+i]||0,ml.opts.length-1)];o.i.forEach(x=>L.push({meal:i,txt:x}))});return L}
function subSheet(id){const it=dietItems(DK||dk())[id];if(!it)return;const alts=it.txt.split(' || ');const key=it.txt;const cache=((S.cfg.subs||{})[key]);
 openSheet(`<h2>Trocar alimento</h2><p class="small mut" style="margin:6px 0 12px">${DIET.meals[it.meal].n}: ${esc(alts[0])}</p>
 ${alts.length>1?`<div class="sec" style="margin-top:0"><h3>Trocas do seu nutricionista</h3></div><div class="rows">${alts.map(a=>`<div class="row"><span class="sw" style="background:var(--grn)"></span><div class="grow t">${esc(a)}</div></div>`).join('')}</div><p class="tiny mut">Prefira sempre estas: já estão no seu plano.</p>`:''}
 <div class="sec"><h3>Equivalentes sugeridos pelo coach</h3></div><div id="subout">${cache?subList(cache):`<p class="small mut">Opções com calorias e macros parecidos, para quando não tiver o alimento do plano.</p>`}</div>
 <button class="btn ${cache?'ghost':''}" style="margin-top:10px" onclick="subAI(${id})" ${aiOn()?'':'disabled'}>${cache?'Sugerir de novo':'Sugerir equivalentes'}</button>`)}
function subList(L){return`<div class="rows">${L.map(x=>`<div class="row" style="align-items:flex-start"><span class="sw" style="background:var(--blue)"></span><div class="grow"><div class="t">${esc(x.quantidade)} de ${esc(x.alimento)}</div><div class="d" style="white-space:normal">~${x.kcal} kcal · P ${x.p} g · C ${x.c} g · G ${x.g} g${x.por_que?' · '+esc(x.por_que):''}</div></div></div>`).join('')}</div>`}
async function subAI(id){const it=dietItems(DK||dk())[id];const o=$('#subout');if(o)o.innerHTML='<div class="small mut"><span class="spin"></span> Calculando equivalentes…</div>';
 try{const t=await aiAsk(`Plano alimentar prescrito pelo nutricionista (base obrigatória): ${JSON.stringify(DIET.meals.map(m=>({refeicao:m.n,opcoes:m.opts.map(x=>x.i)})))}
Tarefa: o atleta quer trocar "${it.txt}" (${DIET.meals[it.meal].n}). Sugira 3 equivalentes com calorias e macros parecidos (diferença de até 10% nas kcal), alimentos comuns no Brasil, sem ultraprocessados, mantendo o papel do item na refeição (proteína por proteína, carboidrato por carboidrato, fruta por fruta). Não repita as trocas que o nutricionista já deu. Use a tabela TACO.
Responda SOMENTE com JSON: {"trocas":[{"alimento":"","quantidade":"ex. 150 g","kcal":0,"p":0,"c":0,"g":0,"por_que":"1 frase curta"}]}`,{tier:'quick',json:true});
  const j=parseJSON(t);if(!j||!j.trocas||!j.trocas.length)throw{message:'A IA não devolveu as trocas. Tente de novo.'};
  S.cfg.subs=S.cfg.subs||{};S.cfg.subs[it.txt]=j.trocas.slice(0,4);touch('cfg/main');const b=$('#subout');if(b)b.innerHTML=subList(j.trocas)}
 catch(e){const b=$('#subout');if(b)b.innerHTML=`<p class="small mut">${e&&e.code?aiErr(e):esc(e&&e.message||'Não deu certo.')}</p>`}}

/* ---------- calendário de frequência ---------- */
let CALM=0;
function monthCal(colorFn,legend){const base=new Date();base.setDate(1);base.setMonth(base.getMonth()+CALM);const y=base.getFullYear(),mo=base.getMonth();const n=new Date(y,mo+1,0).getDate();const off=new Date(y,mo,1).getDay();const today=dk();
 const nome=base.toLocaleDateString('pt-BR',{month:'long',year:'numeric'});
 const cells=[...Array(off)].map(()=>'<div></div>').concat([...Array(n)].map((_,i)=>{const k=dk(new Date(y,mo,i+1));const fut=k>today;const c=fut?null:colorFn(k);
  return`<button onclick="${fut?'':`push('dia','${k}')`}" style="aspect-ratio:1;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:700;background:${c?c:'var(--s2)'};color:${c?'#111':'var(--steel2)'};opacity:${fut?.35:1};${k===today?'box-shadow:0 0 0 2px var(--chalk)':''}">${i+1}</button>`}));
 return`<div class="between" style="margin-bottom:10px"><button class="ib" onclick="CALM--;render()" aria-label="Mês anterior">${I.back}</button><b>${nome.charAt(0).toUpperCase()+nome.slice(1)}</b><button class="ib" onclick="if(CALM<0){CALM++;render()}" aria-label="Próximo mês" style="transform:scaleX(-1);opacity:${CALM<0?1:.3}">${I.back}</button></div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;text-align:center" class="tiny mut">${'DSTQQSS'.split('').map(d=>`<div>${d}</div>`).join('')}</div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:6px">${cells.join('')}</div>
 <div class="flex tiny mut" style="gap:12px;margin-top:10px;flex-wrap:wrap">${legend.map(([c,t])=>`<span class="flex" style="gap:5px;align-items:center"><i style="width:10px;height:10px;border-radius:50%;background:${c};display:inline-block"></i>${t}</span>`).join('')}</div>`}
function trainColor(k){if(Object.values(S.logs).some(l=>l.date===k))return'var(--grn)';const C=Object.values(S.cardio).filter(c=>c.date===k);if(C.some(c=>c.mod==='crossfit'||c.mod==='indoor'))return'var(--yel)';return C.length?'var(--blue)':null}
const TRAIN_LEG=[['var(--grn)','Musculação'],['var(--yel)','CrossFit ou em casa'],['var(--blue)','Cardio']];
function freqTreino(){return`<div class="panel">${monthCal(trainColor,TRAIN_LEG)}</div>`}

/* ---------- Evolução em abas ---------- */
let EVTAB='corpo';
function evoAlim(){const k=dk();const sc=dayScore(k);const ks=lastDays(14);const K=ks.map(x=>dayKcal(x));const mx=Math.max(...K.map(x=>Math.max(x.kcal,x.alvo)),1);
 const S7=lastDays(7).map(x=>dayScore(x)).filter(Boolean);const avg=S7.length?Math.round(S7.reduce((a,b)=>a+b.s,0)/S7.length*10)/10:null;
 return`<div class="panel"><div class="between"><h3>Hoje</h3>${sc?`<b class="n" style="font-size:22px;color:${scoreCor(sc.s)}">${sc.s}/10</b>`:'<span class="small mut">sem registro</span>'}</div>${macroRings(k)}${sc?tagsHtml(sc.tags):''}
  <p class="tiny mut" style="margin:10px 0 0">Metas do plano do seu nutricionista. A nota soma proteína, fibra, calorias no alvo, escapes e água.</p></div>
 <div class="panel"><div class="between"><h3>Nota da alimentação</h3>${avg!=null?`<span class="small mut">média 7 dias: <b style="color:${scoreCor(avg)}">${avg}</b></span>`:''}</div><div style="margin-top:12px">${monthCal(x=>{const s=dayScore(x);return s?scoreCor(s.s):null},[['var(--grn)','8 a 10'],['var(--yel)','5 a 7'],['var(--red)','abaixo de 5']])}</div></div>
 <div class="panel"><h3>Calorias · 14 dias</h3><div class="flex" style="gap:4px;align-items:flex-end;height:110px;margin-top:14px;position:relative">${K.map((x,i)=>`<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%"><i style="display:block;border-radius:4px;height:${x.reg?Math.max(4,x.kcal/mx*100):3}%;background:${!x.reg?'var(--s3)':x.saldo>300?'var(--red)':x.saldo>0?'var(--yel)':'var(--grn)'}"></i></div>`).join('')}<b style="position:absolute;left:0;right:0;bottom:${K[K.length-1].alvo/mx*100}%;border-top:2px dashed var(--chalk);opacity:.5"></b></div>
  <div class="between tiny mut" style="margin-top:6px"><span>${fmtD(ks[0])}</span><span>linha: plano do nutri</span><span>hoje</span></div></div>
 <div class="rows"><button class="row" onclick="push('dietaP')"><div class="grow"><div class="t">Plano alimentar</div><div class="d">Refeições, trocas e lista de compras</div></div><span class="chev"></span></button></div>`}
function evoTreino(){const ws=weekSummary();const mk=new Date();mk.setDate(1);mk.setMonth(mk.getMonth()+CALM);const pre=dk(mk).slice(0,7);
 const L=Object.values(S.logs).filter(l=>l.date.startsWith(pre)),C=Object.values(S.cardio).filter(c=>c.date.startsWith(pre));const dias=new Set([...L.map(l=>l.date),...C.map(c=>c.date)]).size;
 const min=L.reduce((a,l)=>a+(l.end&&l.start?(l.end-l.start)/6e4:0),0)+C.reduce((a,c)=>a+num(c.min),0);
 return`${freqTreino()}<div class="strip" style="margin-bottom:12px"><div><b>${dias}</b><span>dias treinados no mês</span></div><div><b>${Math.round(min/60)}h</b><span>de treino no mês</span></div><div><b>${streak()}</b><span>dias seguidos</span></div><div><b>${ws.tre}</b><span>na semana</span></div></div>
 <div class="rows">${[['perf','Performance e metas','Séries por grupo, força, academia × CrossFit'],['evo','Evolução de carga','Maior carga por exercício'],['hist','Histórico de musculação','Sessões e cargas'],['histCardio','Histórico de cardio e CrossFit','Minutos por semana']].map(([v,t,d])=>`<button class="row" onclick="push('${v}')"><div class="grow"><div class="t">${t}</div><div class="d">${d}</div></div><span class="chev"></span></button>`).join('')}</div>`}
{const E0=V.evolucao;V.evolucao=()=>{const tabs=[['corpo','Corpo'],['alim','Alimentação'],['treino','Treino'],['glp','GLP-1']];
 const seg=`<div class="seg" style="margin:14px 0 6px">${tabs.map(([k,n])=>`<button class="${EVTAB===k?'on':''}" onclick="EVTAB='${k}';CALM=0;render();scrollTo(0,0)">${n}</button>`).join('')}</div>`;
 if(EVTAB==='corpo')return E0().replace(/(<p class="lead">[^<]*<\/p>)/,'$1'+seg);
 return`<h1 style="margin-top:8px">Evolução</h1>${seg}${EVTAB==='alim'?evoAlim():EVTAB==='treino'?evoTreino():glpBody()}`}}

/* ---------- Treino em categorias ---------- */
let TCAT=(()=>{try{return localStorage.getItem('hf_tcat')||'academia'}catch(e){return'academia'}})();
function setTcat(c){TCAT=c;try{localStorage.setItem('hf_tcat',c)}catch(e){}render();scrollTo(0,0)}
V.treinar=()=>{if(TCAT==='casa')TCAT='indoor';const cats=[['academia','Academia'],['crossfit','CrossFit'],['indoor','Indoor Fit'],['cardio','Cardio'],['analise','Análise']];const ws=weekSummary();const s=trainStatus();
 const f=forcaView();const ai=f.indexOf('<div class="sec"><h3>Análise</h3>');const acad=ai<0?f:f.slice(0,ai),anal=ai<0?'':f.slice(ai);
 const ban=[];if(ACTIVE&&ACTIVE.start&&TCAT!=='academia')ban.push(`<button class="btn blue" style="margin-top:12px" onclick="openSession('${ACTIVE.sess}')">${I.play} Continuar ${SESS[ACTIVE.sess].name}</button>`);
 if(typeof IND!=='undefined'&&IND&&IND.start&&INDOOR[IND.k])ban.push(`<button class="btn blue" style="margin-top:12px" onclick="push('indoor','${IND.k}')">${I.play} Continuar ${INDOOR[IND.k].curto}</button>`);
 let body='';
 if(TCAT==='academia')body=acad;
 else if(TCAT==='crossfit')body=crossfitView();
 else if(TCAT==='indoor')body=indoorFitView();
 else if(TCAT==='cardio')body=cardioOnly();
 else body=`<div class="sec"><h3>Frequência</h3></div>${freqTreino()}${anal.replace('<div class="sec"><h3>Análise</h3></div>','<div class="sec"><h3>Ferramentas</h3></div>')}<div class="rows"><button class="row" onclick="push('histCardio')"><div class="grow"><div class="t">Histórico de cardio e CrossFit</div><div class="d">Minutos por semana</div></div><span class="chev"></span></button><button class="row" onclick="push('perf')"><div class="grow"><div class="t">Performance e metas</div><div class="d">Séries por grupo e força</div></div><span class="chev"></span></button></div>`;
 return`<h1 style="margin-top:8px">Treinar</h1><p class="lead">${s.T.length?'Você já treinou hoje · ':''}${ws.tre} treino(s) nesta semana</p>
 <div class="chips" style="margin:14px -16px 4px;padding:0 16px 2px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none">${cats.map(([k,n])=>`<button class="chip ${TCAT===k?'on':''}" style="flex:none" onclick="setTcat('${k}')">${n}</button>`).join('')}</div>${ban.join('')}${body}`};

/* ---------- interface: menu inferior em pílula ---------- */
(()=>{const st=document.createElement('style');st.textContent=`
#tabs{left:12px;right:12px;bottom:calc(10px + var(--sb));border:1px solid var(--line2);border-radius:32px;padding:6px;align-items:center;box-shadow:0 10px 28px rgba(0,0,0,.5);background:rgba(23,25,28,.96)}
#tabs button{flex-direction:row;justify-content:center;gap:6px;padding:10px 0;border-radius:24px;transition:flex .2s,background .2s}
#tabs button span{display:none}
#tabs button.on{background:var(--chalk);color:#141518;flex:1.9}
#tabs button.on svg{color:#141518;width:20px;height:20px}
#tabs button.on span{display:inline;font-size:12.5px;font-weight:750;color:#141518}
#tabs button.plus{flex:0 0 54px;padding:0}
#tabs button.plus svg{margin-top:0;width:44px;height:44px;padding:11px;box-shadow:none;background:var(--grn);color:#10261a}`;document.head.appendChild(st)})();

/* ---------- CrossFit com categoria própria (não é só cardio) ---------- */
function crossfitView(){const ws=weekDays();const C=Object.values(S.cardio).filter(c=>c.mod==='crossfit').sort(by('t')).reverse();const wk=C.filter(c=>ws.includes(c.date));
 const intensos=Object.values(S.cardio).filter(c=>ws.includes(c.date)&&(c.mod==='crossfit'||INTENSOS.includes(c.indoor))).length;
 return`<div class="panel" style="margin-top:12px"><h3>CrossFit</h3><p class="small mut" style="margin:6px 0 0">Força, ginástica e condicionamento no mesmo treino: aqui ele conta como treino, não como cardio. Somando com os treinos intensos do Indoor Fit, o ideal é até 3 por semana.</p>
  <div class="strip" style="margin-top:12px;border:0;background:var(--s2);border-radius:12px"><div><b>${wk.length}</b><span>aulas na semana</span></div><div><b style="color:${intensos>3?'var(--yel)':'var(--chalk)'}">${intensos}/3</b><span>treinos intensos</span></div><div><b>${Math.round(wk.reduce((a,c)=>a+num(c.min),0))}</b><span>min na semana</span></div></div>
  <div class="g2" style="margin-top:12px"><button class="btn" onclick="startCardio('crossfit')">${I.play} Começar aula</button><button class="btn ghost" onclick="cardioForm('crossfit')">Registrar WOD</button></div></div>
 <div class="sec"><h3>Últimos WODs</h3></div>
 ${C.length?`<div class="rows">${C.slice(0,6).map(c=>`<button class="row" onclick="editCardio('${c.id}')" style="align-items:flex-start"><span class="sw" style="background:var(--yel)"></span><div class="grow"><div class="t">${fmtD(c.date)} · ${Math.round(num(c.min))} min${c.pse?' · esforço '+c.pse:''}</div><div class="d" style="white-space:normal">${c.wod?esc([c.wod.fmt,c.wod.ex,c.wod.res?'resultado: '+c.wod.res:''].filter(Boolean).join(' · ')):esc(c.notes||'Sem detalhes do WOD')}</div></div><span class="chev"></span></button>`).join('')}</div>`:`<div class="panel small mut">Nenhum WOD registrado ainda. Depois da aula, toque em Registrar WOD e anote os exercícios e o resultado: o coach usa isso para ajustar a semana.</div>`}
`}
function cardioOnly(){let h=cardioView();
 h=h.replace(/<button class="row" onclick="startCardio\('crossfit'\)">.*?<\/button>/,'');
 h=h.replace(new RegExp('<div style="margin-bottom:12px"><div class="between small"><b>'+ACT.crossfit.n+'</b>.*?</i></div></div>'),'');
 return h.replace('A intensidade alta da semana fica com o CrossFit.','O CrossFit tem categoria própria, ao lado.')}

/* ---------- prato: foto ou texto, tudo calculado ---------- */
let PRTXT=0;
{const P0=V.prato;V.prato=k=>{let h=P0(k);if(PRTXT){PRTXT=0;after.push(()=>{const t=$('#prd');t&&t.focus()})}
 h=h.replace('A IA estima as calorias e compara com o plano.','O coach calcula calorias, proteína, carbo, gordura e fibras e compara com o seu plano. Comeu algo que não está no plano? Registre do mesmo jeito: o registro entra no lugar da refeição do plano.');
 return h.replace(">Calcular calorias</button>",">Calcular tudo</button>")}}
V.pratoVer=id=>{const f=S.foods[id];if(!f)return hdr('Prato');const r=f.r;const n=NIVEL[r.nivel]||(r.fora_do_plano?NIVEL.moderado:NIVEL.dentro);const d=dayKcal(f.date);
 return`${hdr(esc(r.titulo||'Prato'))}<p class="small mut" style="margin-top:-6px">${MEAL_N[f.meal??5]}, ${fmtD(f.date)}</p>
 ${f.asset?`<img class="media" ${assetAttr(f.asset)} alt="Foto do prato" style="margin-top:10px">`:''}
 <div class="panel" style="margin-top:12px"><div class="between" style="align-items:flex-end"><div class="x n" style="font-size:38px;font-weight:850;line-height:1">${r.kcal}<span class="small mut"> kcal</span></div><span class="tag"><i style="background:${n.c}"></i>${n.n}</span></div>
 <div class="strip" style="margin-top:14px;border:0;background:none"><div><b>${r.p}</b><span>proteína g</span></div><div><b>${r.c}</b><span>carbo g</span></div><div><b>${r.g}</b><span>gordura g</span></div><div><b>${r.f!=null?r.f:'–'}</b><span>fibras g</span></div></div></div>
 ${(r.vs_plano||r.impacto||r.proximo_passo)?`<div class="panel ai">${r.vs_plano?`<p style="margin:0 0 8px">${esc(r.vs_plano)}</p>`:''}${r.impacto?`<p style="margin:0 0 8px">${esc(r.impacto)}</p>`:''}${r.proximo_passo?`<p style="margin:0"><b>Próximo passo:</b> ${esc(r.proximo_passo)}</p>`:''}</div>`:''}
 <div class="panel"><div class="between"><h3>Como fica o dia</h3><span class="small mut n">${d.kcal} de ${d.alvo} kcal</span></div>${macroRings(f.date)}</div>
 ${(r.itens||[]).length?`<div class="sec"><h3>Itens</h3>${r.confianca?`<span class="small mut">confiança ${esc(r.confianca)}</span>`:''}</div><div class="panel" style="padding:6px 14px"><table class="lab">${r.itens.map(i=>`<tr><td><b>${esc(i.nome)}</b><div class="tiny mut">${esc(i.porcao||'')}${i.p!=null?` · P ${Math.round(i.p)} C ${Math.round(i.c||0)} G ${Math.round(i.g||0)}${i.f!=null?' F '+Math.round(i.f):''}`:''}</div></td><td class="v">${Math.round(i.kcal||0)} <span class="tiny mut">kcal</span></td></tr>`).join('')}</table></div>`:''}
 <div class="field" style="margin-top:14px"><label>Ajustar calorias, se souber o valor certo</label><div class="flex"><input id="pk" inputmode="numeric" value="${r.kcal}"><button class="btn sm" onclick="S.foods['${id}'].r.kcal=num($('#pk').value);touch('foods/${id}');render();toast('Atualizado')">Salvar</button></div></div>
 <button class="btn ghost" style="margin-top:12px" onclick="PR={k:null};push('prato','${f.date}')">${I.cam} Registrar outro prato</button>
 <button class="txtbtn" style="margin-top:8px;color:var(--red)" onclick="ask('Apagar este registro?',()=>{drop('foods','${id}');pop()},'Apagar')">Apagar registro</button>`};

/* ---------- Indoor Fit: treinos em casa ---------- */
function indoorFitView(){const ws=weekDays();const C=Object.values(S.cardio).filter(c=>c.mod==='indoor').sort(by('t')).reverse();const wk=C.filter(c=>ws.includes(c.date));
 return`<div class="panel" style="margin-top:12px"><h3>Indoor Fit</h3><p class="small mut" style="margin:6px 0 0">Treinos em casa, sem equipamento, no estilo funcional. Mesma tela do treino da academia: figurinhas, vídeo, cronômetro e contagem de voltas.</p>
  <div class="strip" style="margin-top:12px;border:0;background:var(--s2);border-radius:12px"><div><b>${wk.length}</b><span>na semana</span></div><div><b>${Math.round(wk.reduce((a,c)=>a+num(c.min),0))}</b><span>min na semana</span></div><div><b>${C[0]?fmtD(C[0].date):'–'}</b><span>último</span></div></div></div>
 ${indoorBlock().replace(/<div class="sec">.*?<\/div>/,'<div class="sec"><h3>Treinos</h3></div>')}
 ${C.length?`<div class="sec"><h3>Últimos feitos</h3></div><div class="rows">${C.slice(0,5).map(c=>`<div class="row"><span class="sw" style="background:var(--grn)"></span><div class="grow"><div class="t">${fmtD(c.date)} · ${INDOOR[c.indoor]?INDOOR[c.indoor].curto:'Treino em casa'}</div><div class="d">${Math.round(num(c.min))} min${c.res?' · '+esc(c.res):''}${c.pse?' · esforço '+c.pse:''}</div></div></div>`).join('')}</div>`:''}`}

/* ---------- tema Dia / Noite ---------- */
const themePref=()=>{try{return localStorage.getItem('hf_theme')||'dark'}catch(e){return'dark'}};
function themeApply(){const t=themePref();const l=t==='light'||(t==='auto'&&window.matchMedia&&matchMedia('(prefers-color-scheme: light)').matches);
 document.documentElement.setAttribute('data-theme',l?'light':'dark');const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=l?'#f3f4f0':'#17191c';
 const sb=document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');if(sb)sb.content=l?'default':'black-translucent'}
function setTheme(t){try{localStorage.setItem('hf_theme',t)}catch(e){}themeApply();render()}
try{matchMedia('(prefers-color-scheme: light)').addEventListener('change',()=>{if(themePref()==='auto'){themeApply();render()}})}catch(e){}
const isLight=()=>document.documentElement.getAttribute('data-theme')==='light';
const SUN='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>';
const MOON='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';
{const H2=V.hoje;V.hoje=()=>H2().replace(`<button class="ib" onclick="push('ajustes')" aria-label="Ajustes">`,`<button class="ib" onclick="setTheme(isLight()?'dark':'light')" aria-label="${isLight()?'Modo noite':'Modo dia'}">${isLight()?MOON:SUN}</button><button class="ib" onclick="push('ajustes')" aria-label="Ajustes">`)}
{const A1=V.ajustes;V.ajustes=()=>{const t=themePref();return A1().replace('<div class="sec"><h3>Seu plano</h3></div>',`<div class="sec"><h3>Aparência</h3></div><div class="seg">${[['dark','Noite'],['light','Dia'],['auto','Automático']].map(([k,n])=>`<button class="${t===k?'on':''}" onclick="setTheme('${k}')">${n}</button>`).join('')}</div><p class="tiny mut" style="margin:6px 0 0">Automático segue o modo claro ou escuro do iPhone. A barra do topo (hora e bateria) acompanha depois de fechar e abrir o app.</p><div class="sec"><h3>Seu plano</h3></div>`)}}

/* ---------- v39: menu com Alimentação e coach em balão flutuante ---------- */
NAV[4]=['dieta','Alimentação',I.food];
if(TAB==='coach')TAB='hoje';
function updBubble(){let b=document.getElementById('coachfab');
 if(!b){b=document.createElement('button');b.id='coachfab';b.setAttribute('aria-label','Falar com o coach');b.onclick=()=>{push('chat')};
  b.innerHTML=`${I.coach}<span>Coach</span>`;document.body.appendChild(b)}
 const top=STACK.length?STACK[STACK.length-1][0]:TAB;const hide=['chat','coach','sessao','indoor','prato','pratoVer','comparar','evoFoto'].includes(top)||($('#flow')&&$('#flow').classList.contains('show'));
 b.style.display=hide?'none':'flex'}
{const R1=render;render=function(){R1.apply(this,arguments);try{updBubble()}catch(e){}}}
(()=>{const st=document.createElement('style');st.textContent=`
#coachfab{position:fixed;right:16px;bottom:calc(86px + var(--sb));z-index:25;display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:50%;background:var(--blue);color:#fff;box-shadow:0 8px 24px rgba(0,0,0,.35)}
#coachfab svg{width:26px;height:26px}#coachfab span{display:none}
#tabs button.on span{white-space:nowrap}`;document.head.appendChild(st)})();
/* Alimentação como aba: atalhos de registro no topo */
{const D1=V.dieta;V.dieta=()=>{let h=D1();if(STACK.length)return h;
 return h.replace(/<h1[^>]*>.*?<\/h1>/,'<h1 style="margin-top:8px">Alimentação</h1>').replace(/(<p class="lead">[^<]*<\/p>)/,`$1<div class="g2" style="margin-top:14px"><button class="btn" onclick="PR={k:null};push('prato')">${I.cam} Foto do prato</button><button class="btn ghost" onclick="PR={k:null};PRTXT=1;push('prato')">Escrever o que comi</button></div>`)}}

/* ---------- cálculo do prato mais leve e com nova tentativa ---------- */
aiFood=async function(blob,desc,meal,k){const d=dayKcal(k);const M=dayMacros(k);const ml=meal<5?DIET.meals[meal]:null;const pl=meal<5?mealPlan(k,meal):null;const g=goals();
 const base=`Atleta: ${kgNow()} kg${g.peso_meta?', meta '+g.peso_meta+' kg':''}, segue o plano do nutricionista${medOf()?' e usa '+medOf().nome:''}.
Refeição: ${MEAL_N[meal]}${ml?'. Prescrição do plano: '+ml.opts.map(o=>o.n+': '+o.i.join('; ')).join(' | ')+'. Valor do plano: cerca de '+pl.k+' kcal e '+pl.p+' g de proteína':'. Fora das refeições do plano'}.
O que ele comeu (texto dele): """${desc||'(sem texto, use a foto)'}"""${blob?' A foto do prato está anexada.':''}
Antes disto, no dia: ${d.kcal} de ${d.alvo} kcal; proteína ${M.p} de ${M.meta.p} g.`;
 const full=`${base}
Tarefa: estimar calorias e macros do que ele comeu e comparar com o plano. Estime porções pelo tamanho visível (prato, talher, embalagem), tabela TACO e rótulos brasileiros. Bebidas contam.
Responda SOMENTE com JSON válido, sem texto fora dele, frases curtas:
{"titulo":"nome curto","itens":[{"nome":"","porcao":"ex. 150 g","kcal":0,"p":0,"c":0,"g":0,"f":0}],"kcal":0,"p":0,"c":0,"g":0,"f":0,"fora_do_plano":true,"nivel":"dentro|leve|moderado|alto","vs_plano":"1 frase com a diferença em kcal","impacto":"1 frase","proximo_passo":"1 frase, sem jejum compensatório nem punição","confianca":"alta|media|baixa"}
p proteína, c carboidrato, g gordura, f fibra, em gramas. nivel: dentro = até ~15% acima do plano e alimentos parecidos; leve = até ~300 kcal acima; moderado = 300 a 700; alto = acima de 700 ou álcool em quantidade.`;
 const ok=r=>r&&r.kcal!=null&&!isNaN(+r.kcal);
 let r=null,err=null;
 try{r=parseJSON(await aiAsk(full,{images:blob?[blob]:undefined,tier:'complex',json:true}))}catch(e){err=e}
 if(!ok(r)&&!(err&&(err.code==='no_key'||err.code==='no_credit'||err.code==='not_granted'))){
  try{r=parseJSON(await aiAsk(`${base}
Responda SOMENTE com este JSON curto, sem itens: {"titulo":"","kcal":0,"p":0,"c":0,"g":0,"f":0,"fora_do_plano":true,"nivel":"dentro|leve|moderado|alto","vs_plano":"1 frase"}`,{images:blob?[blob]:undefined,tier:'complex',json:true}))}catch(e){err=err||e}}
 if(!ok(r))throw err&&err.code?err:{message:'A IA não conseguiu ler o prato agora. Tente de novo, ou escreva o que comeu (ex.: "2 conchas de arroz, 1 bife médio, salada").'};
 ['kcal','p','c','g','f'].forEach(x=>r[x]=Math.round(+r[x]||0));(r.itens||[]).forEach(i=>['kcal','p','c','g','f'].forEach(x=>{if(i[x]!=null)i[x]=+i[x]||0}));return r};
{const PS=prSend;prSend=async function(){await PS();const o=$('#prout');if(o&&o.textContent&&!o.querySelector('.spin')&&!o.querySelector('button'))o.insertAdjacentHTML('beforeend','<button class="btn ghost" style="margin-top:10px" onclick="prSend()">Tentar de novo</button>')}}

/* ---------- v40: coach de conversa pessoal, com números dele ---------- */
function medias7(){const ks=lastDays(8).slice(0,7);const reg=ks.filter(k=>dayKcal(k).reg);const avg=f=>reg.length?Math.round(reg.reduce((a,k)=>a+f(k),0)/reg.length):null;
 const W=Object.values(S.body).filter(b=>b.peso).sort((a,b)=>a.date<b.date?-1:1);const w30=W.filter(b=>daysBetween(b.date,dk())<=30);
 const tr=ks.reduce((a,k)=>a+trainsOn(k).length,0);const kg=kgNow();const mp=dayMacros(dk()).meta.p;
 return{dias_com_registro_de_comida:reg.length+' de 7',kcal_media:avg(k=>dayKcal(k).kcal),proteina_media_g:avg(k=>dayMacros(k).p),fibras_media_g:avg(k=>dayMacros(k).f),agua_media_l:avg(k=>(S.days[k]||{}).water||0)/1000||null,treinos_7_dias:tr,
  peso_atual:kg,peso_30_dias:w30.length>1?{de:w30[0].peso,para:w30[w30.length-1].peso,dias:daysBetween(w30[0].date,w30[w30.length-1].date)}:null,
  meta_proteina_plano_g:mp,meta_proteina_g_por_kg:Math.round(mp/kg*100)/100}}
{const C3=ctx;ctx=function(days=14){let o;try{o=JSON.parse(C3(days))}catch(e){return C3(days)}o.ultimos_7_dias=medias7();return JSON.stringify(o)}}
aiChat=async function(text,onText){const hist=(S.chat.msgs||[]).slice(-12).map(m=>(m.r==='u'?'Atleta: ':'Coach: ')+m.t).join('\n');
 return aiAsk(`Você é o coach pessoal deste atleta: treinador de força e CrossFit e nutricionista esportivo experiente, que acompanha ele todo dia pelo app. Os dados dele estão no JSON abaixo.
Contexto (JSON): ${ctx(14)}

Conversa até agora:
${hist}
Atleta: ${text}

Como responder:
- Ele digita rápido e com erros: entenda a intenção, não corrija.
- Primeira frase: a resposta direta, com número ou decisão.
- Depois, o porquê com os números DELE: peso, médias reais dos últimos 7 dias (ultimos_7_dias), treinos, exames, fase do GLP-1, metas. Mostre a diferença entre o que ele está fazendo e o que precisa (ex.: "sua média foi 118 g, faltam ~40 g por dia"). Proibido frase que serviria para qualquer pessoa.
- Ação: 1 a 3 passos concretos, com alimentos e quantidades do plano do nutricionista dele.
- O plano do nutricionista e a prescrição do médico são a base. Se a ciência sugerir algo diferente, diga e oriente a levar ao profissional; nunca mude dose de remédio.
- Se faltar um dado importante (ex.: não registrou comida), diga qual e peça em 1 linha.
- Português do Brasil, tom direto e próximo, até 10 linhas, listas com "- " quando ajudar.
Se a mensagem pedir para registrar algo, preparar um evento ou voltar à rotina depois de sair dela, faça e diga que fez. Para isso, termine a resposta com UMA linha final assim (JSON numa linha só):
ACOES: {"acoes":[...]}
Tipos possíveis: {"tipo":"evento","nome":"","data":"AAAA-MM-DD","fim":"AAAA-MM-DD","descricao":"","objetivo":"","categoria":"legendarios|corrida|crossfit|trilha|outro"} | {"tipo":"retomada","motivo":""} | {"tipo":"alimento","n":5,"titulo":"","kcal":0,"p":0,"c":0,"g":0,"fora_do_plano":true,"nivel":"leve","impacto":"","proximo_passo":"","data":""} | {"tipo":"agua","ml":0} | {"tipo":"cardio","mod":"z2","min":0} | {"tipo":"peso","kg":0} | {"tipo":"checkin","sono":3,"humor":3,"estresse":3,"fadiga":3,"dor":3,"obs":""}
Hoje é ${dk()}, agora são ${new Date().toTimeString().slice(0,5)}. Sem pedido de ação, não escreva a linha ACOES.`,{tier:'default',onText:onText?({text})=>onText({text:stripAcoes(text)}):undefined})};

/* ---------- v41: trocar exercício na academia (aparelho ocupado ou que não tem) ---------- */
const ALT_EX={
 smith_agach:['Agachamento no Smith',['quad','gluteo'],['posterior'],'agach'],hack:['Hack machine',['quad','gluteo'],['posterior'],'legpress'],goblet:['Agachamento goblet com halter',['quad','gluteo'],['abdomen'],'agach_livre'],
 afundo_h:['Afundo com halteres',['quad','gluteo'],['posterior'],'afundo'],leg_horiz:['Leg press horizontal',['quad','gluteo'],['posterior'],'legpress'],sissy:['Agachamento sissy',['quad'],[],'agach_livre'],
 flexora_sent:['Flexora sentada',['posterior'],['panturrilha'],'flexora'],stiff_h:['Stiff com halteres',['posterior','gluteo'],['lombar'],'stiff'],rdl:['Levantamento romeno com barra',['posterior','gluteo'],['lombar'],'stiff'],
 hip_maq:['Elevação pélvica na máquina',['gluteo'],['posterior'],'hip_thrust'],abdutora:['Cadeira abdutora',['gluteo'],[],null],coice_polia:['Coice na polia',['gluteo'],['posterior'],null],
 sup_reto_barra:['Supino reto com barra',['peito','triceps'],['ombro'],'sup_reto_h'],sup_maq:['Supino reto na máquina',['peito','triceps'],['ombro'],'sup_reto_h'],sup_incl_h:['Supino inclinado com halteres',['peito','ombro'],['triceps'],'sup_incl_maq'],
 sup_incl_barra:['Supino inclinado com barra',['peito','ombro'],['triceps'],'sup_incl_maq'],peck:['Crucifixo máquina (peck deck)',['peito'],['ombro'],'crossover'],cruc_h:['Crucifixo com halteres',['peito'],['ombro'],'crossover'],flexao_b:['Flexão de braço',['peito','triceps'],['ombro','abdomen'],'flexao'],
 puxada_neutra:['Puxada com triângulo',['dorsal','biceps'],['ombro_post'],'puxada'],barra_assist:['Barra fixa assistida',['dorsal','biceps'],['ombro_post'],'puxada'],pulldown:['Pulldown na polia, braços estendidos',['dorsal'],['triceps'],null],
 remada_maq:['Remada máquina articulada',['dorsal'],['biceps','ombro_post'],'remada_tri'],remada_unil:['Remada unilateral com halter',['dorsal'],['biceps','ombro_post'],'remada_curv'],remada_curv_b:['Remada curvada com barra',['dorsal'],['biceps','lombar','ombro_post'],'remada_curv'],
 desenv_h:['Desenvolvimento com halteres sentado',['ombro'],['triceps','trapezio'],'desenv_pe'],desenv_smith:['Desenvolvimento no Smith',['ombro'],['triceps'],'desenv_pe'],elev_lat_maq:['Elevação lateral na máquina',['ombro'],['trapezio'],'elev_lat'],
 cruc_inv_h:['Crucifixo inverso com halteres, inclinado',['ombro_post'],['trapezio'],'cruc_inv'],
 rosca_direta:['Rosca direta com barra',['biceps'],['antebraco'],'rosca_pe'],rosca_polia:['Rosca na polia baixa',['biceps'],['antebraco'],'rosca_pe'],rosca_conc:['Rosca concentrada',['biceps'],[],'rosca_alt'],
 triceps_barra:['Tríceps na polia com barra',['triceps'],[],'triceps_corda'],triceps_frances:['Tríceps francês com halter',['triceps'],[],'triceps_testa'],mergulho_banco:['Mergulho no banco',['triceps'],['peito','ombro'],null],
 pant_pe:['Panturrilha em pé na máquina',['panturrilha'],[],'pant_sent'],pant_leg:['Panturrilha no leg press',['panturrilha'],[],'pant_sent'],
 prancha_b:['Prancha',['abdomen'],['obliquo','ombro'],'prancha'],abd_maq:['Abdominal na máquina',['abdomen'],[],'abd_supra'],elev_pernas:['Elevação de pernas na paralela',['abdomen'],['obliquo'],'abd_supra']};
Object.entries(ALT_EX).forEach(([id,[n,m,s,mv]])=>{if(!EX[id])EX[id]={n,m,s,step:/halter/i.test(n)?1:2.5,alt:1};if(mv&&MOVES[mv]&&!MOVES[id])MOVES[id]=MOVES[mv]});
function loadCustomEx(){Object.entries((S.cfg&&S.cfg.customEx)||{}).forEach(([id,x])=>{if(!EX[id])EX[id]={n:x.n,m:x.m||[],s:x.s||[],step:2.5,custom:1}})}
loadCustomEx();{const R2=render;render=function(){try{loadCustomEx()}catch(e){}R2.apply(this,arguments)}}
const eqTag=n=>/halter/i.test(n)?'Halter':/polia|cross|corda|pulldown/i.test(n)?'Polia':/barra(?! fixa)|smith/i.test(n)?'Barra':/flexão|prancha|mergulho|paralela|sissy|barra fixa/i.test(n)?'Peso corporal':'Máquina';
function altsFor(orig,cur){const o=EX[orig];if(!o)return[];const inSess=new Set(ACTIVE?exList(ACTIVE.sess).map(x=>x.id):[]);
 return Object.entries(EX).filter(([id,x])=>id!==orig&&id!==cur&&x.m&&x.m.length&&!inSess.has(id)&&x.m.some(m=>o.m.includes(m)))
  .map(([id,x])=>[id,x,x.m.filter(m=>o.m.includes(m)).length*3+(x.s||[]).filter(m=>(o.s||[]).includes(m)||o.m.includes(m)).length-(x.m.filter(m=>!o.m.includes(m)&&!(o.s||[]).includes(m)).length*2)+(x.custom?1:0)])
  .sort((a,b)=>b[2]-a[2]).slice(0,7)}
function swapRow(e){const orig=e.orig||e.id;return`<div class="flex" style="gap:8px;margin-top:10px;flex-wrap:wrap;align-items:center">${e.orig?`<span class="tag" style="color:var(--yel)">No lugar de: ${esc(EX[e.orig].n.replace(/\s*\(.*?\)/g,''))}</span>`:''}<button class="tag" style="padding:7px 11px;color:var(--blue)" onclick="swapSheet('${orig}')">⇄ Aparelho ocupado? Trocar</button></div>`}
function swapSheet(orig){const A=ACTIVE;const cur=(A.swap&&A.swap[orig])||(S.cfg.swaps&&S.cfg.swaps[A.sess]&&S.cfg.swaps[A.sess][orig])||orig;const L=altsFor(orig,cur);const o=EX[orig];
 openSheet(`<h2>Trocar exercício</h2><p class="small mut" style="margin:6px 0 4px">${esc(o.n.replace(/\s*\(.*?\)/g,''))} · ${o.m.map(x=>REG_N[x]).join(', ')}</p><p class="tiny mut" style="margin:0 0 10px">Opções que trabalham os mesmos músculos. As cargas de cada exercício ficam guardadas separadas.</p>
 ${cur!==orig?`<button class="row" style="width:100%;border:1px solid var(--line);border-radius:12px;margin-bottom:8px" onclick="doSwap('${orig}','${orig}')"><div class="grow t">↩ Voltar para ${esc(o.n.replace(/\s*\(.*?\)/g,''))}</div></button>`:''}
 <div class="rows">${L.map(([id,x])=>`<button class="row" onclick="doSwap('${orig}','${id}')" style="gap:10px">${MOVES[id]?`<svg class="mv" data-mv="${id}" viewBox="0 0 200 150" style="width:58px;flex:none;background:#1e2125;border-radius:8px">${moveFrame(id,0)}</svg>`:'<span style="width:58px;flex:none"></span>'}<div class="grow" style="min-width:0"><div class="t">${esc(x.n.replace(/\s*\(.*?\)/g,''))}${id===cur?' ✓':''}</div><div class="d">${eqTag(x.n)} · ${x.m.map(m=>REG_N[m]).join(', ')}${x.custom?' · seu':''}</div></div><span class="chev"></span></button>`).join('')}</div>
 <label class="flex small" style="gap:8px;margin:12px 0 0;align-items:center"><input type="checkbox" id="swfix" style="width:auto"> Minha academia não tem: trocar sempre neste treino</label>
 <div class="sec"><h3>Fiz outro</h3></div><div class="flex" style="gap:8px"><input id="swname" placeholder="Ex.: remada cavalinho"><button class="btn sm" style="width:auto" onclick="swapCustom('${orig}')">Usar</button></div>
 <button class="btn ghost" style="margin-top:12px" onclick="swapAI('${orig}')" ${aiOn()?'':'disabled'}>Perguntar ao coach o que fazer</button><div id="swai"></div>`);animateMoves&&animateMoves()}
function doSwap(orig,id){const A=ACTIVE;const fix=$('#swfix')&&$('#swfix').checked;A.swap=A.swap||{};
 if(id===orig){delete A.swap[orig];if(S.cfg.swaps&&S.cfg.swaps[A.sess]&&S.cfg.swaps[A.sess][orig]){delete S.cfg.swaps[A.sess][orig];touch('cfg/main')}}
 else{A.swap[orig]=id;if(fix){S.cfg.swaps=S.cfg.swaps||{};S.cfg.swaps[A.sess]=S.cfg.swaps[A.sess]||{};S.cfg.swaps[A.sess][orig]=id;touch('cfg/main')}}
 saveActive();closeSheet();render();const pv=(A.done[orig]||[]).length&&id!==orig;toast(id===orig?'Exercício original de volta':'Trocado por '+EX[id].n.replace(/\s*\(.*?\)/g,'')+(pv?'. As séries já feitas continuam salvas':''))}
function swapCustom(orig){const n=($('#swname').value||'').trim();if(!n){toast('Escreva o nome do exercício');return}const o=EX[orig];
 const id='cx_'+n.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'_').slice(0,30);
 S.cfg.customEx=S.cfg.customEx||{};S.cfg.customEx[id]={n:n.charAt(0).toUpperCase()+n.slice(1),m:o.m,s:o.s||[]};touch('cfg/main');loadCustomEx();doSwap(orig,id)}
async function swapAI(orig){const o=EX[orig];const out=$('#swai');const extra=($('#swname').value||'').trim();if(out)out.innerHTML='<p class="small mut"><span class="spin"></span> Pensando…</p>';
 try{const t=await aiAsk(`Treino de academia de hoje: ${SESS[ACTIVE.sess].name}. Exercícios da sessão: ${exList(ACTIVE.sess).filter(x=>x.type==='std').map(x=>EX[x.id].n).join('; ')}.
O atleta não pode fazer "${o.n}" (músculos: ${o.m.map(x=>REG_N[x]).join(', ')}) porque o aparelho está ocupado ou a academia não tem.${extra?' Ele disse: "'+extra+'".':''}
Catálogo do app (id: nome): ${Object.entries(EX).filter(([id,x])=>x.m&&x.m.length).map(([id,x])=>id+': '+x.n).join(' | ')}
Sugira 3 substitutos que treinem os mesmos músculos, de preferência do catálogo (use o id). Pode sugerir um fora do catálogo com id vazio. Diga séries e repetições iguais às do plano e uma dica curta de execução.
Responda SOMENTE com JSON: {"opcoes":[{"id":"","nome":"","dica":""}]}`,{tier:'quick',json:true});
  const j=parseJSON(t);if(!j||!j.opcoes)throw{message:'O coach não respondeu. Use uma das opções acima.'};
  out.innerHTML=`<div class="rows" style="margin-top:10px">${j.opcoes.slice(0,3).map((x,i)=>{const ok=x.id&&EX[x.id];return`<button class="row" onclick="${ok?`doSwap('${orig}','${x.id}')`:`$('#swname').value=${JSON.stringify(x.nome||'').replace(/"/g,'&quot;')};swapCustom('${orig}')`}"><div class="grow"><div class="t">${esc(ok?EX[x.id].n:x.nome)}</div><div class="d" style="white-space:normal">${esc(x.dica||'')}</div></div><span class="chev"></span></button>`}).join('')}</div>`}
 catch(e){if(out)out.innerHTML=`<p class="small mut">${e&&e.code?aiErr(e):esc(e&&e.message||'Não deu certo.')}</p>`}}
