/* ===== Treino indoor: HIIT e circuito para fazer em casa ou viajando, com cronômetro guiado ===== */
const INDOOR={
 h1:{n:'HIIT 1 · Cardio corpo inteiro',curto:'HIIT 1',tipo:'tempo',work:40,rest:20,rounds:2,roundRest:60,min:30,
  obj:'Condicionamento e glicose. Esforço 8 de 10: no fim dos 40 s você não consegue conversar. No máximo 2 HIITs por semana e nunca na véspera do treino de perna pesado.',
  aq:'5 min: marcha no lugar, círculos com os braços, 10 agachamentos lentos e 10 rotações de quadril.',
  calma:'5 min: caminhada leve e alongamento de coxa, posterior, glúteo e peito.',
  ex:[
   {n:'Polichinelo',d:'Salte abrindo as pernas e levando os braços acima da cabeça; salte de volta fechando.',sem:'Passo para o lado abrindo os braços, alternando os lados.'},
   {n:'Corrida estacionária com joelho alto',d:'Corra no lugar trazendo os joelhos até a altura do quadril, braços acompanhando.',sem:'Marcha rápida subindo bem os joelhos.'},
   {n:'Agachamento com salto',d:'Pés na largura dos ombros, desça com o quadril para trás e salte; aterrisse com os joelhos levemente dobrados.',sem:'Agachamento rápido terminando na ponta dos pés.'},
   {n:'Escalador',d:'Em prancha, mãos embaixo dos ombros, leve um joelho ao peito de cada vez, rápido, sem subir o quadril.',sem:'O mesmo movimento, devagar.'},
   {n:'Patinador',d:'Salte de lado de uma perna para a outra, cruzando a perna de trás, como um patinador.',sem:'Passo lateral com a perna de trás cruzando atrás da da frente, num afundo cruzado.'},
   {n:'Burpee',d:'Agache, mãos no chão, jogue os pés para trás até a prancha, volte e salte para cima.',sem:'Um pé de cada vez para trás e de volta, sem salto.'},
   {n:'Socos alternados em agachamento',d:'Em meia-agachada com base firme, socos rápidos à frente alternando os braços.'},
   {n:'Prancha com toque no ombro',d:'Em prancha alta, toque o ombro oposto com uma mão de cada vez, sem balançar o quadril.'},
   {n:'Afundo alternado com salto',d:'Em afundo, salte e troque a perna da frente no ar.',sem:'Afundo para trás alternado, sem salto.'},
   {n:'Abdominal bicicleta',d:'Deitado, mãos atrás da cabeça, leve o cotovelo ao joelho oposto enquanto estica a outra perna, alternando.'}]},
 h2:{n:'HIIT 2 · Força e cardio com halteres',curto:'HIIT 2',tipo:'tempo',work:40,rest:20,rounds:3,roundRest:60,min:30,
  obj:'O HIIT que mais segura músculo e ajuda na flacidez, porque tem carga. Halteres de 3 kg (ou garrafas de água). Controle a descida.',
  aq:'5 min: marcha no lugar, círculos com os braços, 10 agachamentos lentos e 10 flexões apoiando os joelhos.',
  calma:'5 min: caminhada leve e alongamento de peito, costas, coxa e glúteo.',
  ex:[
   {n:'Agachamento com desenvolvimento',d:'Halteres nos ombros, agache; ao subir, empurre os halteres acima da cabeça num movimento só.'},
   {n:'Remada curvada com halteres',d:'Joelhos levemente dobrados, tronco inclinado à frente e costas retas. Puxe os halteres até o umbigo, apertando as escápulas.'},
   {n:'Flexão de braço',d:'Mãos um pouco mais abertas que os ombros, corpo reto, peito perto do chão.',sem:'Joelhos apoiados no chão.'},
   {n:'Afundo para trás com halteres',d:'Um passo para trás, desça até o joelho de trás quase tocar o chão, tronco reto; alterne as pernas.'},
   {n:'Swing com halter',d:'Halter com as duas mãos entre as pernas. Empurre o quadril para trás e projete-o à frente, levando o halter até o peito. A força vem do glúteo, não do braço.'},
   {n:'Burpee sem salto',d:'Agache, mãos no chão, um pé de cada vez para trás até a prancha, volte um de cada vez e fique em pé.'},
   {n:'Prancha com remada alternada',d:'Em prancha alta com as mãos nos halteres, puxe um halter até a costela de cada vez, sem girar o quadril.',sem:'Pés mais afastados para mais equilíbrio.'},
   {n:'Elevação pélvica com halter',d:'Deitado de costas, pés no chão, halter sobre o quadril. Suba apertando o glúteo e desça devagar.'}]},
 cc:{n:'Circuito de força em casa',curto:'Circuito',tipo:'reps',rounds:4,roundRest:60,min:40,
  obj:'Para manter músculo sem academia. Desça sempre em 3 segundos e pare a 1 ou 2 repetições da falha: com peso leve, é isso que segura o músculo. Faça antes da corrida, nunca depois do HIIT.',
  aq:'5 min: marcha no lugar, círculos com os braços, 10 agachamentos e 10 flexões apoiando os joelhos.',
  calma:'Se for correr depois: 20 a 30 min em ritmo de conversa. Doeu o joelho, vira caminhada rápida.',
  ex:[
   {n:'Flexão de braço',reps:'8 a 15',d:'Mãos um pouco mais abertas que os ombros, corpo reto da cabeça ao pé, peito quase no chão.',sem:'Fácil demais: pés numa cadeira. Difícil: joelhos apoiados.'},
   {n:'Agachamento búlgaro',reps:'10 a 12 por perna',d:'Pé de trás apoiado no sofá, pé da frente a um passo largo, halteres de 3 kg. Desça até a coxa da frente ficar paralela ao chão.'},
   {n:'Remada unilateral com mochila',reps:'12 a 15 por braço',d:'Uma mão e um joelho apoiados na cadeira, mochila cheia na outra mão. Puxe até o quadril com o cotovelo junto ao corpo.'},
   {n:'Elevação pélvica com uma perna',reps:'12 por lado',d:'Deitado, um pé no chão perto do glúteo e a outra perna esticada. Suba apertando o glúteo e segure 1 s lá em cima.'},
   {n:'Desenvolvimento com halteres',reps:'15 a 20',d:'Em pé, halteres na altura dos ombros, empurre para cima sem arquear a lombar.'},
   {n:'Mergulho na cadeira',reps:'10 a 15',d:'Mãos na beira da cadeira, quadril para fora, pernas dobradas. Desça dobrando os cotovelos até uns 90° e suba.'},
   {n:'Rosca direta lenta',reps:'15 a 20',d:'Em pé, cotovelos colados ao corpo, suba os halteres em 2 s e desça em 3 s.'},
   {n:'Prancha',reps:'40 segundos',d:'Antebraços no chão, corpo reto, abdômen e glúteo contraídos, sem deixar o quadril cair.'}]}};

/* animação de execução e vídeo de cada exercício (mesmo padrão dos treinos da academia) */
const INDOOR_MV={h1:['polichinelo','joelho_alto','agach_livre','escalador',null,'burpee',null,'prancha_alta','afundo','bicicleta'],h2:['agach_dev','remada_curv','flexao','afundo','swing','burpee','prancha_alta','ponte'],cc:['flexao','bulgaro','remada_curv','ponte','desenv_pe',null,'rosca_pe','prancha']};
Object.entries(INDOOR_MV).forEach(([k,L])=>L.forEach((m,i)=>{if(INDOOR[k].ex[i])INDOOR[k].ex[i].mv=m}));
const ytLink=(n,small)=>`<a class="tag" style="text-decoration:none;padding:${small?'5px 9px':'7px 11px'};display:inline-flex;gap:6px;align-items:center" href="https://www.youtube.com/results?search_query=${encodeURIComponent(n+' exercício execução correta')}" target="_blank" rel="noopener">${I.play} Ver execução</a>`;

/* bloco na aba Treino */
function indoorBlock(){return`<div class="sec"><h3>Treino indoor</h3><span class="small mut">em casa ou viajando</span></div>
 <div class="rows">${Object.entries(INDOOR).map(([k,t])=>{const last=Object.values(S.cardio).filter(c=>c.indoor===k).sort(by('date')).pop();return`<button class="row" onclick="push('indoor','${k}')"><span class="sw" style="background:${t.tipo==='tempo'?'var(--yel)':'var(--grn)'}"></span><div class="grow"><div class="t">${t.n}</div><div class="d">${t.tipo==='tempo'?`${t.ex.length} exercícios · ${t.work}s/${t.rest}s · ${t.rounds} voltas · ~${t.min} min`:`${t.ex.length} exercícios · ${t.rounds} voltas · ~${t.min} min`}${last?' · último '+fmtD(last.date):''}</div></div><span class="chev"></span></button>`}).join('')}</div>`}
const _treinarBase=V.treinar;
V.treinar=()=>{const h=_treinarBase();const i=h.indexOf('<div class="sec"><h3>Análise</h3>');return i<0?h+indoorBlock():h.slice(0,i)+indoorBlock()+h.slice(i)};

/* músculos de cada exercício (primários, secundários) para o mapa do corpo */
const INDOOR_MU={
 h1:[[['ombro','panturrilha'],['quad','gluteo']],[['quad','abdomen'],['panturrilha']],[['quad','gluteo'],['panturrilha','posterior']],[['abdomen','ombro'],['quad','peito']],[['gluteo','quad'],['panturrilha']],[['peito','quad'],['ombro','abdomen','triceps']],[['ombro','quad'],['abdomen']],[['abdomen','ombro'],['obliquo','triceps']],[['quad','gluteo'],['posterior','panturrilha']],[['abdomen','obliquo'],[]]],
 h2:[[['quad','ombro'],['gluteo','triceps']],[['dorsal','ombro_post'],['biceps','lombar']],[['peito','triceps'],['ombro','abdomen']],[['quad','gluteo'],['posterior']],[['gluteo','posterior'],['lombar','ombro']],[['peito','quad'],['ombro','abdomen']],[['abdomen','dorsal'],['ombro','obliquo']],[['gluteo'],['posterior','lombar']]],
 cc:[[['peito','triceps'],['ombro','abdomen']],[['quad','gluteo'],['posterior']],[['dorsal'],['biceps','ombro_post']],[['gluteo'],['posterior']],[['ombro'],['triceps','trapezio']],[['triceps'],['peito','ombro']],[['biceps'],['antebraco']],[['abdomen'],['obliquo','ombro']]]};
Object.entries(INDOOR_MU).forEach(([k,L])=>L.forEach((m,i)=>{if(INDOOR[k].ex[i])INDOOR[k].ex[i].mu=m}));
INDOOR.cc.exRest=15;
INDOOR.cc.ex.forEach(e=>{const m=String(e.reps||'').match(/(\d+)\s*segundos/);if(m)e.sec=+m[1]});
function musMini(mu){if(!mu)return'';const[m,sc]=mu;const f=id=>{const b=baseOf(id);return m.includes(b)?'var(--red)':sc.includes(b)?'#4d6f9e':null};
 return`<div class="mus"><div class="bodymap">${bodySVG('front',f)}${bodySVG('back',f)}</div><ul>${m.map(x=>`<li><span class="sw" style="background:var(--red);width:8px;height:8px;margin-right:8px"></span>${REG_N[x]}</li>`).join('')}${sc.map(x=>`<li class="mut"><span class="sw" style="background:#4d6f9e;width:8px;height:8px;margin-right:8px"></span>${REG_N[x]}</li>`).join('')}</ul></div>`}
const indTimed=(t,e)=>t.tipo==='tempo'||!!e.sec;
const indPeso=e=>/halter|mochila/i.test(e.n);
const indSec=(t,e)=>e.sec||IND.fmt.work;

/* formato inteligente: prontidão do dia, último treino igual e HIIT recente */
function indSuggest(k){const t=INDOOR[k],T=t.tipo==='tempo';const base={work:t.work||0,rest:t.rest||0,rounds:t.rounds};const r=readiness(dk());
 const mine=Object.values(S.cardio).filter(c=>c.indoor===k).sort(by('t'));const last=mine[mine.length-1];
 const hiit=Object.values(S.cardio).filter(c=>(c.indoor==='h1'||c.indoor==='h2'||c.mod==='crossfit')&&daysBetween(c.date,dk())<=1&&c.date<=dk());
 if(r&&r.score<55)return{...base,...(T?{work:30,rest:30}:{}),rounds:Math.max(1,t.rounds-1),why:`Prontidão ${r.score} hoje: uma volta a menos${T?' e 30 s de esforço para 30 de pausa':''}. Treino leve ainda conta.`};
 if(T&&hiit.length)return{...base,work:30,rest:30,why:`Você fez ${hiit[0].mod==='crossfit'?'CrossFit':'HIIT'} ${hiit[0].date===dk()?'hoje':'ontem'}: 30/30 para não acumular cansaço. Se puder, prefira o circuito de força.`};
 if(last&&last.pse&&last.pse<=6)return T?{...base,work:45,rest:15,why:`Última vez foi esforço ${last.pse} de 10: hora de subir para 45 s de esforço e 15 de pausa.`}:{...base,rounds:t.rounds+1,why:`Última vez foi esforço ${last.pse} de 10: hoje faça uma volta a mais.`};
 if(last&&last.pse>=9)return{...base,why:`Última vez foi esforço ${last.pse} de 10: repita o formato e tente fazer mais repetições.`};
 return{...base,why:r?`Prontidão ${r.score} hoje: formato padrão.`:'Formato padrão. Com o check-in do dia, o app ajusta pela sua prontidão.'}}
let IFMT={};
function indFmt(k){return IFMT[k]||(IFMT[k]=indSuggest(k))}
function indPrev(k,i){const L=Object.values(S.cardio).filter(c=>c.indoor===k&&c.sets&&c.sets.some(x=>x.i===i)).sort(by('t'));const l=L[L.length-1];return l?l.sets.filter(x=>x.i===i):null}

/* tela de apresentação */
let IND=lget('hf_ind'),INDT=null,IWL=null;const indSaveSt=()=>lset('hf_ind',IND);
V.indoor=k=>{const t=INDOOR[k];if(!t)return hdr('Treino indoor');if(IND&&IND.k===k)return indSession();
 const F=indFmt(k),T=t.tipo==='tempo';
 return`${hdr(t.n)}<p class="small" style="margin:-4px 0 12px">${t.obj}</p>
 <div class="panel"><h3>Formato de hoje</h3><div class="hint" style="margin-top:10px"><span class="sw" style="background:var(--blue)"></span><div class="small">${esc(F.why)}</div></div>
  ${T?`<div class="small mut" style="margin-top:14px">Esforço / pausa (segundos)</div><div class="chips" style="margin-top:8px">${[[20,10],[30,30],[40,20],[45,15]].map(([w,r])=>`<button class="chip ${F.work===w&&F.rest===r?'on':''}" onclick="IFMT['${k}'].work=${w};IFMT['${k}'].rest=${r};render()">${w}/${r}${w===20?' Tabata':''}</button>`).join('')}</div>`:''}
  <div class="between" style="margin-top:14px"><span class="small mut">Voltas</span><div class="ctl flex" style="gap:8px;align-items:center"><button class="chip" onclick="IFMT['${k}'].rounds=Math.max(1,IFMT['${k}'].rounds-1);render()">−</button><b class="n" style="min-width:22px;text-align:center">${F.rounds}</b><button class="chip" onclick="IFMT['${k}'].rounds=Math.min(6,IFMT['${k}'].rounds+1);render()">+</button></div></div>
  <div class="strip" style="margin-top:14px;border:0;background:var(--s2);border-radius:12px"><div><b>${t.ex.length}</b><span>exercícios</span></div><div><b>${F.rounds}</b><span>voltas</span></div><div><b>~${indEst(k,F)}</b><span>min</span></div></div>
  <button class="btn" style="margin-top:14px" onclick="indOpen('${k}')">${I.play} Abrir treino</button>
  <button class="txtbtn" style="margin-top:10px" onclick="indDone('${k}',null)">Já fiz, só registrar</button></div>
 <div class="sec"><h3>Aquecimento</h3></div><div class="panel small">${t.aq}</div>
 <div class="sec"><h3>Exercícios</h3></div>
 <div class="rows">${t.ex.map((e,i)=>`<div class="row" style="align-items:flex-start;gap:12px">${e.mv&&MOVES[e.mv]?`<svg class="mv" data-mv="${e.mv}" viewBox="0 0 200 150" style="width:84px;flex:none;background:#1e2125;border-radius:10px">${moveFrame(e.mv,0)}</svg>`:`<span class="n" style="width:84px;flex:none;text-align:center;font-weight:800;font-size:22px;color:var(--steel2);padding-top:14px">${i+1}</span>`}<div class="grow"><div class="t">${i+1}. ${e.n}${e.reps?` <span class="mut small">· ${e.reps}</span>`:''}</div><div class="d" style="white-space:normal">${e.d}</div>${e.sem?`<div class="d" style="white-space:normal;color:var(--yel)">${T?'Sem impacto (joelho):':'Ajuste:'} ${e.sem}</div>`:''}<div style="margin-top:8px">${ytLink(e.n,1)}</div></div></div>`).join('')}</div>
 <div class="sec"><h3>Final</h3></div><div class="panel small">${t.calma}</div>`};
function indEst(k,F){const t=INDOOR[k],n=t.ex.length;const per=t.tipo==='tempo'?(F.work+F.rest)*n:n*(45+(t.exRest||15));return Math.round((per*F.rounds+(F.rounds-1)*t.roundRest)/60)+10}
function indOpen(k){if(IND&&IND.k!==k&&IND.start&&Object.keys(IND.done).length){ask(`Você tem o ${INDOOR[IND.k].curto} em andamento. Descartar e abrir este?`,()=>{IND=null;indOpen(k)},'Descartar');return}
 IND={k,date:dk(),start:null,done:{},cur:0,ph:'idle',end:0,fmt:{...indFmt(k)},auto:INDOOR[k].tipo==='tempo'};indSaveSt();render();scrollTo(0,0)}

/* sessão: mesma tela do treino da academia */
function indNextIdx(){const t=INDOOR[IND.k],N=t.ex.length,R=IND.fmt.rounds;const c=j=>(IND.done[j]||[]).length;const mn=Math.min(...t.ex.map((_,j)=>c(j)));if(mn>=R)return null;
 for(let s=1;s<=N;s++){const j=(IND.cur+s)%N;if(c(j)===mn)return j}return null}
function indSession(){const k=IND.k,t=INDOOR[k],N=t.ex.length,R=IND.fmt.rounds,i=IND.cur,e=t.ex[i],done=IND.done[i]||[],r=done.length,fin=r>=R,tm=indTimed(t,e);
 const all=t.ex.every((_,j)=>(IND.done[j]||[]).length>=R);const prev=indPrev(k,i);const pr=prev&&prev.filter(x=>x.reps).map(x=>x.reps);
 const best=pr&&pr.length?Math.max(...pr):null;const resting=IND.ph==='rest',working=IND.ph==='work';
 after.push(()=>{indEnsure();const n=$('.exnav .on');n&&n.scrollIntoView({inline:'center',block:'nearest'})});
 const lastSet=IND.last&&(IND.done[IND.last.i]||[])[IND.last.j];
 return`${hdr(t.curto||t.n,`<span class="clock ${IND.start?'run':''}" id="iclock">${IND.start?mmss((Date.now()-IND.start)/1000):'0:00'}</span>`)}
 <div class="flex" style="margin:-8px 0 12px;gap:8px"><span class="small mut">Data do treino</span><input type="date" value="${IND.date}" max="${dk()}" style="width:auto;padding:7px 10px;font-size:14px" onchange="IND.date=this.value||dk();indSaveSt()"></div>
 <div class="exnav">${t.ex.map((x,j)=>{const d=(IND.done[j]||[]).length;return`<button class="${j===i?'on':''} ${d>=R&&j!==i?'ok':''}" onclick="indJump(${j})">${j+1}</button>`}).join('')}</div>
 ${resting?`<div class="panel" style="border-color:var(--yel);text-align:center"><div class="small" style="font-weight:700;color:var(--yel)">${IND.restLab||'Descanso'} · prepare: ${esc(e.n)}</div>
  <div id="indclk" class="n" style="font-size:56px;font-weight:850;line-height:1;margin:8px 0">${mmss(Math.ceil((IND.end-Date.now())/1000))}</div><div class="bar"><i id="indbar" style="width:0%;background:var(--yel)"></i></div>
  <div class="flex" style="gap:8px;justify-content:center;margin-top:12px"><button class="chip" onclick="IND.end-=10000;indSaveSt()">−10</button><button class="chip" onclick="IND.end+=10000;indSaveSt()">+10</button><button class="chip" onclick="IND.end=Date.now()">Pular</button></div>
  ${lastSet&&t.tipo==='tempo'?`<div class="small mut" style="margin-top:12px">Quantas repetições em ${esc(t.ex[IND.last.i].n)}? (opcional)</div><div class="flex" style="gap:10px;justify-content:center;align-items:center;margin-top:6px"><button class="chip" onclick="indLastReps(-1)">−</button><b id="lastreps" class="n" style="font-size:22px;min-width:40px">${lastSet.reps||'–'}</b><button class="chip" onclick="indLastReps(1)">+</button></div>`:''}</div>`:''}
 <div class="panel">
  ${e.mv&&MOVES[e.mv]?moveSVG(e.mv,'hero'):`<div class="mv hero" style="display:grid;place-items:center;color:var(--steel2);font-size:48px;font-weight:900">${i+1}</div>`}
  <div class="exhero" style="margin-top:12px"><div><div class="small mut">Exercício ${i+1} de ${N} · volta ${Math.min(r+1,R)} de ${R}</div><h2 style="margin-top:4px">${e.n}</h2></div>${musMini(e.mu)}</div>
  <div class="flex" style="gap:8px;margin-top:12px;flex-wrap:wrap">${ytLink(e.n)}${e.sem?`<button class="tag" style="padding:7px 11px" onclick="IND.semi=!IND.semi;indSaveSt();render()">${IND.semi?'Versão normal':t.tipo==='tempo'?'Versão sem impacto':'Versão mais fácil'}</button>`:''}</div>
  <p class="small" style="margin:12px 0 0">${IND.semi&&e.sem?'<b style="color:var(--yel)">Sem impacto:</b> '+e.sem:e.d}</p>
  ${pr&&pr.length?`<div class="hint"><span class="sw" style="background:var(--grn)"></span><div><b>Última vez: ${pr.join(', ')} reps</b><div class="mut small">Meta de hoje: ${best+1} ou mais em pelo menos uma volta.</div></div></div>`:tm?'':`<div class="hint"><span class="sw" style="background:var(--blue)"></span><div><b>Meta: ${e.reps||'12 a 15'} reps</b><div class="mut small">Primeira vez: pare 2 repetições antes da falha.</div></div></div>`}
  <table class="settbl">${[...Array(R)].map((_,j)=>{const d=done[j];return`<tr class="${j===r?'cur':''} ${d?'done':''}"><td><span class="pl" style="background:${tm?'var(--yel)':'var(--grn)'}"></span>Volta ${j+1}</td><td>${d?`<b style="color:var(--chalk)">${d.reps?(d.kg?fmtKg(d.kg)+' kg × ':'')+d.reps+' reps':d.sec?d.sec+' s ✓':'✓'}</b>`:tm?indSec(t,e)+' s':(e.reps||'12 a 15')+' reps'}</td><td>${j<R-1||i<N-1?(i===N-1?t.roundRest+'s':(t.tipo==='tempo'?IND.fmt.rest:t.exRest||15)+'s'):''}</td></tr>`}).join('')}</table>
  ${fin?`<div class="hint"><span class="sw" style="background:var(--grn)"></span><div><b>Exercício concluído</b><div class="mut small">${done.map(d=>d.reps?d.reps+' reps':d.sec+' s').join(', ')}</div></div></div><button class="txtbtn" onclick="indUndo(${i})">Desfazer última volta</button>`:
  tm?`<div style="text-align:center;margin-top:16px"><div class="small" style="font-weight:700;color:${working?'var(--grn)':'var(--steel)'}">${working?(IND.pl!=null?'Pausado':'Vai! Mantenha o ritmo'):'Pronto quando você estiver'}</div>
   <div id="${working?'indclk':'idle'}" class="n" style="font-size:72px;font-weight:850;line-height:1;margin:8px 0">${working?mmss(Math.ceil((IND.pl!=null?IND.pl:IND.end-Date.now())/1000)):mmss(indSec(t,e))}</div>
   ${working?`<div class="bar"><i id="indbar" style="width:0%;background:var(--grn)"></i></div><div class="g2" style="margin-top:12px"><button class="btn ghost" onclick="indPause()">${IND.pl!=null?'Continuar':'Pausar'}</button><button class="btn ghost" onclick="indComplete()">Terminar volta</button></div>`:
   `<button class="btn ${resting?'ghost':'blue'}" onclick="indGo()">${I.play} ${resting?'Começar já':'Iniciar '+indSec(t,e)+' s'}</button>`}</div>
   ${t.tipo==='tempo'?`<label class="flex small mut" style="gap:8px;margin-top:14px;align-items:center"><input type="checkbox" ${IND.auto?'checked':''} onchange="IND.auto=this.checked;indSaveSt()" style="width:auto"> Encadear sozinho: depois da pausa, o próximo começa automaticamente</label>`:''}`:
  `<div class="between" style="margin-top:16px"><h3><span class="pl" style="background:var(--grn)"></span>Volta ${r+1} de ${R}</h3><span class="small mut">depois, descanso ${i===N-1?t.roundRest:t.exRest||15}s</span></div>
   <div class="entry">${indPeso(e)?`<div class="num"><label>Carga (kg)</label><div class="ctl"><button onclick="stepIn('ikg',-1)">−</button><input id="ikg" inputmode="decimal" value="${fmtKg((done[r-1]||{}).kg||(prev&&prev[0]&&prev[0].kg)||3)}"><button onclick="stepIn('ikg',1)">+</button></div></div>`:''}<div class="num"><label>Repetições</label><div class="ctl"><button onclick="stepIn('irp',-1)">−</button><input id="irp" inputmode="numeric" value="${(done[r-1]||{}).reps||(prev&&prev[r]&&prev[r].reps)||parseInt(e.reps)||12}"><button onclick="stepIn('irp',1)">+</button></div></div></div>
   <button class="btn ${IND.start?'':'ghost'}" style="margin-top:14px" onclick="indComplete()">Confirmar volta ${r+1} de ${R}</button>`}
  ${r&&!fin?`<button class="txtbtn" style="margin-top:6px" onclick="indUndo(${i})">Desfazer última volta</button>`:''}
 </div>
 ${all?`<div class="panel" style="border-color:var(--grn);text-align:center"><b>Todas as voltas feitas!</b><p class="small mut" style="margin:6px 0 10px">${t.calma}</p><button class="btn" onclick="indFinish()">Finalizar e registrar</button></div>`:''}
 <div class="g2" style="margin-top:4px"><button class="btn ghost" onclick="indJump(${i-1})" ${i?'':'disabled'}>Anterior</button><button class="btn ghost" onclick="indJump(${i+1})" ${i<N-1?'':'disabled'}>Próximo</button></div>
 ${IND.start?`<div class="g2" style="margin-top:10px"><button class="btn ghost" onclick="ask('Descartar este treino? Nada será salvo.',()=>{indStop();IND=null;indSaveSt();render()},'Descartar')">Descartar</button><button class="btn" onclick="indFinish()">Finalizar treino</button></div>`:`<div style="height:70px"></div><div class="startbar"><button class="btn blue" onclick="indBegin();render()">${I.play} Iniciar treino</button></div>`}`}

async function indBegin(){if(!IND.start){IND.start=Date.now();indSaveSt();toast('Treino iniciado');indBeep(1046)}try{if(!IWL||IWL.released)IWL=await navigator.wakeLock.request('screen')}catch(e){}}
function indJump(j){const N=INDOOR[IND.k].ex.length;if(j<0||j>=N)return;IND.cur=j;if(IND.ph==='work'){IND.ph='idle';IND.pl=null}indSaveSt();render();scrollTo(0,0)}
function indGo(){indBegin();const t=INDOOR[IND.k],e=t.ex[IND.cur];IND.ph='work';IND.pl=null;IND.end=Date.now()+indSec(t,e)*1000;IND.beepAt=null;indSaveSt();indBeep(1046);render();scrollTo(0,0)}
function indPause(){if(IND.ph!=='work')return;if(IND.pl!=null){IND.end=Date.now()+IND.pl;IND.pl=null}else IND.pl=Math.max(0,IND.end-Date.now());indSaveSt();render()}
function indComplete(){if(!IND.start){toast('Toque em Iniciar treino para começar a contar o tempo');return}
 const t=INDOOR[IND.k],N=t.ex.length,i=IND.cur,e=t.ex[i],tm=indTimed(t,e);const D=IND.done[i]=IND.done[i]||[];
 const set={r:D.length,t:Date.now()};
 if(tm){const full=indSec(t,e);const left=IND.ph==='work'?Math.max(0,(IND.pl!=null?IND.pl:IND.end-Date.now())/1000):0;set.sec=Math.round(full-left);const pv=indPrev(IND.k,i);set.reps=pv&&pv[D.length]&&pv[D.length].reps||null}
 else{set.reps=Math.round(num(($('#irp')||{}).value));if(!set.reps){toast('Informe as repetições');return}if(indPeso(e))set.kg=num(($('#ikg')||{}).value)}
 D.push(set);IND.last={i,j:D.length-1};
 const nx=indNextIdx();if(nx==null){IND.ph='idle';indSaveSt();indBeep(1318,300);render();scrollTo(0,0);return}
 const wrap=nx<=i;const secs=wrap?t.roundRest:(t.tipo==='tempo'?IND.fmt.rest:t.exRest||15);
 IND.cur=nx;IND.ph='rest';IND.restLab=wrap?'Fim da volta · descanso':'Pausa';IND.end=Date.now()+secs*1000;IND.restTot=secs;IND.beepAt=null;indSaveSt();indBeep(520);render();scrollTo(0,0)}
function indLastReps(d){const L=IND.last;const s=L&&(IND.done[L.i]||[])[L.j];if(!s)return;s.reps=Math.max(0,(s.reps||(d>0?0:1))+d)||null;indSaveSt();const b=$('#lastreps');if(b)b.textContent=s.reps||'–'}
function indUndo(i){const D=IND.done[i];if(D&&D.length){D.pop();IND.cur=i;IND.ph='idle';indSaveSt();render()}}
function indEnsure(){if(!INDT)INDT=setInterval(indTick,250)}
function indStop(){clearInterval(INDT);INDT=null;try{IWL&&IWL.release();IWL=null}catch(e){}}
function indTick(){if(!IND){indStop();return}const c=$('#iclock');if(c&&IND.start)c.textContent=mmss((Date.now()-IND.start)/1000);
 if((IND.ph!=='work'&&IND.ph!=='rest')||IND.pl!=null)return;const t=INDOOR[IND.k],e=t.ex[IND.cur];const left=(IND.end-Date.now())/1000;
 const tot=IND.ph==='work'?indSec(t,e):(IND.restTot||10);const s=Math.ceil(left);
 if(s<=3&&s>0&&IND.beepAt!==s){IND.beepAt=s;indBeep(660,90)}
 const k=$('#indclk');if(k)k.textContent=mmss(Math.max(0,s));const b=$('#indbar');if(b)b.style.width=Math.min(100,Math.max(0,100-left/tot*100))+'%';
 if(left<=0){if(IND.ph==='work')indComplete();else{IND.ph='idle';indSaveSt();if(IND.auto&&indTimed(t,e)&&STACK.length&&STACK[STACK.length-1][0]==='indoor')indGo();else{indBeep(1046);render()}}}}
function indBeep(f=880,ms=180){try{const a=window._ac||(window._ac=new (window.AudioContext||window.webkitAudioContext)());const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.value=.15;o.connect(g);g.connect(a.destination);o.start();setTimeout(()=>o.stop(),ms)}catch(e){}try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}}
function indFinish(){const sets=[];Object.entries(IND.done).forEach(([i,L])=>L.forEach(x=>sets.push({i:+i,...x})));if(!sets.length){toast('Nenhuma volta registrada');return}
 const k=IND.k,min=IND.start?Math.max(1,Math.round((Date.now()-IND.start)/60000)):INDOOR[k].min;IND.ph='idle';indSaveSt();indStop();indBeep(1318,300);indDone(k,min,sets)}

/* registrar (com ou sem sessão) e resumo comparando com a última vez */
let INDSETS=null;
function indDone(k,min,sets){const t=INDOOR[k];INDSETS=sets||null;const date=IND&&IND.k===k?IND.date:dk();
 let cmp='';if(sets){const tr=sets.reduce((a,x)=>a+(x.reps||0),0);const prev=Object.values(S.cardio).filter(c=>c.indoor===k&&c.sets).sort(by('t')).pop();const pr=prev?prev.sets.reduce((a,x)=>a+(x.reps||0),0):null;
  const rounds=Math.min(...t.ex.map((_,j)=>sets.filter(x=>x.i===j).length));
  cmp=`<div class="strip" style="margin:14px 0;grid-template-columns:repeat(3,1fr)"><div><b>${min}</b><span>minutos</span></div><div><b>${rounds}</b><span>voltas completas</span></div><div><b>${tr||'–'}</b><span>repetições</span></div></div>${pr&&tr?`<p class="small" style="margin:0 0 10px;color:${tr>=pr?'var(--grn)':'var(--yel)'}">${tr>=pr?`+${tr-pr} repetições em relação à última vez. Evolução!`:`${pr-tr} repetições a menos que a última vez. Normal em dia cansado: o importante foi fazer.`}</p>`:''}`}
 openSheet(`<h2>Registrar ${t.curto}</h2>${cmp}<div class="g2" style="margin-top:14px"><div class="field"><label>Duração (min)</label><input id="ind_min" inputmode="numeric" value="${min||t.min}"></div><div class="field"><label>Data</label><input id="ind_d" type="date" value="${date}" max="${dk()}"></div></div>
 <div class="field"><label>Esforço geral (1 a 10)</label><div class="pse">${[...Array(10)].map((_,i)=>`<button onclick="PSE.ind=${i+1};document.querySelectorAll('#sheetc .pse button').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${i+1}</button>`).join('')}</div><div class="tiny mut" style="margin-top:6px">O próximo formato é ajustado por este número.</div></div>
 <div class="field"><label>Como foi (opcional)</label><input id="ind_n" placeholder="Ex.: fiz a versão sem impacto no agachamento"></div>
 <button class="btn" onclick="indSave('${k}')">Salvar treino</button>`);PSE.ind=null}
function indSave(k){const t=INDOOR[k];const id=uid('C');const min=num($('#ind_min').value)||t.min;
 S.cardio[id]={id,t:Date.now(),date:$('#ind_d').value||dk(),mod:'indoor',indoor:k,min,km:0,fc:0,kcal:0,pse:PSE.ind||null,notes:t.n+($('#ind_n').value?'. '+$('#ind_n').value:''),...(INDSETS?{sets:INDSETS.map(x=>({i:x.i,n:t.ex[x.i].n,r:x.r,reps:x.reps||null,kg:x.kg||null,sec:x.sec||null})),fmt:IND&&IND.fmt||null}:{})};
 touch('cardio/'+id);closeSheet();if(IND&&IND.k===k){IND=null;indSaveSt()}INDSETS=null;delete IFMT[k];toast('Treino indoor registrado');STACK=[];go('treinar')}
