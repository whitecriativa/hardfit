/* ===== HardFit 2: uma navegação, um lugar para registrar, um cérebro de IA =====
   Abas: Hoje · Treino · (+) Registrar · Evolução · Coach. Ajustes na engrenagem do Hoje. */
I.plus='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
I.gear='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
I.chart='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><path d="M5 16l4-5 4 3 6-8"/></svg>';
I.clip='<svg width="28" height="28" style="display:block;margin:0 auto 6px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.9-8.9a3.7 3.7 0 0 1 5.2 5.2l-8.9 8.9a1.8 1.8 0 0 1-2.6-2.6l8.2-8.2"/></svg>';

const fmtDY=k=>fmtD(k)+(String(k).slice(0,4)!==dk().slice(0,4)?' '+String(k).slice(0,4):'');
const NAV=[['hoje','Hoje',I.home],['treinar','Treino',I.bar],['+','Registrar',I.plus],['evolucao','Evolução',I.chart],['coach','Coach',I.coach]];
function renderTabs(){$('#tabs').innerHTML=NAV.map(([k,n,ic])=>k==='+'?`<button class="plus" onclick="openReg()" aria-label="Registrar">${ic}</button>`:`<button class="${TAB===k?'on':''}" onclick="go('${k}')" aria-label="${n}">${ic}<span>${n}</span></button>`).join('')}
V.dietaP=()=>`${hdr('Dieta')}${V.dieta().replace(/<h1[^>]*>.*?<\/h1>/,'')}`;

/* ===== Cérebro: tudo o que a IA precisa, num contexto só ===== */
const ctxBase=ctx;
ctx=function(days=14){let o;try{o=JSON.parse(ctxBase(days))}catch(e){return ctxBase(days)}
 o.protocolo={origem:'Protocolo de dieta e treino prescrito pelo antigo coach e nutricionista, que o atleta segue no app',
  dieta:DIET.meals.map((m,i)=>({refeicao:m.n,horario:m.h,kcal_estimado:(MEAL_K[i]||[]).map(x=>x.k),opcoes:m.opts.map(op=>op.n+': '+op.i.join('; '))})),agua_l:DIET.agua/1000,
  treino:Object.entries(SESS).filter(([k,s])=>!s.hidden).map(([k,s])=>({sessao:s.full||s.name,exercicios:s.ex.map(e=>e==='BISET'?'bi-set abdominal':EX[e]?EX[e].n:e)})),
  metodo:'séries tipadas (aquecimento, feeder, 3 work sets de 6 a 10), dupla progressão por PSE, cardio Z2 115 a 130 bpm, 5 L de água'};
 const X=Object.values(S.exams).sort(by('date')).slice(-2);
 o.exames=X.map(x=>({data:x.date,tipo:x.r&&x.r.tipo,resumo:x.r&&x.r.resumo,fora_da_faixa:((x.r&&x.r.itens)||[]).filter(i=>i.status&&!/normal|sem ref/i.test(i.status)).map(i=>i.nome+' '+i.valor+' '+(i.unidade||'')+' ('+i.status+', ref '+(i.referencia||'-')+')'),treino_e_dieta:x.r&&x.r.treino_e_dieta}));
 const E=evals();const ev=E[E.length-1];if(ev)o.avaliacao_fisica={data:dk(new Date(ev.t)),nota_geral:ev.j.nota_geral,gordura_faixa:ev.j.gordura_faixa,prioridades:ev.j.prioridades,primeira:E[0]!==ev?{data:dk(new Date(E[0].t)),nota_geral:E[0].j.nota_geral}:null};
 const P=Object.values(S.photos);if(P.length){const ds=[...new Set(P.map(p=>p.date))].sort();o.fotos_corpo={datas:ds.slice(-6),total:P.length}}
 const W=Object.values(S.body).filter(b=>b.peso).sort(by('date'));if(W.length)o.peso_historico=W.slice(-8).map(b=>({d:b.date,kg:b.peso}));
 const fa=faseAtual();if(fa)o.fase_atual={nome:fa.D.nome,semana:fa.sem+' de '+fa.D.semanas,etapa:fa.et[2],objetivo:fa.D.objetivo,remedio:medOf()?{nome:medOf().nome,dose:medOf().dose||null,tipo:medOf().tipo,dia_aplicacao:medOf().dia!=null?['domingo','segunda','terça','quarta','quinta','sexta','sábado'][medOf().dia]:null,cuidados:medOf().regras}:'nenhum',habitos:fa.D.habitos.map(x=>x.n),regras:fa.D.blocos.map(([t,L])=>t+': '+L.join('; ')),habitos_7_dias:lastDays(7).map(k=>({d:k,feitos:Object.keys(((S.days[k]||{}).hab)||{}).filter(x=>((S.days[k]||{}).hab)[x])}))};
 o.modo_do_dia=dayMode().k;return JSON.stringify(o)};

/* leitura do dia integrada (substitui a leitura só do check-in) */
aiCheckin=async function(k,onText){const m=dayMode();
 return aiAsk(`Contexto (JSON): ${ctx(10)}

Tarefa: leitura do coach para hoje (${k}). Modo do dia: ${m.k==='reset'?'protocolo de retomada, dia '+(m.st.i+1)+' de 3':m.k==='evento'?'preparação para '+m.e.name+' em '+m.e.date:m.k==='sugere'?'ele saiu do trilho ('+m.why+')':'rotina normal'}.
Cruze tudo: check-in e dores, sono, o que comeu ontem e hoje (kcal e furos), água, treinos e carga, exames, avaliação física, protocolo e metas.
Escreva 4 a 6 tópicos curtos com "- ":
- como ele chegou hoje e por quê (cite os dados);
- a decisão de treino para hoje (treino do plano, reduzir para 2 work sets e PSE até 7, Z2 leve ou descanso);
- comida e água de hoje, a partir do protocolo;
- um ponto dos exames ou da avaliação física, só se for relevante hoje;
- uma frase de motivação verdadeira.`,{tier:'quick',onText})};

function dayMode(){const st=typeof resetState==='function'?resetState():null;if(st)return{k:'reset',st};
 const e=nextEvent();if(e&&daysTo(e.date)<=21)return{k:'evento',e};
 const why=resetReason();if(why)return{k:'sugere',why};return{k:'normal'}}

/* ===== HOJE ===== */
V.hoje=()=>{ensureFase();const d=new Date(),k=dk(),h=d.getHours();const D=S.days[k]||{};const r=readiness(k);const m=dayMode();
 const greet=h<12?'Bom dia':h<18?'Boa tarde':'Boa noite';const ws=weekSummary();const act=activeSet();const water=D.water||0;const kc=dayKcal(k);const meals=D.meals||{};
 const fa=faseAtual();const tagM=m.k==='reset'?`<span class="tag"><i style="background:var(--grn)"></i>Retomada ${m.st.over?'concluída':'dia '+(m.st.i+1)+'/3'}</span>`:m.k==='evento'?`<span class="tag"><i style="background:var(--yel)"></i>${daysTo(m.e.date)>0?daysTo(m.e.date)+' dias para '+esc(m.e.name):esc(m.e.name)}</span>`:'';
 const treino=S.cfg.flex?[nextSession()]:todayActs();
 return`<div class="between" style="margin:8px 0 18px"><div class="brand">${plateMark()} HardFit</div><div class="flex" style="gap:10px"><span id="syncdot" class="sync ${DB.status}"><i></i>${syncLabel()}</span><button class="ib" onclick="push('ajustes')" aria-label="Ajustes">${I.gear}</button></div></div>
 <h1>${greet}, ${esc(S.cfg.name)}</h1><div class="lead">${DOW[d.getDay()]}, ${d.getDate()} de ${MON[d.getMonth()]}</div>
 ${!IS_CLAUDE()&&!SB.on?`<button class="panel" style="margin:16px 0 0;width:100%;text-align:left;border-color:var(--blue)" onclick="push('conta')"><div class="between"><h3>Ative a sincronização</h3><span class="chev"></span></div><p class="small mut" style="margin:6px 0 0">Crie seu acesso uma vez para salvar na nuvem e liberar a IA.</p></button>`:''}

 <div class="panel" style="margin-top:18px;padding:18px">
  <div class="flex" style="gap:14px;align-items:center">
   <div class="plate" style="width:84px;height:84px;flex:none">${plateSVG(r?r.score:null,r?r.c:'#30353b')}<div class="c"><b style="font-size:26px">${r?r.score:'–'}</b><span style="font-size:9px">prontidão</span></div></div>
   <div style="flex:1;min-width:0"><h3>Coach do dia</h3><div class="flex" style="margin-top:6px;gap:6px;flex-wrap:wrap">${tagM||(r?`<span class="tag"><i style="background:${r.c}"></i>${r.label}</span>`:'')}${fa?`<button class="tag" onclick="push('fase')"><i style="background:var(--grn)"></i>Glicose · sem ${fa.sem}</button>`:''}</div></div>
  </div>
  ${m.k==='sugere'?`<div style="margin-top:14px;padding:12px;border-radius:12px;background:var(--s2)"><p class="small" style="margin:0 0 10px">${esc(m.why)}. Três dias simples para voltar à constância, sem culpa e sem compensar.</p><div class="flex" style="gap:8px"><button class="btn sm" onclick="startReset(${JSON.stringify(m.why).replace(/"/g,'&quot;')})">Começar retomada</button><button class="btn sm ghost" onclick="S.cfg.resetDismiss=dk();touch('cfg/main');render()">Agora não</button></div></div>`:''}
  ${!r?`<p class="small mut" style="margin:14px 0 12px">Comece pelo check-in: 30 segundos e o coach monta o seu dia com tudo o que sabe de você.</p><button class="btn blue" onclick="startCheckin()">Fazer check-in</button>`:`<div id="aibox" style="margin-top:14px">${D.ai?`<div class="ai md">${md(D.ai)}</div>`:aiOn()?`<button class="btn sm blue" onclick="runCheckinAI()">Gerar leitura do dia</button>`:`<p class="small">${r.rec}</p>`}</div>`}
  ${m.k==='reset'&&!m.st.over?resetInline(m.st):''}
  ${m.k==='reset'&&m.st.over?`<button class="txtbtn" style="margin-top:12px" onclick="push('retomada')">Ver resultado da retomada</button>`:''}
  ${m.k==='evento'?eventInline(m.e):''}
  ${r?`<div class="flex" style="margin-top:12px;gap:16px">${D.ai&&aiOn()?`<button class="txtbtn" onclick="day(dk()).ai=null;touch('days/'+dk());runCheckinAI()">Refazer leitura</button>`:''}<button class="txtbtn" onclick="startCheckin()">Editar check-in</button></div>`:''}
 </div>

 <div class="sec"><h3>Plano de hoje</h3><button onclick="push('dia',dk())">Ver o dia</button></div>
 <div class="rows">${treino.map(a=>actRow(a,k)).join('')||`<div class="row"><div class="grow mut">Sem treino planejado</div></div>`}</div>
 ${faseHabitos(k)}
 <div class="panel" style="margin-top:10px"><div class="between"><h3>Refeições</h3><button class="small" style="color:var(--blue)" onclick="push('dietaP')">Dieta completa</button></div>
  <div class="chips" style="margin-top:12px">${DIET.meals.map((ml,i)=>`<button class="chip ${meals[i]?'on':''}" style="${meals[i]?'background:var(--grn);color:#10261a;border-color:var(--grn)':''}" onclick="toggleMeal('${k}',${i})">${meals[i]?'✓ ':''}${ml.n.replace(' da manhã','').replace(' da tarde','')}</button>`).join('')}</div>
  <div class="between small" style="margin-top:12px"><span class="mut">${kc.reg?`${kc.kcal} de ${kc.alvo} kcal${kc.furos?', '+kc.furos+' fora do plano':''}`:'Toque na refeição que você fez'}</span><button style="color:var(--blue)" onclick="openReg()">Comi outra coisa</button></div></div>
 <div class="panel"><div class="between"><h3>Água</h3><span class="small mut n">${fmtKg(water/1000)} de 5 L</span></div><div class="bar" style="margin:12px 0"><i style="width:${Math.min(100,water/50)}%;background:var(--blue)"></i></div><div class="flex" style="gap:6px"><button class="chip" onclick="addWater(500)">+500 ml</button><button class="chip" onclick="addWater(710)">+710 ml</button><button class="chip" onclick="waterSheet()">Outro</button></div></div>

 <div class="sec"><h3>Semana</h3><span class="small mut">${streak()} dia(s) seguidos</span></div>
 <div class="panel"><div class="week">${ws.w.map((x,i)=>`<button onclick="${x<=k?`push('dia','${x}')`:''}" style="text-align:center"><div class="d">${'STQQSSD'[i]}</div><div class="p ${act.has(x)?'on':''} ${x===k?'today':''}">${parseDk(x).getDate()}</div></button>`).join('')}</div>
  <div class="strip" style="margin-top:14px;border:0;background:none"><div><b>${ws.tre}</b><span>treinos</span></div><div><b>${Math.floor(ws.cmin/60)}h${pad(Math.round(ws.cmin%60))}</b><span>cardio</span></div><div><b>${ws.diet}</b><span>dias dieta</span></div><div><b>${ws.ativos}/7</b><span>ativos</span></div></div>
  <p class="tiny mut" style="margin:8px 0 0;text-align:center">Toque num dia para ver como foi</p></div>`};
function resetInline(st){const{R,i}=st;const D=RESET_DAYS[i];const k=addDays(R.start,i);const c=rCount(R,i);
 return`<div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--line)"><div class="between"><b class="small">Retomada · ${D.t}</b><span class="small mut n">${c.n}/${c.t}</span></div><div class="bar" style="margin:10px 0"><i style="width:${c.n/c.t*100}%;background:var(--grn)"></i></div>
 ${D.it.map(it=>{const on=rDone(R,i,it);const auto=it.auto&&it.auto(k);return`<button class="flex small" style="gap:10px;padding:6px 0;width:100%;text-align:left;align-items:flex-start" ${auto?'':`onclick="rTog(${i},'${it.id}')"`}><span style="width:18px;height:18px;border-radius:6px;border:2px solid ${on?'var(--grn)':'var(--line2)'};background:${on?'var(--grn)':'none'};flex:none;margin-top:1px"></span><span style="${on?'text-decoration:line-through;color:var(--steel2)':''}">${it.n}</span></button>`}).join('')}
 <button class="txtbtn" style="margin-top:6px" onclick="push('retomada')">Ver os 3 dias</button></div>`}
function eventInline(e){const p=e.plan;const h=p&&p.dias&&p.dias.find(x=>x.data===dk());
 return`<div style="margin-top:14px;padding-top:14px;border-top:1px solid var(--line)"><b class="small">${esc(e.name)}</b>${h?`<div class="small" style="margin-top:8px;line-height:1.6">${h.treino?`<div><b>Treino:</b> ${esc(h.treino)}</div>`:''}${h.comida?`<div><b>Comida:</b> ${esc(h.comida)}</div>`:''}${h.sono?`<div><b>Sono:</b> ${esc(h.sono)}</div>`:''}</div>`:`<p class="small mut" style="margin:6px 0 0">${p?'Sem item para hoje no plano.':'O plano de preparação ainda não foi gerado.'}</p>`}<button class="txtbtn" style="margin-top:8px" onclick="push('evento','${e.id}')">${p?'Ver preparação completa':'Gerar preparação'}</button></div>`}

/* ===== REGISTRAR: um lugar para tudo ===== */
let REG=null;
function openReg(preset){REG={txt:'',files:[],when:'hoje',date:dk(),busy:false,out:null,...(preset||{})};drawReg();$('#flow').classList.add('show')}
function regDate(){return REG.when==='hoje'?dk():REG.when==='ontem'?addDays(dk(),-1):(REG.date||dk())}
function drawReg(){const R=REG;const f=$('#flow');
 if(R.out){f.innerHTML=`<div class="between" style="padding:6px 18px 10px"><span></span><b>Registrado</b><button class="ib" onclick="closeFlow();render()" aria-label="Fechar">${I.x}</button></div>
  <div class="fb">${R.out.resposta?`<div class="panel ai"><p style="margin:0">${esc(R.out.resposta)}</p></div>`:''}
  ${R.out.itens.length?`<div class="rows" style="margin-top:12px">${R.out.itens.map(x=>`<button class="row" ${x.go?`onclick="closeFlow();${x.go}"`:''}><span class="sw" style="background:${x.c||'var(--grn)'}"></span><div class="grow"><div class="t">${esc(x.t)}</div>${x.d?`<div class="d">${esc(x.d)}</div>`:''}</div>${x.go?'<span class="chev"></span>':''}</button>`).join('')}</div>`:'<p class="small mut">Nada para registrar nessa mensagem.</p>'}</div>
  <div class="ff"><button class="btn ghost" onclick="openReg()">Registrar mais</button><button class="btn" onclick="closeFlow();render()">Pronto</button></div>`;return}
 f.innerHTML=`<div class="between" style="padding:6px 18px 10px"><button class="ib" onclick="closeFlow()" aria-label="Fechar">${I.x}</button><b>Registrar</b><span style="width:40px"></span></div>
 <div class="fb">
  <div class="chips">${[['+500 ml de água',"addWater(500);closeFlow();toast('500 ml registrados')"],['Check-in','closeFlow();startCheckin()'],['Treinar agora',"closeFlow();go('treinar')"],['CrossFit','closeFlow();cardioForm(\'crossfit\')'],['Outro cardio','closeFlow();cardioForm()'],['Peso','closeFlow();bodyForm()'],['Aplicação GLP-1','closeFlow();glpDoseSheet()']].map(([n,a])=>`<button class="chip" onclick="${a}">${n}</button>`).join('')}</div>
  <textarea id="regt" rows="5" style="margin-top:14px;font-size:16px" placeholder="O que aconteceu? Escreva do seu jeito:
comi 2 pastéis e uma coca
dormi mal, acordei 3 vezes
pesei 103,9
vou correr uma prova no dia 20
foto do corpo de março do ano passado" oninput="REG.txt=this.value">${esc(R.txt)}</textarea>
  <label class="drop" style="margin-top:12px;padding:16px">${I.clip}<b>Fotos ou PDF</b>Prato, corpo (pode ser foto antiga), exame ou print. A IA identifica cada uma.<input type="file" accept="image/*,application/pdf" multiple style="display:none" onchange="regAdd(this.files)"></label>
  ${R.files.length?`<div class="g3" style="margin-top:10px">${R.files.map((x,i)=>`<div style="position:relative">${x.pdf?`<div class="drop" style="aspect-ratio:3/4;display:grid;place-items:center;padding:4px"><b>PDF</b></div>`:`<img src="${x.url}" alt="" style="width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:10px">`}<button onclick="REG.files.splice(${i},1);drawReg()" aria-label="Remover" style="position:absolute;top:4px;right:4px;width:26px;height:26px;border-radius:50%;background:rgba(0,0,0,.6);color:#fff">×</button></div>`).join('')}</div>`:''}
  <div class="field" style="margin-top:16px"><label>Quando foi</label><div class="chips">${[['hoje','Hoje'],['ontem','Ontem'],['outra','Outra data']].map(([k,n])=>`<button class="chip ${R.when===k?'on':''}" onclick="REG.txt=$('#regt').value;REG.when='${k}';drawReg()">${n}</button>`).join('')}</div>
   ${R.when==='outra'?`<input type="date" style="margin-top:10px" value="${R.date}" max="${dk()}" onchange="REG.date=this.value">`:''}
   <p class="tiny mut" style="margin:8px 0 0">Para fotos antigas do corpo, escolha a data em que foram tiradas: elas entram na sua linha do tempo para comparar.</p></div>
  <div id="regst"></div>
 </div>
 <div class="ff"><button class="btn" id="regbtn" onclick="regSend()">${aiOn()?'Registrar':'Salvar no diário'}</button></div>`}
async function regAdd(fl){REG.txt=($('#regt')||{}).value||REG.txt;for(const f of [...fl].slice(0,8)){const pdf=/pdf/.test(f.type)||/\.pdf$/i.test(f.name);REG.files.push({f,pdf,url:pdf?null:URL.createObjectURL(f)})}drawReg()}
let REGT=null;const regSt=t=>{clearInterval(REGT);const e=$('#regst');if(!e)return;if(!t){e.innerHTML='';return}const t0=Date.now();const draw=()=>{const s=Math.round((Date.now()-t0)/1000);e.innerHTML=`<div class="panel small" style="margin-top:12px"><span class="spin"></span> ${esc(t)}${s>4?` <span class="mut">${s}s</span>`:''}${s>20?'<div class="tiny mut" style="margin-top:6px">A IA gratuita está lenta agora. Deixe o app aberto nesta tela.</div>':''}</div>`};draw();REGT=setInterval(draw,1000)};
async function regSend(){if(REG.busy)return;REG.txt=($('#regt')||{}).value||'';const txt=REG.txt.trim(),k=regDate();
 if(!txt&&!REG.files.length){toast('Escreva algo ou anexe uma foto');return}
 if(!aiOn()){if(txt){const d=day(k);d.notes=d.notes||[];d.notes.push({t:Date.now(),txt});touch('days/'+k)}REG.out={resposta:REG.files.length?'Sem internet agora: o texto foi para o diário. As fotos precisam da IA para serem identificadas, mande de novo quando tiver sinal.':'',itens:txt?[{t:'Anotado no diário',d:fmtD(k)}]:[]};drawReg();return}
 REG.busy=true;const b=$('#regbtn');if(b)b.disabled=true;
 try{const out=await regRoute(txt,REG.files,k);REG.out=out}catch(e){regSt('');REG.busy=false;if(b)b.disabled=false;const imgs=REG.files.filter(x=>!x.pdf).length;const el=$('#regst');if(el)el.innerHTML=`<div class="panel small" style="margin-top:12px;border-color:var(--red)">${e&&e.code?esc(aiErr(e)):esc(e&&e.message||'Não deu certo. Tente de novo.')}${imgs?`<p style="margin:10px 0 8px">Se forem fotos do corpo, salve sem a IA e compare depois:</p><button class="btn sm" onclick="regSaveBody()">Salvar ${imgs} foto(s) do corpo em ${fmtDY(k)}</button><p class="tiny mut" style="margin:6px 0 0">Ordem: 1ª frente, 2ª lado, 3ª costas.</p>`:''}</div>`;return}
 REG.busy=false;drawReg();render()}

async function regSaveBody(){const k=regDate();const imgs=REG.files.filter(x=>!x.pdf);const P=['Frente','Lado','Costas'];regSt('Guardando as fotos…');let n=0;
 try{for(const[i,x]of imgs.entries()){const bl=(REG.full&&REG.full[i])||await shrink(await fileToImg(x.f),1600);const a=await uploadAsset(bl);const id=uid('P');S.photos[id]={id,t:Date.now(),date:k,pose:P[i%3],asset:a.id,ai:''};touch('photos/'+id);n++}}catch(e){regSt('');toast('Falha ao enviar: '+(e&&e.message||'erro'));return}
 regSt('');REG.out={resposta:'',itens:[{t:n+' foto(s) do corpo salvas',d:'Em '+fmtDY(k)+'. Toque para comparar',go:"go('evolucao');push('comparar')",c:'var(--yel)'}]};drawReg();render()}
async function regRoute(txt,files,k){const itens=[];let resposta='';
 const pdfs=files.filter(x=>x.pdf).map(x=>x.f);const imgs=files.filter(x=>!x.pdf);
 regSt(imgs.length?'Olhando as fotos…':'Entendendo…');
 const blobs=[],full=[];for(const x of imgs){const im=await fileToImg(x.f);blobs.push(await shrink(im,896));full.push(await shrink(im,1600))}if(REG)REG.full=full;
 let r={acoes:[],imagens:[],resposta:''};
 if(txt||blobs.length){const t=await aiAsk(`Contexto (JSON): ${ctx(7)}

O atleta usou o botão Registrar do app. Data escolhida: ${k}${k!==dk()?' (não é hoje)':''}. Hoje é ${dk()}.
Texto dele: """${txt||'(sem texto)'}"""
${blobs.length?`Ele anexou ${blobs.length} imagem(ns), na ordem.`:''}
Entenda TUDO o que ele quis registrar e devolva SOMENTE JSON válido:
{"imagens":[{"i":0,"tipo":"prato|corpo|exame|outro","pose":"Frente|Lado|Costas","data":"AAAA-MM-DD"}],
"acoes":[...],
"resposta":"resposta de coach em até 3 linhas, acolhedora e motivadora quando ele estiver mal, sem emojis"}
Imagens: "corpo" é foto do físico dele para acompanhar evolução (diga a pose). "data" da foto: a data que ele disser no texto; se não disser, ${k}. "exame" é laudo, resultado de laboratório ou bioimpedância. "prato" é comida ou bebida.
Tipos de ação (datas AAAA-MM-DD; padrão ${k}):
{"tipo":"alimento","img":0,"n":5,"titulo":"","itens":[{"nome":"","porcao":"","kcal":0}],"kcal":0,"p":0,"c":0,"g":0,"fora_do_plano":true,"nivel":"dentro|leve|moderado|alto","vs_plano":"","impacto":"1 frase honesta sem drama","proximo_passo":"1 frase, sem jejum compensatório","data":""}  para cada comida ou bebida (foto de prato ou texto). n: 0 café, 1 almoço, 2 lanche, 3 jantar, 4 ceia, 5 extra. Compare com o protocolo; estime pela TACO.
{"tipo":"refeicao","n":0,"feita":true,"data":""}  quando ele disser que seguiu a refeição do plano
{"tipo":"agua","ml":500,"data":""}
{"tipo":"cardio","mod":"z2|corrida|bike|natacao|crossfit","min":0,"km":0,"fc":0,"pse":0,"notas":"","data":""}
{"tipo":"peso","kg":0,"data":""}
{"tipo":"checkin","fadiga":1-5,"sono":1-5,"dor":1-5,"estresse":1-5,"humor":1-5,"obs":"","data":""}  só se ele falar de como está; 5 = melhor; use 3 no que não falou
{"tipo":"evento","nome":"","data":"","fim":"","descricao":"","objetivo":"","categoria":"legendarios|corrida|crossfit|trilha|outro"}  quando ele contar de prova, competição, viagem ou desafio que vem aí
{"tipo":"retomada","motivo":""}  quando ele disser que saiu da rotina, furou a dieta por dias, voltou de viagem ou evento e quer voltar ao normal
Não invente ações que ele não descreveu.`,{images:blobs.length?blobs:undefined,tier:'default',json:true});
  r=parseJSON(t)||r;if(!r.acoes)r.acoes=[];if(!r.imagens)r.imagens=[];resposta=r.resposta||''}
 const tipoImg=i=>(r.imagens.find(x=>+x.i===i)||{}).tipo||'outro';
 // fotos do corpo
 const corpo=r.imagens.filter(x=>x.tipo==='corpo'&&blobs[+x.i]);
 if(corpo.length){regSt('Guardando as fotos do corpo…');for(const x of corpo){const date=/^\d{4}-\d{2}-\d{2}$/.test(x.data||'')&&x.data<=dk()?x.data:k;const pose=['Frente','Lado','Costas'].includes(x.pose)?x.pose:'Frente';
   const a=await uploadAsset(full[+x.i]);const id=uid('P');S.photos[id]={id,t:Date.now(),date,pose,asset:a.id,ai:''};touch('photos/'+id)}
  const ds=[...new Set(corpo.map(x=>/^\d{4}-\d{2}-\d{2}$/.test(x.data||'')?x.data:k))];
  itens.push({t:corpo.length+' foto(s) do corpo',d:'Linha do tempo em '+ds.map(fmtDY).join(', ')+'. Toque para comparar',go:"go('evolucao');push('comparar')",c:'var(--yel)'})}
 // pratos: anexa a foto ao registro de alimento
 for(const a of r.acoes.filter(a=>a.tipo==='alimento'&&a.img!=null&&blobs[+a.img])){try{a.foto=(await uploadAsset(full[+a.img])).id}catch(e){}}
 // exames (imagens marcadas como exame + PDFs)
 const exF=[...pdfs,...r.imagens.filter(x=>x.tipo==='exame'&&imgs[+x.i]).map(x=>imgs[+x.i].f)];
 if(exF.length){const{r:er,imgs:eim}=await aiExam(exF,regSt);regSt('Guardando o exame…');const ids=[];for(const bb of eim){try{ids.push((await uploadAsset(bb)).id)}catch(e){}}
  const id=uid('X');S.exams[id]={id,t:Date.now(),date:er.data_coleta&&/^\d{4}-\d{2}-\d{2}$/.test(er.data_coleta)?er.data_coleta:k,r:er,pages:ids};touch('exams/'+id);
  const n=(er.itens||[]).filter(i=>i.status&&!/normal|sem ref/i.test(i.status)).length;itens.push({t:'Exame: '+(er.tipo||'laudo'),d:(er.itens||[]).length+' itens'+(n?', '+n+' para acompanhar':', todos na faixa'),go:`go('evolucao');push('exame','${id}')`,c:n?'var(--yel)':'var(--grn)'})}
 // ações de registro
 const acts=r.acoes.map(a=>({...a,data:/^\d{4}-\d{2}-\d{2}$/.test(a.data||'')?a.data:k}));
 applyActions(k,acts.filter(a=>['alimento','cardio','peso','agua','refeicao','checkin'].includes(a.tipo)),'app');
 acts.forEach(a=>{if(a.tipo==='alimento')itens.push({t:(a.titulo||'Refeição')+': '+Math.round(+a.kcal||0)+' kcal',d:(MEAL_N[a.n??5]||'')+(a.fora_do_plano!==false?', fora do plano':'')+(a.proximo_passo?'. '+a.proximo_passo:''),c:(NIVEL[a.nivel]||NIVEL.dentro).c,go:`push('dia','${a.data}')`});
  else if(a.tipo==='cardio'&&+a.min)itens.push({t:(ACT[a.mod]||ACT.z2).n+' '+a.min+' min',d:fmtD(a.data)});
  else if(a.tipo==='peso'&&+a.kg)itens.push({t:'Peso '+fmtKg(+a.kg)+' kg',d:fmtD(a.data),go:"go('evolucao')"});
  else if(a.tipo==='agua')itens.push({t:'Água +'+a.ml+' ml',d:fmtD(a.data),c:'var(--blue)'});
  else if(a.tipo==='refeicao')itens.push({t:(DIET.meals[a.n]||{n:'Refeição'}).n+' do plano',d:'marcada como feita'});
  else if(a.tipo==='checkin')itens.push({t:'Check-in',d:'sono '+(a.sono||3)+'/5, humor '+(a.humor||3)+'/5'});
  else if(a.tipo==='evento'&&a.nome&&a.data){const id=uid('E');const cat=EVT[a.categoria]?a.categoria:'outro';S.events[id]={id,t:Date.now(),tipo:cat,name:a.nome,date:a.data,end:a.fim&&a.fim>=a.data?a.fim:a.data,desc:a.descricao||EVT[cat].d,obj:a.objetivo||'',plan:null,done:{}};touch('events/'+id);genEvent(id).catch(()=>{});itens.push({t:'Evento: '+a.nome,d:fmtD(a.data)+'. O coach está montando a preparação',go:`push('evento','${id}')`,c:'var(--yel)'})}
  else if(a.tipo==='retomada'&&!resetState()){S.cfg.reset={start:dk(),motivo:a.motivo||txt.slice(0,80),done:{},ai:''};touch('cfg/main');genReset().catch(()=>{});itens.push({t:'Protocolo de retomada iniciado',d:'3 dias: zerar, base e ritmo. Aparece no Hoje',go:"push('retomada')"})}});
 if(txt){const d=day(k);d.notes=d.notes||[];d.notes.push({t:Date.now(),txt});d.wt=Date.now();touch('days/'+k);if(!itens.length)itens.push({t:'Anotado no diário',d:fmtD(k),go:`push('dia','${k}')`,c:'var(--steel2)'})}
 const outros=r.imagens.filter(x=>x.tipo==='outro').length;if(outros)itens.push({t:outros+' imagem(ns) não identificada(s)',d:'Diga no texto o que é e mande de novo',c:'var(--steel2)'});
 regSt('');return{resposta,itens}}

/* ===== EVOLUÇÃO ===== */
V.evolucao=()=>{const b=bodyTrend(),g=goals();const W=Object.values(S.body).filter(x=>x.peso).sort(by('date'));const pts=W.map(x=>({x:x.date,y:x.peso}));
 const P=Object.values(S.photos);const E=evals();const ev=E[E.length-1];const X=Object.values(S.exams).sort(by('date')).reverse();
 const last={};P.slice().sort(by('date')).forEach(p=>last[p.pose]=p);const dates=[...new Set(P.map(p=>p.date))].sort();
 return`<h1 style="margin-top:8px">Evolução</h1><p class="lead">Peso, fotos, avaliações e exames num lugar só.</p>
 <div class="panel" style="margin-top:16px"><div class="between"><h3>Peso</h3><button class="small" style="color:var(--blue)" onclick="bodyForm()">Registrar</button></div>
  ${b?`<div class="strip" style="margin-top:12px;border:0;background:none"><div><b>${fmtKg(b.atual)}</b><span>kg agora</span></div><div><b>${fmtKg(b.inicio)}</b><span>kg início</span></div><div><b>${g.peso_meta!=null?fmtKg(g.peso_meta):'–'}</b><span>meta</span></div></div>`:''}
  ${pts.length>1?lineChart(pts):`<p class="small mut" style="margin:8px 0 0">${pts.length?'Registre mais pesagens para ver a curva.':'Registre seu peso (de manhã, em jejum) para acompanhar a meta.'}</p>`}</div>
 <div class="panel"><div class="between"><h3>Fotos do corpo</h3><span class="small mut">${dates.length} data(s)</span></div>
  ${P.length?`<div class="g3" style="margin-top:12px">${['Frente','Lado','Costas'].map(p=>last[p]?`<button onclick="CMP.pose='${p}';push('comparar')" style="text-align:left"><img ${assetAttr(last[p].asset)} alt="${p}" style="width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:10px"><div class="tiny mut" style="margin-top:4px">${p}, ${fmtDY(last[p].date)}</div></button>`:`<div class="drop" style="aspect-ratio:3/4;display:grid;place-items:center;padding:4px"><span class="tiny">${p}</span></div>`).join('')}</div>
   <div class="g2" style="margin-top:12px"><button class="btn ghost sm" onclick="push('comparar')" ${dates.length>1?'':'disabled'}>Comparar datas</button><button class="btn sm" onclick="push('avaliacao')" ${aiOn()?'':'disabled'}>Avaliar com o coach</button></div>`:`<p class="small mut" style="margin:8px 0 0">Frente, lado e costas, de manhã, mesma luz. Fotos antigas também valem: escolha a data em que foram tiradas.</p>`}
  <button class="btn ${P.length?'ghost':''} sm" style="margin-top:10px;width:100%" onclick="openReg({txt:'Fotos do corpo'})">Adicionar fotos (de hoje ou antigas)</button></div>
 ${ev?`<button class="panel" style="width:100%;text-align:left" onclick="push('avaliacaoVer','${ev.id}')"><div class="between"><h3>Última avaliação física</h3><b class="n" style="font-size:22px;color:${notaCor(ev.j.nota_geral)}">${fmtKg(ev.j.nota_geral)}</b></div><p class="small mut" style="margin:6px 0 0">${fmtD(dk(new Date(ev.t)))}${ev.j.gordura_faixa?', gordura '+esc(ev.j.gordura_faixa):''}. ${esc((ev.j.resumo||'').slice(0,140))}</p></button>`:''}
 <div class="sec"><h3>Exames</h3><button onclick="openReg({txt:'Exame'})">Enviar</button></div>
 ${X.length?`<div class="rows">${X.slice(0,3).map(x=>{const n=(x.r.itens||[]).filter(i=>i.status&&!/normal|sem ref/i.test(i.status)).length;return`<button class="row" onclick="push('exame','${x.id}')"><span class="sw" style="background:${n?'var(--yel)':'var(--grn)'}"></span><div class="grow"><div class="t">${esc(x.r.tipo||'Exame')}</div><div class="d">${fmtD(x.date)}, ${n?n+' para acompanhar':'tudo na faixa'}</div></div><span class="chev"></span></button>`}).join('')}${X.length>3?`<button class="row" onclick="push('exames')"><div class="grow small">Ver todos (${X.length})</div><span class="chev"></span></button>`:''}</div>`:`<div class="panel small mut">Mande foto ou PDF pelo botão + e a IA lê, traduz e cruza com treino e dieta.</div>`}
 <div class="sec"><h3>Mais detalhes</h3></div>
 <div class="rows">${[['perf','Performance e metas','Séries por grupo, força, academia × CrossFit'],['corpo','Medidas','Peito, coxa, cintura, % de gordura'],['bemestar','Check-ins','Sono, humor, dores ao longo do tempo'],['hist','Histórico de treinos','Sessões de força e cargas'],['histCardio','Histórico de cardio','Minutos e zonas por semana']].map(([v,t,d])=>`<button class="row" onclick="push('${v}')"><div class="grow"><div class="t">${t}</div><div class="d">${d}</div></div><span class="chev"></span></button>`).join('')}</div>`};

/* comparador: duas datas quaisquer, mesma pose, deslizar para ver antes e depois */
let CMP={pose:'Frente',a:null,b:null,pct:50};
V.comparar=()=>{const L=Object.values(S.photos).filter(p=>p.pose===CMP.pose).sort((x,y)=>x.date<y.date?-1:x.date>y.date?1:x.t-y.t);
 const A=L.find(p=>p.id===CMP.a)||L[0],B=L.find(p=>p.id===CMP.b)||L[L.length-1];
 return`${hdr('Comparar fotos')}<div class="seg">${['Frente','Lado','Costas'].map(p=>`<button class="${CMP.pose===p?'on':''}" onclick="CMP={pose:'${p}',a:null,b:null,pct:50};render()">${p}</button>`).join('')}</div>
 ${L.length<2?`<div class="panel small mut" style="margin-top:12px">${L.length?'Só uma foto nesta pose. Adicione outra (pode ser antiga) para comparar.':'Nenhuma foto nesta pose ainda.'}</div><button class="btn" style="margin-top:12px" onclick="openReg({txt:'Fotos do corpo'})">Adicionar fotos</button>`:`
 <div class="g2" style="margin-top:12px"><div class="field"><label>Antes</label><select onchange="CMP.a=this.value;render()">${L.map(p=>`<option value="${p.id}" ${p===A?'selected':''}>${fmtDY(p.date)}</option>`).join('')}</select></div><div class="field"><label>Depois</label><select onchange="CMP.b=this.value;render()">${L.map(p=>`<option value="${p.id}" ${p===B?'selected':''}>${fmtDY(p.date)}</option>`).join('')}</select></div></div>
 <div style="position:relative;border-radius:14px;overflow:hidden;aspect-ratio:3/4;background:#000;touch-action:pan-y">
  <img ${assetAttr(B.asset)} alt="Depois" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">
  <img id="cmpA" ${assetAttr(A.asset)} alt="Antes" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:inset(0 ${100-CMP.pct}% 0 0)">
  <div id="cmpL" style="position:absolute;top:0;bottom:0;left:${CMP.pct}%;width:2px;background:#fff;box-shadow:0 0 6px #000"></div>
  <span class="tag" style="position:absolute;left:8px;top:8px;background:rgba(0,0,0,.6)">${fmtDY(A.date)}</span><span class="tag" style="position:absolute;right:8px;top:8px;background:rgba(0,0,0,.6)">${fmtDY(B.date)}</span></div>
 <input type="range" min="0" max="100" value="${CMP.pct}" style="width:100%;margin-top:12px" oninput="CMP.pct=+this.value;$('#cmpA').style.clipPath='inset(0 '+(100-this.value)+'% 0 0)';$('#cmpL').style.left=this.value+'%'">
 <p class="tiny mut" style="text-align:center;margin:4px 0 0">Arraste para ver antes e depois. ${daysBetween(A.date,B.date)} dias entre as fotos.</p>
 ${(()=>{const sv=(B.cmp||{})[A.id];const busy=CMPST&&CMPST.key===A.id+B.id&&CMPST.st==='busy';const er=CMPST&&CMPST.key===A.id+B.id&&CMPST.st==='err';
  return`<div id="cmpai">${busy?`<div class="panel small" style="margin-top:12px"><span class="spin"></span> Comparando as fotos… a IA gratuita pode levar até 1 minuto. Deixe o app aberto.</div>`:er?`<div class="panel small" style="margin-top:12px;border-color:var(--red)">${CMPST.msg}</div>`:sv?`<div class="panel md ai" style="margin-top:12px"><p class="tiny mut">Leitura do coach · ${fmtDY(A.date)} → ${fmtDY(B.date)}</p>${md(sv)}</div>`:''}</div>
  <button class="btn ${sv?'ghost':''}" style="margin-top:12px" onclick="cmpAI('${A.id}','${B.id}')" ${aiOn()&&A!==B&&!busy?'':'disabled'}>${sv?'Refazer leitura do coach':'O que mudou? Leitura do coach'}</button>`})()}`}`};
let CMPST=null;
const daysBetween=(a,b)=>Math.abs(Math.round((parseDk(b)-parseDk(a))/864e5));
async function cmpAI(a,b){if(CMPST&&CMPST.st==='busy')return;CMPST={key:a+b,st:'busy'};render();
 try{const A=S.photos[a],B=S.photos[b];const ba=await assetBlob(A.asset),bb=await assetBlob(B.asset);
  const t=await aiAsk(`Contexto (JSON): ${ctx(14)}

Tarefa: compare duas fotos do físico do atleta na pose ${B.pose}. A primeira imagem é de ${fmtDY(A.date)} e a segunda de ${fmtDY(B.date)} (${daysBetween(A.date,B.date)} dias depois). Peso registrado perto dessas datas está em peso_historico, se houver.
Como treinador objetivo e respeitoso, em tópicos curtos com "- " (até 10 linhas): o que mudou região por região, o que pode ser só luz, ângulo ou pump, como isso conversa com o protocolo, a dieta e os exames, e a prioridade para as próximas 4 semanas.`,{images:[ba,bb],tier:'default'});
  if(!t||!t.trim())throw{message:'A IA não devolveu texto. Tente de novo.'};
  B.cmp=B.cmp||{};B.cmp[a]=t;touch('photos/'+b);CMPST=null}
 catch(e){CMPST={key:a+b,st:'err',msg:e&&e.code?esc(aiErr(e)):esc(e&&e.message||'Erro')}}
 render()}

/* ===== COACH: uma conversa só, que também age ===== */
V.coach=()=>{const M=S.chat.msgs||[];after.push(()=>{const e=$('#chatend');e&&M.length&&e.scrollIntoView()});
 const sug=['Como estou esta semana?','Furei a dieta no fim de semana, e agora?','Tenho uma prova no dia 20, me prepara','O que meus exames dizem do meu treino?'];
 return`<h1 style="margin-top:8px">Coach</h1><p class="lead">Converse do seu jeito. O coach lê seu protocolo, exames, fotos, comida, sono e treinos, e também registra e cria planos.</p>
 ${aiOn()?'':`<div class="panel small" style="margin-top:12px">${SB.on?'Sem internet agora. A conversa volta quando o celular pegar sinal.':'Ative a sincronização nos Ajustes para usar o coach.'}</div>`}
 <div class="chips" style="margin:14px 0 6px">${[['report','Relatório da semana'],['avaliacao','Avaliação física'],['tecnica','Técnica por vídeo'],['eventos','Eventos']].map(([v,n])=>`<button class="chip" onclick="push('${v}')">${n}</button>`).join('')}</div>
 <div id="chatlog" style="margin-top:12px">${M.length?M.map(m=>`<div class="bubble ${m.r==='u'?'me':'co'}">${m.r==='u'?esc(m.t):md(m.t)}</div>`).join(''):`<div class="rows">${sug.map(s=>`<button class="row" onclick="$('#chatin').value=${JSON.stringify(s).replace(/"/g,'&quot;')};sendChat()"><div class="grow small">${s}</div><span class="chev"></span></button>`).join('')}</div>`}<div id="chatlive"></div><div id="chatend"></div></div>
 <div class="flex" style="position:sticky;bottom:calc(76px + var(--sb));background:var(--floor);padding:10px 0;margin-top:8px"><input id="chatin" placeholder="Fale com o coach" onkeydown="if(event.key==='Enter')sendChat()"><button class="btn sm" onclick="sendChat()" ${aiOn()?'':'disabled'}>Enviar</button></div>
 ${M.length?`<button class="txtbtn" onclick="ask('Apagar a conversa?',()=>{S.chat.msgs=[];touch('chat/main');render()},'Apagar')">Limpar conversa</button>`:''}`};
V.chat=()=>`${hdr('Coach')}${V.coach().replace(/<h1[^>]*>.*?<\/h1>/,'')}`;
const stripAcoes=t=>String(t||'').replace(/\n?ACOES:[\s\S]*$/,'').trim();
aiChat=async function(text,onText){const hist=(S.chat.msgs||[]).slice(-12).map(m=>(m.r==='u'?'Atleta: ':'Coach: ')+m.t).join('\n');
 return aiAsk(`Contexto (JSON): ${ctx(14)}

Conversa até agora:
${hist}
Atleta: ${text}

Responda como o coach, curto e prático (até 8 linhas), em texto simples, usando o protocolo, os exames, a avaliação física e os dados dos últimos dias quando fizer sentido.
Se a mensagem pedir para registrar algo, preparar um evento ou voltar à rotina depois de sair dela, faça e diga que fez. Para isso, termine a resposta com UMA linha final assim (JSON numa linha só):
ACOES: {"acoes":[...]}
Tipos possíveis: {"tipo":"evento","nome":"","data":"AAAA-MM-DD","fim":"AAAA-MM-DD","descricao":"","objetivo":"","categoria":"legendarios|corrida|crossfit|trilha|outro"} | {"tipo":"retomada","motivo":""} | {"tipo":"alimento","n":5,"titulo":"","kcal":0,"p":0,"c":0,"g":0,"fora_do_plano":true,"nivel":"leve","impacto":"","proximo_passo":"","data":""} | {"tipo":"agua","ml":0} | {"tipo":"cardio","mod":"z2","min":0} | {"tipo":"peso","kg":0} | {"tipo":"checkin","sono":3,"humor":3,"estresse":3,"fadiga":3,"dor":3,"obs":""}
Hoje é ${dk()}. Sem pedido de ação, não escreva a linha ACOES.`,{tier:'default',onText:onText?({text})=>onText({text:stripAcoes(text)}):undefined})};
sendChat=async function(){const i=$('#chatin');const t=i.value.trim();if(!t)return;i.value='';S.chat.msgs=S.chat.msgs||[];S.chat.msgs.push({r:'u',t});render();
 const live=$('#chatlive');live.innerHTML='<div class="bubble co" id="cb"><span class="spin"></span></div>';$('#chatend').scrollIntoView();
 try{const a=await aiChat(t,({text})=>{const b=$('#cb');if(b)b.innerHTML=md(text)});const m=String(a).match(/ACOES:\s*(\{[\s\S]*\})\s*$/);let done=[];
  if(m){const j=parseJSON(m[1]);if(j&&Array.isArray(j.acoes))done=chatApply(j.acoes)}
  S.chat.msgs.push({r:'c',t:stripAcoes(a)+(done.length?'\n\n**Feito:** '+done.join('; '):'')});S.chat.msgs=S.chat.msgs.slice(-60);touch('chat/main');render()}
 catch(e){S.chat.msgs.pop();touch('chat/main');const b=$('#cb');if(b)b.innerHTML=aiErr(e)}};
function chatApply(acoes){const k=dk(),done=[];const acts=acoes.map(a=>({...a,data:/^\d{4}-\d{2}-\d{2}$/.test(a.data||'')?a.data:k}));
 applyActions(k,acts.filter(a=>['alimento','cardio','peso','agua','checkin'].includes(a.tipo)),'app');
 acts.forEach(a=>{if(a.tipo==='evento'&&a.nome&&a.data){const id=uid('E');const cat=EVT[a.categoria]?a.categoria:'outro';S.events[id]={id,t:Date.now(),tipo:cat,name:a.nome,date:a.data,end:a.fim&&a.fim>=a.data?a.fim:a.data,desc:a.descricao||EVT[cat].d,obj:a.objetivo||'',plan:null,done:{}};touch('events/'+id);genEvent(id).catch(()=>{});done.push('preparação para '+a.nome+' criada (aparece no Hoje)')}
  else if(a.tipo==='retomada'&&!resetState()){S.cfg.reset={start:dk(),motivo:a.motivo||'',done:{},ai:''};touch('cfg/main');done.push('protocolo de retomada iniciado (aparece no Hoje)')}
  else if(a.tipo==='alimento')done.push((a.titulo||'refeição')+' '+Math.round(+a.kcal||0)+' kcal registrada');
  else if(a.tipo==='peso'&&+a.kg)done.push('peso '+fmtKg(+a.kg)+' kg');
  else if(a.tipo==='agua'&&+a.ml)done.push('água +'+a.ml+' ml');
  else if(a.tipo==='cardio'&&+a.min)done.push((ACT[a.mod]||ACT.z2).n+' '+a.min+' min');
  else if(a.tipo==='checkin')done.push('check-in')});return done}

/* ===== AJUSTES (engrenagem) ===== */
V.ajustes=()=>`${hdr('Ajustes')}<p class="small mut" style="margin-top:-6px"><span id="syncdot" class="sync ${DB.status}"><i></i>${syncLabel()}</span></p>
 <div class="sec"><h3>Seu plano</h3></div>
 <div class="rows">${[['metas','Metas',`${goals().peso_meta!=null?'Peso meta '+fmtKg(goals().peso_meta)+' kg, ':''}${goals().forca_sem} academia e ${goals().crossfit_sem} CrossFit por semana`],['contexto','Sobre você','Rotina, remédios, o que te motiva. O coach usa em tudo'],['fase','Protocolo e fase atual',faseAtual()?faseAtual().D.nome+', semana '+faseAtual().sem:'Dieta e treino do protocolo'],['compras','Lista de compras',''],['semana','Dias de treino',S.cfg.flex?'Livre, sem dia fixo':'Dias fixos'],['corrida','Plano de corrida',''],['metodo','Como o app decide','Prontidão, progressão de carga, zonas e calorias']].map(([v,t,d])=>`<button class="row" onclick="push('${v}')"><div class="grow"><div class="t">${t}</div>${d?`<div class="d">${d}</div>`:''}</div><span class="chev"></span></button>`).join('')}</div>
 <div class="sec"><h3>Conta e dados</h3></div>
 <div class="rows"><button class="row" onclick="push('sync')"><div class="grow"><div class="t">${IS_CLAUDE()?'Sincronizar':'Conta e sincronização'}</div><div class="d">${IS_CLAUDE()?'Trazer treinos do app offline':SB.on?syncLabel():'Ative para salvar na nuvem e usar a IA'}</div></div><span class="chev"></span></button><button class="row" onclick="push('saude')"><div class="grow"><div class="t">Apple Saúde e Watch</div><div class="d">Passos, kcal, FC de repouso e distâncias</div></div><span class="chev"></span></button><button class="row" onclick="push('dados')"><div class="grow"><div class="t">Backup</div><div class="d">Exportar ou restaurar</div></div><span class="chev"></span></button><button class="row" onclick="editName()"><div class="grow"><div class="t">Nome</div><div class="d">${esc(S.cfg.name)}</div></div><span class="chev"></span></button></div>`;
V.mais=V.ajustes;

/* ===== Fases: camada por cima do protocolo base (dieta e treino do coach continuam iguais) ===== */
const FASES={glicose:{nome:'Fase 2: controle da glicose',semanas:12,
 objetivo:'Baixar a hemoglobina glicada até o próximo exame (cerca de 3 meses), seguir rumo aos 98 kg e manter a força.',
 base:'Continua igual: as refeições e opções da dieta do protocolo, treinos A, B e C, cardio Z2 e 5 L de água.',
 habitos:[
  {id:'ordem',n:'Proteína e salada primeiro, em toda refeição',d:'Na hora que der para comer; o carboidrato vem por último'},
  {id:'mov',n:'Me mexi hoje',d:'Força, CrossFit ou 20 min de caminhada, em qualquer horário. Dia corrido: treino express de 20 min'}],
 blocos:[
  ['Dieta',['Sem horário fixo: coma quando der, mas não passe mais de 5 horas sem proteína','Tenha um plano B no carro ou no escritório: whey, iogurte proteico ou barra de proteína','Mesmas refeições e opções do protocolo, sem aumentar o carboidrato do jantar','Psyllium e vegetais em todas as refeições principais, como já está no plano','Bebidas só sem açúcar; álcool raro e pouco','Fora do plano, registre pelo + para o coach ver o impacto']],
  ['Treino',['Meta da semana, sem dia nem hora fixos: 3 treinos de força (A, B, C) e CrossFit quando der','Semana apertada: o mínimo é 2 treinos de força; dia corrido vale o treino express de 20 min (os 2 primeiros exercícios do treino)','Nada de treino longo (mais de 1 hora) em jejum; se faz tempo que comeu, um lanche leve antes','Em treino longo, prova ou evento, leve algo de açúcar rápido']],
  ['Sono',['Meta de 7 horas, mesmo horário de deitar','Noite ruim: registre no check-in, o coach ajusta o treino do dia']],
  ['Acompanhamento',['Peso uma vez por semana, em jejum, no mesmo dia','Nas 2 primeiras semanas do remédio, anote enjoo, diarreia ou gases pelo +; se atrapalhar, fale com o médico','Próximo exame: glicada e glicemia de jejum (pergunte ao médico o que mais pedir)']],
  ['Sinais de atenção',['Tremor, suor frio, tontura ou confusão no treino: pare e coma','Formigamento nos pés ou nas mãos: avise o médico (B12)','Dúvida sobre dose ou outro remédio: sempre com o médico que receitou']]],
 etapas:[[1,2,'Adaptação','O estômago se acostuma com o remédio. Treino normal; se tiver enjoo, intensidade moderada'],[3,12,'Constância','Os hábitos viram rotina. É aqui que a glicada cai']]}};
const MEDS={monjaro:{nome:'Monjaro',tipo:'semanal',regras:['Proteína primeiro em todas as refeições, para perder gordura e não músculo','Coma devagar e pare na saciedade; com enjoo, porções menores das mesmas refeições do plano','5 L de água, com atenção extra nos 2 dias depois da aplicação','Dose e dia de aplicação só com o médico']},
 glifage:{nome:'Glifage',tipo:'refeicao',regras:['Junto da refeição, na dose e no horário da receita','Peça para dosar vitamina B12 nos próximos exames','Dose só com o médico']}};
const medOf=()=>{const m=(S.cfg.fase||{}).med;return m&&m.id?{...m,...(MEDS[m.id]||{nome:m.nome||'Remédio',tipo:m.tipo||'outro',regras:['Siga a receita do médico']})}:null};
function medHabit(k){const m=medOf();if(!m)return null;if(m.tipo==='semanal'){if(m.dia==null)return{id:'med',n:`${m.nome}: qual dia você aplica?`,d:'Toque para definir o dia da semana',set:1};return parseDk(k).getDay()===+m.dia?{id:'med',n:`Aplicar ${m.nome}${m.dose?' '+m.dose:''}`,d:'Dia da aplicação semanal'}:null}
 return{id:'med',n:`${m.nome}${m.dose?' '+m.dose:''} conforme a receita`,d:m.tipo==='refeicao'?'Junto da refeição':'Na dose e no horário da receita'}}
function medSheet(){const m=(S.cfg.fase||{}).med||{};openSheet(`<h2>Remédio da fase</h2><p class="small mut" style="margin:6px 0 14px">O app só lembra e leva em conta na leitura. Dose e dia sempre com o médico.</p>
 <div class="field"><label>Remédio</label><div class="chips" id="mdc">${[['','Nenhum'],['monjaro','Monjaro (semanal)'],['glifage','Glifage'],['outro','Outro']].map(([v,n])=>`<button class="chip ${(m.id||'')===v?'on':''}" onclick="document.querySelectorAll('#mdc .chip').forEach(c=>c.classList.remove('on'));this.classList.add('on');$('#mdsel').value='${v}';$('#mdout').style.display='${v}'==='outro'?'':'none';$('#mddia').style.display='${v}'==='monjaro'?'':'none'">${n}</button>`).join('')}</div><input type="hidden" id="mdsel" value="${m.id||''}"></div>
 <div class="field" id="mdout" style="${m.id==='outro'?'':'display:none'}"><label>Nome</label><input id="mdnome" value="${esc(m.nome||'')}"></div>
 <div class="field" id="mddia" style="${m.id==='monjaro'?'':'display:none'}"><label>Dia da aplicação</label><select id="mdd">${['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'].map((n,i)=>`<option value="${i}" ${+m.dia===i?'selected':''}>${n}</option>`).join('')}</select></div>
 <div class="field"><label>Dose (opcional)</label><input id="mddose" value="${esc(m.dose||'')}" placeholder="Ex.: 5 mg"></div>
 <button class="btn" onclick="saveMed()">Salvar</button>`)}
function saveMed(){const id=$('#mdsel').value;S.cfg.fase=S.cfg.fase||{id:'glicose',inicio:dk(),fim:addDays(dk(),84)};S.cfg.fase.med=id?{id,dose:$('#mddose').value.trim(),dia:id==='monjaro'?+$('#mdd').value:null,nome:id==='outro'?$('#mdnome').value.trim():undefined}:null;touch('cfg/main');closeSheet();render();toast('Remédio atualizado')}
function faseAtual(){const F=S.cfg.fase;if(!F||F.fim&&F.fim<dk())return null;const D=FASES[F.id];if(!D)return null;const sem=Math.floor((parseDk(dk())-parseDk(F.inicio))/864e5/7)+1;const et=D.etapas.find(e=>sem>=e[0]&&sem<=e[1])||D.etapas[D.etapas.length-1];return{F,D,sem:Math.min(sem,D.semanas),et}}
function startFase(id){S.cfg.fase={id,inicio:dk(),fim:addDays(dk(),FASES[id].semanas*7)};touch('cfg/main')}
function ensureFase(){if(S.cfg.fase||S.cfg.faseAuto)return;S.cfg.faseAuto=1;S.cfg.fase={id:'glicose',inicio:'2026-12-02',fim:addDays('2026-12-02',84)};touch('cfg/main')}
function habTog(k,id){const d=day(k);d.hab=d.hab||{};d.hab[id]=!d.hab[id];d.wt=Date.now();touch('days/'+k);render()}
function faseHabitos(k){const f=faseAtual();if(!f)return'';const h=((S.days[k]||{}).hab)||{};const mh=medHabit(k);const HL=mh?[mh,...f.D.habitos]:f.D.habitos;const n=HL.filter(x=>h[x.id]).length;
 return`<div class="panel"><div class="between"><h3>Hábitos da fase</h3><button class="small" style="color:var(--blue)" onclick="push('fase')">Semana ${f.sem} de ${f.D.semanas}</button></div>
 ${HL.map(x=>`<button class="flex" style="gap:12px;padding:9px 0;width:100%;text-align:left;align-items:flex-start" onclick="${x.set?'medSheet()':`habTog('${k}','${x.id}')`}"><span style="width:22px;height:22px;border-radius:7px;border:2px solid ${h[x.id]?'var(--grn)':'var(--line2)'};background:${h[x.id]?'var(--grn)':'none'};flex:none;margin-top:1px"></span><span><span class="small" style="font-weight:650;${h[x.id]?'text-decoration:line-through;color:var(--steel2)':''}">${x.n}</span><br><span class="tiny mut">${x.d}</span></span></button>`).join('')}
 <div class="bar" style="margin-top:8px"><i style="width:${n/HL.length*100}%;background:var(--grn)"></i></div></div>`}
V.fase=()=>{const f=faseAtual();if(!f)return`${hdr('Protocolo')}<p class="small mut">Sem fase ativa. A dieta e o treino do protocolo seguem como base.</p><button class="btn" onclick="startFase('glicose');render()">Começar a fase de controle da glicose</button><div class="rows" style="margin-top:14px"><button class="row" onclick="push('dietaP')"><div class="grow"><div class="t">Dieta do protocolo</div></div><span class="chev"></span></button></div>`;
 const{F,D,sem,et}=f;const H=lastDays(7).map(k=>((S.days[k]||{}).hab)||{});const adesao=Math.round(H.reduce((a,h)=>a+D.habitos.filter(x=>h[x.id]).length,0)/(7*D.habitos.length)*100);
 return`${hdr('Protocolo e fase atual')}
 <div class="panel" style="border-color:var(--grn)"><div class="between"><h3>${D.nome}</h3><span class="tag"><i style="background:var(--grn)"></i>Semana ${sem}/${D.semanas}</span></div>
  <p class="small" style="margin:8px 0 0">${D.objetivo}</p>
  <div class="bar" style="margin:12px 0 6px"><i style="width:${sem/D.semanas*100}%;background:var(--grn)"></i></div>
  <p class="tiny mut" style="margin:0">De ${fmtDY(F.inicio)} a ${fmtDY(F.fim)}. Etapa agora: <b>${et[2]}</b>. ${et[3]}.</p>
  <p class="tiny mut" style="margin:6px 0 0">Hábitos cumpridos nos últimos 7 dias: <b>${adesao}%</b></p></div>
 <div class="panel"><h3>O que não muda</h3><p class="small" style="margin:6px 0 10px">${D.base}</p><button class="btn ghost sm" onclick="push('dietaP')">Ver a dieta do protocolo</button></div>
 <div class="panel"><div class="between"><h3>Remédio</h3><button class="small" style="color:var(--blue)" onclick="medSheet()">${medOf()?'Alterar':'Definir'}</button></div>${(()=>{const m=medOf();return m?`<p class="small" style="margin:6px 0 8px"><b>${esc(m.nome)}</b>${m.dose?' '+esc(m.dose):''}${m.tipo==='semanal'?(m.dia!=null?', aplicação toda '+['domingo','segunda','terça','quarta','quinta','sexta','sábado'][m.dia]:', defina o dia da aplicação'):''}</p>${m.regras.map(x=>`<div class="flex small" style="gap:10px;align-items:flex-start;margin-bottom:6px"><span class="sw" style="background:var(--steel2);margin-top:6px"></span><span>${x}</span></div>`).join('')}`:'<p class="small mut" style="margin:6px 0 0">Nenhum remédio definido para esta fase.</p>'})()}</div>
 <div class="sec"><h3>Hábitos de todo dia</h3></div><div class="panel small">${D.habitos.map(x=>`<p style="margin:0 0 8px"><b>${x.n}.</b> <span class="mut">${x.d}.</span></p>`).join('')}<p class="tiny mut" style="margin:0">Eles aparecem para marcar no Plano de hoje.</p></div>
 ${D.blocos.map(([t,L])=>`<div class="sec"><h3>${t}</h3></div><div class="panel small">${L.map(x=>`<div class="flex" style="gap:10px;align-items:flex-start;margin-bottom:8px"><span class="sw" style="background:${t==='Sinais de atenção'?'var(--red)':'var(--steel2)'};margin-top:6px"></span><span>${x}</span></div>`).join('')}</div>`).join('')}
 <div class="sec"><h3>Etapas</h3></div><div class="rows">${D.etapas.map(e=>`<div class="row"><span class="sw" style="background:${e===et?'var(--grn)':'var(--steel2)'}"></span><div class="grow"><div class="t">Semanas ${e[0]} a ${e[1]}: ${e[2]}</div><div class="d">${e[3]}</div></div></div>`).join('')}</div>
 <p class="tiny mut" style="margin-top:14px">Este plano organiza hábitos e não substitui a orientação do médico. Dose e horário do remédio seguem a receita.</p>
 <button class="txtbtn" style="margin-top:10px;color:var(--red)" onclick="ask('Encerrar a fase? A dieta e o treino do protocolo continuam.',()=>{S.cfg.fase.fim=addDays(dk(),-1);touch('cfg/main');pop()},'Encerrar')">Encerrar fase</button>`};

/* ===== Bloco Dezembro: cargas iniciais revistas (as anteriores ficaram leves para 6 a 10 reps) ===== */
const BLOCO_DEZ={inicio:'2026-12-14',cargas:{agach:[70,'Agachamento: 60 kg × 15 ficou leve para 6 a 10 reps'],sup_incl_maq:[45,'Supino inclinado: 40 kg × 12 ficou leve'],remada_tri:[45,'Remada: 39,5 kg × 18 ficou leve demais'],triceps_corda:[25,'Tríceps corda: 21 kg × 15 ficou leve'],puxada:[54,'Puxada: fechar as 3 séries principais com 54 kg'],legpress:[110,'Leg press: 100 kg × 12 ficou fácil'],desenv_maq:[34,'Desenvolvimento: 31,5 kg × 15 ficou leve'],extensora:[55,'Extensora: começar as séries principais em 55 kg'],mesa_flex:[40,'Mesa flexora: manter 40 kg até fechar 10 reps']}};
const suggestionBase=suggestion;
suggestion=function(id){const b=null;if(b){const after=Object.values(S.logs).some(l=>l.date>=BLOCO_DEZ.inicio&&l.sets.some(s=>s.id===id&&s.set>=2));if(!after)return{kg:b[0],t:`Bloco dezembro: começar com ${fmtKg(b[0])} kg`,why:b[1]+'. Termine cada série a 1 ou 2 reps da falha.',c:'var(--grn)'}}return suggestionBase(id)};
