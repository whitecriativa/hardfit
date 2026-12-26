/* ===== Treino indoor: estilo Hyrox / CrossFit funcional, em casa, sem equipamento (peso opcional) ===== */
const MU=(m,s=[])=>[m,s];
const INDOOR={
 hx:{n:'Hyrox em casa · corrida + estações',curto:'Hyrox em casa',tipo:'fortime',rounds:1,cap:40,roundRest:0,run:400,min:35,eq:'Sem equipamento · mochila opcional',
  obj:'No estilo Hyrox: corre, faz uma estação, corre de novo. Conta o tempo total para você bater o seu recorde. Ritmo forte e constante, esforço 7 a 8 de 10. Conta como um dos 2 treinos intensos da semana.',
  aq:'6 min: 3 min de trote leve, 10 agachamentos, 10 afundos, 5 burpees lentos e 20 s de prancha.',
  calma:'5 min caminhando e alongamento de panturrilha, coxa, glúteo e peito.',
  ex:[
   {n:'Corrida',run:1,mv:'joelho_alto',mu:MU(['quad','panturrilha'],['gluteo','posterior']),d:'Corra num ritmo forte que dê para repetir em todas as corridas. Rua, quintal ou ida e volta no quarteirão.',sem:'Sem lugar para correr: 2 min de corrida estacionária com joelho alto. Joelho doendo: caminhada rápida.'},
   {n:'Burpee com salto à frente',reps:'12',mv:'burpee',mu:MU(['peito','quad'],['ombro','gluteo','abdomen']),d:'Faça o burpee e, ao levantar, salte à frente com os dois pés juntos. Vire e repita voltando.',sem:'Burpee sem salto, um pé de cada vez para trás, e um passo largo à frente.'},
   {n:'Corrida',run:1,mv:'joelho_alto',mu:MU(['quad','panturrilha'],['gluteo','posterior']),d:'Mesmo ritmo da primeira. Respire pelo nariz nos primeiros 100 m para não estourar.',sem:'2 min de corrida estacionária ou caminhada rápida.'},
   {n:'Urso (bear crawl)',reps:'40 segundos',mv:'prancha_alta',mu:MU(['ombro','abdomen'],['quad','triceps']),d:'De quatro, joelhos a um palmo do chão, ande para frente e para trás movendo mão e pé opostos juntos. Costas retas.',sem:'Urso parado: segure a posição com os joelhos fora do chão.'},
   {n:'Corrida',run:1,mv:'joelho_alto',mu:MU(['quad','panturrilha'],['gluteo','posterior']),d:'Mantenha o ritmo. Esta é a corrida que separa quem treinou de quem não treinou.',sem:'2 min de corrida estacionária ou caminhada rápida.'},
   {n:'Remada invertida na mesa',reps:'12',mu:MU(['dorsal','biceps'],['ombro_post','abdomen']),d:'Deite embaixo de uma mesa firme, segure a borda e puxe o peito até a mesa com o corpo reto. Teste antes se a mesa aguenta.',sem:'Joelhos dobrados e pés no chão. Sem mesa: remada curvada com mochila pesada.',peso:1},
   {n:'Corrida',run:1,mv:'joelho_alto',mu:MU(['quad','panturrilha'],['gluteo','posterior']),d:'Penúltima corrida. Braços soltos, passada curta.',sem:'2 min de corrida estacionária ou caminhada rápida.'},
   {n:'Afundo andando',reps:'20 (10 por perna)',mv:'afundo',mu:MU(['quad','gluteo'],['posterior','abdomen']),d:'Passo largo à frente, desça até o joelho de trás quase tocar o chão e já dê o próximo passo. Tronco ereto.',sem:'Afundo parado, alternando, segurando numa cadeira.',peso:1},
   {n:'Corrida',run:1,mv:'joelho_alto',mu:MU(['quad','panturrilha'],['gluteo','posterior']),d:'Última! Pode acelerar nos 100 m finais.',sem:'2 min de corrida estacionária ou caminhada rápida.'},
   {n:'Agachamento com arremesso',reps:'25',mv:'agach_dev',mu:MU(['quad','ombro'],['gluteo','triceps','abdomen']),d:'É o wall ball sem bola: agache fundo e, ao subir, estenda os braços acima da cabeça como se arremessasse uma bola na parede.',sem:'Agachamento até uma cadeira e braços para cima.',peso:1}]},

 am:{n:'AMRAP 16 · peso corporal',curto:'AMRAP 16',tipo:'amrap',cap:16,rounds:99,roundRest:0,min:25,eq:'Sem equipamento',
  obj:'O máximo de voltas possível em 16 minutos. Não pare: diminua o ritmo, mas continue. Anote as voltas e tente fazer mais na próxima vez.',
  aq:'5 min: polichinelo, 10 agachamentos, 10 escaladores lentos e 5 flexões.',
  calma:'4 min de caminhada e alongamento de peito, coxa e quadril.',
  ex:[
   {n:'Agachamento com salto',reps:'10',mv:'agach_livre',mu:MU(['quad','gluteo'],['panturrilha','posterior']),d:'Desça com o quadril para trás até a coxa paralela e salte. Aterrisse macio, joelhos levemente dobrados.',sem:'Agachamento livre, sem salto, terminando na ponta dos pés.'},
   {n:'Flexão de braço',reps:'8',mv:'flexao',mu:MU(['peito','triceps'],['ombro','abdomen']),d:'Mãos um pouco mais abertas que os ombros, corpo reto, peito quase no chão.',sem:'Com as mãos no sofá ou com os joelhos no chão.'},
   {n:'Escalador',reps:'20 (10 por perna)',mv:'escalador',mu:MU(['abdomen','ombro'],['quad','peito']),d:'Em prancha alta, leve um joelho ao peito de cada vez, rápido, sem subir o quadril.',sem:'O mesmo movimento, devagar.'},
   {n:'Abdominal remador',reps:'12',mv:'abd_supra',mu:MU(['abdomen'],['obliquo']),d:'Deitado, braços acima da cabeça. Suba o tronco e abrace os joelhos ao mesmo tempo, volte controlando.',sem:'Abdominal curto, só tirando os ombros do chão.'}]},

 em:{n:'EMOM 20 · funcional',curto:'EMOM 20',tipo:'emom',work:60,rest:0,rounds:5,roundRest:0,min:25,eq:'Sem equipamento',
  obj:'A cada minuto, um exercício. Faça as repetições e descanse o que sobrar do minuto. Se terminar com menos de 15 s de folga, diminua as repetições.',
  aq:'5 min: marcha no lugar, círculos com os braços, 10 agachamentos e 5 burpees lentos.',
  calma:'4 min de caminhada e alongamento.',
  ex:[
   {n:'Agachamento livre',reps:'15',mv:'agach_livre',mu:MU(['quad','gluteo'],['posterior']),d:'Pés na largura dos ombros, desça com o quadril para trás até a coxa paralela, peito aberto.',sem:'Agachamento até uma cadeira.',peso:1},
   {n:'Flexão de braço',reps:'10',mv:'flexao',mu:MU(['peito','triceps'],['ombro','abdomen']),d:'Corpo reto da cabeça ao pé, peito quase no chão, sobe empurrando o chão.',sem:'Com as mãos no sofá ou com os joelhos no chão.'},
   {n:'Afundo alternado',reps:'14 (7 por perna)',mv:'afundo',mu:MU(['quad','gluteo'],['posterior']),d:'Passo à frente, desça até o joelho de trás quase tocar o chão, volte e troque a perna.',sem:'Afundo para trás, segurando numa cadeira.',peso:1},
   {n:'Burpee',reps:'8',mv:'burpee',mu:MU(['peito','quad'],['ombro','abdomen','triceps']),d:'Agache, mãos no chão, pés para trás até a prancha, volte e salte para cima.',sem:'Um pé de cada vez para trás e de volta, sem salto.'}]},

 h1:{n:'Intervalado 40/20 · cardio corpo inteiro',curto:'Intervalado 40/20',tipo:'tempo',work:40,rest:20,rounds:2,roundRest:60,min:30,eq:'Sem equipamento',
  obj:'Condicionamento e glicose. Esforço 8 de 10: no fim dos 40 s você não consegue conversar. Junto com o Hyrox e o CrossFit, no máximo 3 treinos intensos por semana.',
  aq:'5 min: marcha no lugar, círculos com os braços, 10 agachamentos lentos e 10 rotações de quadril.',
  calma:'5 min: caminhada leve e alongamento de coxa, posterior, glúteo e peito.',
  ex:[
   {n:'Polichinelo',mv:'polichinelo',mu:MU(['ombro','panturrilha'],['quad','gluteo']),d:'Salte abrindo as pernas e levando os braços acima da cabeça; salte de volta fechando.',sem:'Passo para o lado abrindo os braços, alternando os lados.'},
   {n:'Corrida estacionária com joelho alto',mv:'joelho_alto',mu:MU(['quad','abdomen'],['panturrilha']),d:'Corra no lugar trazendo os joelhos até a altura do quadril, braços acompanhando.',sem:'Marcha rápida subindo bem os joelhos.'},
   {n:'Agachamento com salto',mv:'agach_livre',mu:MU(['quad','gluteo'],['panturrilha','posterior']),d:'Pés na largura dos ombros, desça com o quadril para trás e salte; aterrisse com os joelhos levemente dobrados.',sem:'Agachamento rápido terminando na ponta dos pés.'},
   {n:'Escalador',mv:'escalador',mu:MU(['abdomen','ombro'],['quad','peito']),d:'Em prancha, mãos embaixo dos ombros, leve um joelho ao peito de cada vez, rápido, sem subir o quadril.',sem:'O mesmo movimento, devagar.'},
   {n:'Patinador',mu:MU(['gluteo','quad'],['panturrilha']),d:'Salte de lado de uma perna para a outra, cruzando a perna de trás, como um patinador.',sem:'Passo lateral com a perna de trás cruzando atrás da da frente, num afundo cruzado.'},
   {n:'Burpee',mv:'burpee',mu:MU(['peito','quad'],['ombro','abdomen','triceps']),d:'Agache, mãos no chão, jogue os pés para trás até a prancha, volte e salte para cima.',sem:'Um pé de cada vez para trás e de volta, sem salto.'},
   {n:'Socos alternados em agachamento',mu:MU(['ombro','quad'],['abdomen']),d:'Em meia-agachada com base firme, socos rápidos à frente alternando os braços.'},
   {n:'Prancha com toque no ombro',mv:'prancha_alta',mu:MU(['abdomen','ombro'],['obliquo','triceps']),d:'Em prancha alta, toque o ombro oposto com uma mão de cada vez, sem balançar o quadril.'},
   {n:'Afundo alternado com salto',mv:'afundo',mu:MU(['quad','gluteo'],['posterior','panturrilha']),d:'Em afundo, salte e troque a perna da frente no ar.',sem:'Afundo para trás alternado, sem salto.'},
   {n:'Abdominal bicicleta',mv:'bicicleta',mu:MU(['abdomen','obliquo']),d:'Deitado, mãos atrás da cabeça, leve o cotovelo ao joelho oposto enquanto estica a outra perna, alternando.'}]},

 cc:{n:'Força funcional em casa',curto:'Força funcional',tipo:'reps',rounds:4,roundRest:90,exRest:15,min:35,eq:'Sem equipamento · mochila opcional',
  obj:'O treino que mais segura músculo e combate a flacidez. Devagar e com controle: 2 s para descer, 1 s para subir. Pare 1 ou 2 repetições antes da falha. Ficou fácil? Coloque livros ou garrafas numa mochila.',
  aq:'5 min: marcha no lugar, círculos com os braços, 10 agachamentos lentos e 10 flexões com os joelhos no chão.',
  calma:'5 min: alongamento de peito, ombro, coxa e glúteo.',
  ex:[
   {n:'Flexão de braço',reps:'8 a 15',mv:'flexao',mu:MU(['peito','triceps'],['ombro','abdomen']),d:'Mãos um pouco mais abertas que os ombros, corpo reto, peito quase no chão, descida em 2 s.',sem:'Com as mãos no sofá ou com os joelhos no chão.',peso:1},
   {n:'Agachamento búlgaro no sofá',reps:'10 a 12 por perna',mv:'bulgaro',mu:MU(['quad','gluteo'],['posterior']),d:'Pé de trás apoiado no sofá, desça reto até a coxa da frente ficar paralela. Faça todas de uma perna e troque.',sem:'Afundo parado, com os dois pés no chão.',peso:1},
   {n:'Remada invertida na mesa',reps:'8 a 12',mu:MU(['dorsal','biceps'],['ombro_post','abdomen']),d:'Deite embaixo de uma mesa firme, segure a borda e puxe o peito até a mesa com o corpo reto.',sem:'Joelhos dobrados. Sem mesa: remada curvada com mochila pesada.',peso:1},
   {n:'Elevação pélvica com uma perna',reps:'12 por perna',mv:'ponte',mu:MU(['gluteo'],['posterior']),d:'Deitado, um pé no chão e a outra perna esticada. Suba o quadril apertando o glúteo e segure 1 s em cima.',sem:'Com os dois pés no chão.',peso:1},
   {n:'Flexão pike (ombro)',reps:'8 a 10',mu:MU(['ombro','triceps'],['trapezio']),d:'Quadril bem alto, corpo em V invertido. Dobre os cotovelos levando a cabeça em direção ao chão entre as mãos e empurre de volta.',sem:'Desenvolvimento em pé com mochila ou garrafas.'},
   {n:'Mergulho na cadeira',reps:'10 a 15',mu:MU(['triceps'],['peito','ombro']),d:'Mãos na beira da cadeira, quadril para fora, pernas dobradas. Desça até uns 90° nos cotovelos e suba.',sem:'Desça só até a metade.'},
   {n:'Canoa (hollow)',reps:'30 segundos',mv:'abd_supra',mu:MU(['abdomen'],['obliquo']),d:'Deitado, lombar colada no chão, tire ombros e pernas do chão e segure como uma canoa.',sem:'Joelhos dobrados.'},
   {n:'Super-homem',reps:'12',mu:MU(['lombar','gluteo'],['ombro_post']),d:'De bruços, tire braços e pernas do chão ao mesmo tempo, segure 2 s em cima e desça.'}]}};

Object.values(INDOOR).forEach(t=>t.ex.forEach(e=>{const m=String(e.reps||'').match(/^(\d+)\s*segundos/);if(m)e.sec=+m[1]}));
const ytLink=(n,small)=>`<a class="tag" style="text-decoration:none;padding:${small?'5px 9px':'7px 11px'};display:inline-flex;gap:6px;align-items:center" href="https://www.youtube.com/results?search_query=${encodeURIComponent(n+' exercício execução correta')}" target="_blank" rel="noopener">${I.play} Ver execução</a>`;

function musMini(mu){if(!mu)return'';const[m,sc]=mu;const f=id=>{const b=baseOf(id);return m.includes(b)?'var(--red)':sc.includes(b)?'#4d6f9e':null};
 return`<div class="mus"><div class="bodymap">${bodySVG('front',f)}${bodySVG('back',f)}</div><ul>${m.map(x=>`<li><span class="sw" style="background:var(--red);width:8px;height:8px;margin-right:8px"></span>${REG_N[x]}</li>`).join('')}${sc.map(x=>`<li class="mut"><span class="sw" style="background:#4d6f9e;width:8px;height:8px;margin-right:8px"></span>${REG_N[x]}</li>`).join('')}</ul></div>`}

/* bloco na aba Treino */
function indoorBlock(){return`<div class="sec"><h3>Treino indoor</h3><span class="small mut">em casa, estilo funcional</span></div>
 <div class="rows">${Object.entries(INDOOR).map(([k,t])=>{const last=Object.values(S.cardio).filter(c=>c.indoor===k).sort(by('date')).pop();return`<button class="row" onclick="push('indoor','${k}')"><span class="sw" style="background:${TIPO_C[t.tipo]}"></span><div class="grow"><div class="t">${t.n}</div><div class="d">${TIPO_N[t.tipo]} · ${t.tipo==='fortime'?`${t.ex.filter(x=>x.run).length} corridas + ${t.ex.filter(x=>!x.run).length} estações`:t.tipo==='amrap'?`${t.cap} min, máximo de voltas`:t.tipo==='emom'?`${t.rounds*t.ex.length} min, 1 exercício por minuto`:t.tipo==='tempo'?`${t.work}s/${t.rest}s · ${t.rounds} voltas`:`${t.rounds} voltas`} · ~${t.min} min${last?' · último '+fmtD(last.date)+(last.res?' ('+last.res+')':''):''}</div></div><span class="chev"></span></button>`}).join('')}</div>`}
const _treinarBase=V.treinar;
V.treinar=()=>{const h=_treinarBase();const i=h.indexOf('<div class="sec"><h3>Análise</h3>');return i<0?h+indoorBlock():h.slice(0,i)+indoorBlock()+h.slice(i)};


const indTimed=(t,e)=>t.tipo==='tempo'||t.tipo==='emom'||!!e.sec;
const indPeso=e=>!!e.peso;
const indSec=(t,e)=>e.sec||IND.fmt.work;
const indReps=(t,e,F)=>e.run?(F||IND.fmt).run+' m':e.reps||'';
const INTENSOS=['hx','am','em','h1','h2'];
const TIPO_N={fortime:'For time',amrap:'AMRAP',emom:'EMOM',tempo:'Intervalado',reps:'Força'};
const TIPO_C={fortime:'var(--red)',amrap:'var(--yel)',emom:'var(--blue)',tempo:'var(--yel)',reps:'var(--grn)'};
function indResN(c){return c&&c.resN!=null?c.resN:null}

/* formato inteligente: prontidão do dia, último treino igual e HIIT recente */
function indSuggest(k){const t=INDOOR[k],T=t.tipo;const base={work:t.work||0,rest:t.rest||0,rounds:t.rounds,cap:t.cap||0,run:t.run||0};const r=readiness(dk());
 const mine=Object.values(S.cardio).filter(c=>c.indoor===k).sort(by('t'));const last=mine[mine.length-1];
 const rec=T==='fortime'?mine.filter(c=>c.resN).sort((x,y)=>x.resN-y.resN)[0]:T==='amrap'?mine.filter(c=>c.resN).sort((x,y)=>y.resN-x.resN)[0]:null;
 const recTxt=rec?` Seu recorde: ${rec.res}.`:'';
 const intenso=T!=='reps';
 const hiit=Object.values(S.cardio).filter(c=>(INTENSOS.includes(c.indoor)||c.mod==='crossfit')&&daysBetween(c.date,dk())<=1&&c.date<=dk());
 const leve={tempo:{work:30,rest:30,rounds:Math.max(1,t.rounds-1)},emom:{rounds:Math.max(2,t.rounds-1)},amrap:{cap:12},fortime:{run:200},reps:{rounds:Math.max(2,t.rounds-1)}}[T];
 const forte={tempo:{work:45,rest:15},emom:{rounds:t.rounds+1},amrap:{cap:20},fortime:{run:600},reps:{rounds:t.rounds+1}}[T];
 const lvTxt={tempo:'30 s de esforço para 30 de pausa e uma volta a menos',emom:'uma volta a menos',amrap:'AMRAP de 12 min',fortime:'corridas de 200 m',reps:'uma volta a menos'}[T];
 const ftTxt={tempo:'45 s de esforço e 15 de pausa',emom:'uma volta a mais',amrap:'AMRAP de 20 min',fortime:'corridas de 600 m',reps:'uma volta a mais'}[T];
 if(r&&r.score<55)return{...base,...leve,why:`Prontidão ${r.score} hoje: ${lvTxt}. Treino leve ainda conta.`+recTxt};
 if(intenso&&hiit.length)return{...base,...leve,why:`Você fez ${hiit[0].mod==='crossfit'?'CrossFit':'treino intenso'} ${hiit[0].date===dk()?'hoje':'ontem'}: ${lvTxt} para não acumular cansaço. Se puder, hoje prefira a Força funcional.`};
 if(last&&last.pse&&last.pse<=6)return{...base,...forte,why:`Última vez foi esforço ${last.pse} de 10: hora de subir para ${ftTxt}.`+recTxt};
 if(last&&last.pse>=9)return{...base,why:`Última vez foi esforço ${last.pse} de 10: repita o formato${T==='fortime'?' e tente baixar o tempo':T==='amrap'?' e tente fazer mais voltas':' e tente fazer mais repetições'}.`+recTxt};
 return{...base,why:(r?`Prontidão ${r.score} hoje: formato padrão.`:'Formato padrão. Com o check-in do dia, o app ajusta pela sua prontidão.')+recTxt}}
let IFMT={};
function indFmt(k){return IFMT[k]||(IFMT[k]=indSuggest(k))}
function indPrev(k,i){const L=Object.values(S.cardio).filter(c=>c.indoor===k&&c.sets&&c.sets.some(x=>x.i===i)).sort(by('t'));const l=L[L.length-1];return l?l.sets.filter(x=>x.i===i):null}

/* tela de apresentação */
let IND=lget('hf_ind'),INDT=null,IWL=null;if(IND&&!INDOOR[IND.k])IND=null;const indSaveSt=()=>lset('hf_ind',IND);
V.indoor=k=>{const t=INDOOR[k];if(!t)return hdr('Treino indoor');if(IND&&IND.k===k)return indSession();
 const F=indFmt(k),T=t.tipo==='tempo',TP=t.tipo;
 return`${hdr(t.n)}<div class="flex" style="gap:6px;margin:-4px 0 10px;flex-wrap:wrap"><span class="tag" style="color:${TIPO_C[TP]}">${TIPO_N[TP]}</span><span class="tag">${t.eq||''}</span></div><p class="small" style="margin:0 0 12px">${t.obj}</p>
 <div class="panel"><h3>Formato de hoje</h3><div class="hint" style="margin-top:10px"><span class="sw" style="background:var(--blue)"></span><div class="small">${esc(F.why)}</div></div>
  ${T?`<div class="small mut" style="margin-top:14px">Esforço / pausa (segundos)</div><div class="chips" style="margin-top:8px">${[[20,10],[30,30],[40,20],[45,15]].map(([w,r])=>`<button class="chip ${F.work===w&&F.rest===r?'on':''}" onclick="IFMT['${k}'].work=${w};IFMT['${k}'].rest=${r};render()">${w}/${r}${w===20?' Tabata':''}</button>`).join('')}</div>`:''}
  ${TP==='amrap'?`<div class="between" style="margin-top:14px"><span class="small mut">Duração do AMRAP</span><div class="flex" style="gap:8px;align-items:center"><button class="chip" onclick="IFMT['${k}'].cap=Math.max(8,IFMT['${k}'].cap-2);render()">−</button><b class="n" style="min-width:48px;text-align:center">${F.cap} min</b><button class="chip" onclick="IFMT['${k}'].cap=Math.min(30,IFMT['${k}'].cap+2);render()">+</button></div></div>`:
   TP==='fortime'?`<div class="small mut" style="margin-top:14px">Distância de cada corrida</div><div class="chips" style="margin-top:8px">${[200,400,600,800].map(m=>`<button class="chip ${F.run===m?'on':''}" onclick="IFMT['${k}'].run=${m};render()">${m} m</button>`).join('')}</div>`:
   `<div class="between" style="margin-top:14px"><span class="small mut">Voltas</span><div class="ctl flex" style="gap:8px;align-items:center"><button class="chip" onclick="IFMT['${k}'].rounds=Math.max(1,IFMT['${k}'].rounds-1);render()">−</button><b class="n" style="min-width:22px;text-align:center">${F.rounds}</b><button class="chip" onclick="IFMT['${k}'].rounds=Math.min(8,IFMT['${k}'].rounds+1);render()">+</button></div></div>`}
  <div class="strip" style="margin-top:14px;border:0;background:var(--s2);border-radius:12px">${TP==='fortime'?`<div><b>${t.ex.filter(x=>x.run).length}×</b><span>corrida de ${F.run} m</span></div><div><b>${t.ex.filter(x=>!x.run).length}</b><span>estações</span></div><div><b>${t.cap}</b><span>min de limite</span></div>`:TP==='amrap'?`<div><b>${t.ex.length}</b><span>exercícios</span></div><div><b>${F.cap}</b><span>minutos</span></div><div><b>máx.</b><span>voltas</span></div>`:`<div><b>${t.ex.length}</b><span>exercícios</span></div><div><b>${F.rounds}</b><span>voltas</span></div><div><b>~${indEst(k,F)}</b><span>min</span></div>`}</div>
  <button class="btn" style="margin-top:14px" onclick="indOpen('${k}')">${I.play} Abrir treino</button>
  <button class="txtbtn" style="margin-top:10px" onclick="indDone('${k}',null)">Já fiz, só registrar</button></div>
 <div class="sec"><h3>Aquecimento</h3></div><div class="panel small">${t.aq}</div>
 <div class="sec"><h3>Exercícios</h3></div>
 <div class="rows">${t.ex.map((e,i)=>`<div class="row" style="align-items:flex-start;gap:12px">${e.mv&&MOVES[e.mv]?`<svg class="mv" data-mv="${e.mv}" viewBox="0 0 200 150" style="width:84px;flex:none;background:#1e2125;border-radius:10px">${moveFrame(e.mv,0)}</svg>`:`<span class="n" style="width:84px;flex:none;text-align:center;font-weight:800;font-size:22px;color:var(--steel2);padding-top:14px">${i+1}</span>`}<div class="grow"><div class="t">${i+1}. ${e.n}${indReps(t,e,F)?` <span class="mut small">· ${indReps(t,e,F)}</span>`:''}</div><div class="d" style="white-space:normal">${e.d}</div>${e.sem?`<div class="d" style="white-space:normal;color:var(--yel)">Mais fácil: ${e.sem}</div>`:''}${e.peso?`<div class="d" style="white-space:normal;color:var(--steel2)">Ficou fácil: use uma mochila com peso.</div>`:''}<div style="margin-top:8px">${ytLink(e.n,1)}</div></div></div>`).join('')}</div>
 <div class="sec"><h3>Final</h3></div><div class="panel small">${t.calma}</div>`};
function indEst(k,F){const t=INDOOR[k],n=t.ex.length;if(t.tipo==='amrap')return F.cap+10;if(t.tipo==='emom')return F.rounds*n+10;if(t.tipo==='fortime')return Math.round(t.ex.filter(x=>x.run).length*F.run/1000*6.5+t.ex.filter(x=>!x.run).length*1.8)+10;const per=t.tipo==='tempo'?(F.work+F.rest)*n:n*(45+(t.exRest||15));return Math.round((per*F.rounds+(F.rounds-1)*t.roundRest)/60)+10}
function indOpen(k){if(IND&&IND.k!==k&&IND.start&&Object.keys(IND.done).length){ask(`Você tem o ${INDOOR[IND.k].curto} em andamento. Descartar e abrir este?`,()=>{IND=null;indOpen(k)},'Descartar');return}
 IND={k,date:dk(),start:null,done:{},cur:0,ph:'idle',end:0,fmt:{...indFmt(k)},auto:INDOOR[k].tipo==='tempo'||INDOOR[k].tipo==='emom'};indSaveSt();render();scrollTo(0,0)}

/* sessão: mesma tela do treino da academia */
function indNextIdx(){const t=INDOOR[IND.k],N=t.ex.length,R=IND.fmt.rounds;const c=j=>(IND.done[j]||[]).length;const mn=Math.min(...t.ex.map((_,j)=>c(j)));if(mn>=R)return null;
 for(let s=1;s<=N;s++){const j=(IND.cur+s)%N;if(c(j)===mn)return j}return null}
function indSession(){const k=IND.k,t=INDOOR[k],TP=t.tipo,N=t.ex.length,AM=TP==='amrap',FT=TP==='fortime',R=AM?99:IND.fmt.rounds,i=IND.cur,e=t.ex[i],done=IND.done[i]||[],r=done.length,tm=indTimed(t,e);
 const fin=!AM&&r>=R;const all=AM?!!IND.over:t.ex.every((_,j)=>(IND.done[j]||[]).length>=R);const prev=indPrev(k,i);const pr=prev&&prev.filter(x=>x.reps).map(x=>x.reps);
 const best=pr&&pr.length?Math.max(...pr):null;const resting=IND.ph==='rest',working=IND.ph==='work';const tgt=indReps(t,e);
 after.push(()=>{indEnsure();const n=$('.exnav .on');n&&n.scrollIntoView({inline:'center',block:'nearest'})});
 const lastSet=IND.last&&(IND.done[IND.last.i]||[])[IND.last.j];const res=indResult();
 const rowsN=AM?Math.max(1,r+(IND.over?0:1)):R;
 const restOf=j=>AM||FT||TP==='emom'?'':(i===N-1?t.roundRest+'s':(TP==='tempo'?IND.fmt.rest:t.exRest||15)+'s');
 return`${hdr(t.curto||t.n,`<span class="clock ${IND.start?'run':''}" id="iclock">${IND.start?mmss((Date.now()-IND.start)/1000):'0:00'}</span>`)}
 <div class="flex" style="margin:-8px 0 12px;gap:8px"><span class="small mut">Data do treino</span><input type="date" value="${IND.date}" max="${dk()}" style="width:auto;padding:7px 10px;font-size:14px" onchange="IND.date=this.value||dk();indSaveSt()"></div>
 ${AM||FT?`<div class="panel" style="text-align:center;border-color:${TIPO_C[TP]}"><div class="small" style="font-weight:700;color:${TIPO_C[TP]}">${AM?`AMRAP ${IND.fmt.cap} min · faltam`:`For time · limite ${t.cap} min`}</div>
  <div id="capclk" class="n" style="font-size:52px;font-weight:850;line-height:1;margin:6px 0">${AM?mmss(IND.start?Math.max(0,(IND.start+IND.fmt.cap*60000-Date.now())/1000):IND.fmt.cap*60):mmss(IND.start?(Date.now()-IND.start)/1000:0)}</div>
  <div class="small mut">${AM?`${res.voltas} volta(s)${res.extra?' + '+res.extra+' exercício(s)':''}`:`Estação ${Math.min(res.feitos+1,N)} de ${N}`}</div></div>`:''}
 <div class="exnav">${t.ex.map((x,j)=>{const d=(IND.done[j]||[]).length;return`<button class="${j===i?'on':''} ${!AM&&d>=R&&j!==i?'ok':''}" onclick="indJump(${j})">${x.run?'🏃':j+1}</button>`}).join('')}</div>
 ${resting?`<div class="panel" style="border-color:var(--yel);text-align:center"><div class="small" style="font-weight:700;color:var(--yel)">${IND.restLab||'Descanso'} · prepare: ${esc(e.n)}</div>
  <div id="indclk" class="n" style="font-size:56px;font-weight:850;line-height:1;margin:8px 0">${mmss(Math.ceil((IND.end-Date.now())/1000))}</div><div class="bar"><i id="indbar" style="width:0%;background:var(--yel)"></i></div>
  <div class="flex" style="gap:8px;justify-content:center;margin-top:12px"><button class="chip" onclick="IND.end-=10000;indSaveSt()">−10</button><button class="chip" onclick="IND.end+=10000;indSaveSt()">+10</button><button class="chip" onclick="IND.end=Date.now()">Pular</button></div>
  ${lastSet&&TP==='tempo'?`<div class="small mut" style="margin-top:12px">Quantas repetições em ${esc(t.ex[IND.last.i].n)}? (opcional)</div><div class="flex" style="gap:10px;justify-content:center;align-items:center;margin-top:6px"><button class="chip" onclick="indLastReps(-1)">−</button><b id="lastreps" class="n" style="font-size:22px;min-width:40px">${lastSet.reps||'–'}</b><button class="chip" onclick="indLastReps(1)">+</button></div>`:''}</div>`:''}
 <div class="panel">
  ${e.mv&&MOVES[e.mv]?moveSVG(e.mv,'hero'):`<div class="mv hero" style="display:grid;place-items:center;color:var(--steel2);font-size:48px;font-weight:900">${e.run?'🏃':i+1}</div>`}
  <div class="exhero" style="margin-top:12px"><div><div class="small mut">${FT?`Estação ${i+1} de ${N}`:AM?`Exercício ${i+1} de ${N} · volta ${r+1}`:`Exercício ${i+1} de ${N} · volta ${Math.min(r+1,R)} de ${R}`}</div><h2 style="margin-top:4px">${e.n}${tgt?` <span style="color:${TIPO_C[TP]}">${esc(tgt)}</span>`:''}</h2></div>${musMini(e.mu)}</div>
  <div class="flex" style="gap:8px;margin-top:12px;flex-wrap:wrap">${e.run?'':ytLink(e.n)}${e.sem?`<button class="tag" style="padding:7px 11px" onclick="IND.semi=!IND.semi;indSaveSt();render()">${IND.semi?'Versão normal':'Versão mais fácil'}</button>`:''}</div>
  <p class="small" style="margin:12px 0 0">${IND.semi&&e.sem?'<b style="color:var(--yel)">Mais fácil:</b> '+e.sem:e.d}</p>
  ${e.peso&&!IND.semi?`<p class="tiny mut" style="margin:6px 0 0">Ficou fácil? Faça com uma mochila com peso.</p>`:''}
  ${!AM&&!FT&&TP!=='emom'?(pr&&pr.length?`<div class="hint"><span class="sw" style="background:var(--grn)"></span><div><b>Última vez: ${pr.join(', ')} reps</b><div class="mut small">Meta de hoje: ${best+1} ou mais em pelo menos uma volta.</div></div></div>`:tm?'':`<div class="hint"><span class="sw" style="background:var(--blue)"></span><div><b>Meta: ${e.reps||'12 a 15'} reps</b><div class="mut small">Primeira vez: pare 2 repetições antes da falha.</div></div></div>`):''}
  ${TP==='emom'?`<div class="hint"><span class="sw" style="background:var(--blue)"></span><div><b>Faça ${esc(e.reps)} e descanse o resto do minuto</b><div class="mut small">Sobrou menos de 15 s? Na próxima volta, faça 2 a menos.</div></div></div>`:''}
  ${FT&&R===1?'':`<table class="settbl">${[...Array(rowsN)].map((_,j)=>{const d=done[j];return`<tr class="${j===r?'cur':''} ${d?'done':''}"><td><span class="pl" style="background:${TIPO_C[TP]}"></span>Volta ${j+1}</td><td>${d?`<b style="color:var(--chalk)">${d.reps?(d.kg?fmtKg(d.kg)+' kg × ':'')+d.reps+' reps':d.sec?d.sec+' s ✓':'✓'}</b>`:tm&&TP!=='emom'?indSec(t,e)+' s':(tgt||'12 a 15')+(e.run?'':' reps')}</td><td>${restOf(j)}</td></tr>`}).join('')}</table>`}
  ${all&&AM?'':fin?`<div class="hint"><span class="sw" style="background:var(--grn)"></span><div><b>${FT?'Estação feita':'Exercício concluído'}</b><div class="mut small">${done.map(d=>d.reps?d.reps+' reps':d.sec?d.sec+' s':d.dist?d.dist+' m':'✓').join(', ')}</div></div></div><button class="txtbtn" onclick="indUndo(${i})">Desfazer</button>`:
  tm?`<div style="text-align:center;margin-top:16px"><div class="small" style="font-weight:700;color:${working?'var(--grn)':'var(--steel)'}">${working?(IND.pl!=null?'Pausado':TP==='emom'?'Minuto correndo: faça as repetições':'Vai! Mantenha o ritmo'):'Pronto quando você estiver'}</div>
   <div id="${working?'indclk':'idle'}" class="n" style="font-size:72px;font-weight:850;line-height:1;margin:8px 0">${working?mmss(Math.ceil((IND.pl!=null?IND.pl:IND.end-Date.now())/1000)):mmss(indSec(t,e))}</div>
   ${working?`<div class="bar"><i id="indbar" style="width:0%;background:var(--grn)"></i></div><div class="g2" style="margin-top:12px"><button class="btn ghost" onclick="indPause()">${IND.pl!=null?'Continuar':'Pausar'}</button><button class="btn ghost" onclick="indComplete()">${TP==='emom'?'Pular minuto':'Terminar'}</button></div>`:
   `<button class="btn ${resting?'ghost':'blue'}" onclick="indGo()">${I.play} ${resting?'Começar já':TP==='emom'?'Iniciar minuto':'Iniciar '+indSec(t,e)+' s'}</button>`}</div>
   ${TP==='tempo'?`<label class="flex small mut" style="gap:8px;margin-top:14px;align-items:center"><input type="checkbox" ${IND.auto?'checked':''} onchange="IND.auto=this.checked;indSaveSt()" style="width:auto"> Encadear sozinho: depois da pausa, o próximo começa automaticamente</label>`:TP==='emom'?`<p class="tiny mut" style="margin:12px 0 0;text-align:center">No EMOM os minutos encadeiam sozinhos até o fim.</p>`:''}`:
  e.run?`<button class="btn blue" style="margin-top:16px" onclick="indComplete()">✓ Terminei a corrida</button>`:
  AM||FT?`<div class="entry" style="margin-top:14px">${indPeso(e)?`<div class="num"><label>Peso extra (kg)</label><div class="ctl"><button onclick="stepIn('ikg',-1)">−</button><input id="ikg" inputmode="decimal" value="${fmtKg((done[r-1]||{}).kg||(prev&&prev[0]&&prev[0].kg)||0)}"><button onclick="stepIn('ikg',1)">+</button></div></div>`:''}<div class="num"><label>Repetições</label><div class="ctl"><button onclick="stepIn('irp',-1)">−</button><input id="irp" inputmode="numeric" value="${(done[r-1]||{}).reps||parseInt(e.reps)||10}"><button onclick="stepIn('irp',1)">+</button></div></div></div>
   <button class="btn blue" style="margin-top:14px" onclick="indComplete()">✓ Feito, próximo</button>`:
  `<div class="between" style="margin-top:16px"><h3><span class="pl" style="background:var(--grn)"></span>Volta ${r+1} de ${R}</h3><span class="small mut">depois, descanso ${i===N-1?t.roundRest:t.exRest||15}s</span></div>
   <div class="entry">${indPeso(e)?`<div class="num"><label>Peso extra (kg)</label><div class="ctl"><button onclick="stepIn('ikg',-1)">−</button><input id="ikg" inputmode="decimal" value="${fmtKg((done[r-1]||{}).kg||(prev&&prev[0]&&prev[0].kg)||0)}"><button onclick="stepIn('ikg',1)">+</button></div></div>`:''}<div class="num"><label>Repetições</label><div class="ctl"><button onclick="stepIn('irp',-1)">−</button><input id="irp" inputmode="numeric" value="${(done[r-1]||{}).reps||(prev&&prev[r]&&prev[r].reps)||parseInt(e.reps)||12}"><button onclick="stepIn('irp',1)">+</button></div></div></div>
   <button class="btn ${IND.start?'':'ghost'}" style="margin-top:14px" onclick="indComplete()">Confirmar volta ${r+1} de ${R}</button>`}
  ${r&&!fin&&!all?`<button class="txtbtn" style="margin-top:6px" onclick="indUndo(${i})">Desfazer última volta</button>`:''}
 </div>
 ${all?`<div class="panel" style="border-color:var(--grn);text-align:center"><b>${AM?'Tempo!':FT?'Terminou!':'Todas as voltas feitas!'}</b>${AM||FT?`<div class="n" style="font-size:30px;font-weight:850;margin-top:6px">${res.txt}</div>`:''}<p class="small mut" style="margin:6px 0 10px">${t.calma}</p><button class="btn" onclick="indFinish()">Finalizar e registrar</button></div>`:''}
 <div class="g2" style="margin-top:4px"><button class="btn ghost" onclick="indJump(${i-1})" ${i?'':'disabled'}>Anterior</button><button class="btn ghost" onclick="indJump(${i+1})" ${i<N-1?'':'disabled'}>Próximo</button></div>
 ${IND.start?`<div class="g2" style="margin-top:10px"><button class="btn ghost" onclick="ask('Descartar este treino? Nada será salvo.',()=>{indStop();IND=null;indSaveSt();render()},'Descartar')">Descartar</button><button class="btn" onclick="indFinish()">Finalizar treino</button></div>`:`<div style="height:70px"></div><div class="startbar"><button class="btn blue" onclick="indBegin().then(render)">${I.play} ${AM?'Iniciar AMRAP':FT?'Iniciar e contar o tempo':TP==='emom'?'Iniciar EMOM':'Iniciar treino'}</button></div>`}`}

/* resultado: voltas no AMRAP, tempo no For time */
function indResult(){const t=INDOOR[IND.k],N=t.ex.length;const c=j=>(IND.done[j]||[]).length;
 if(t.tipo==='amrap'){const v=Math.min(...t.ex.map((_,j)=>c(j)));const extra=t.ex.filter((_,j)=>c(j)>v).length;return{voltas:v,extra,txt:`${v} voltas${extra?' + '+extra:''}`,n:v*100+extra}}
 if(t.tipo==='fortime'){const feitos=t.ex.filter((_,j)=>c(j)>=1).length;const ts=[].concat(...Object.values(IND.done)).map(x=>x.t);const end=ts.length?Math.max(...ts):Date.now();const sec=IND.start?Math.round((end-IND.start)/1000):0;
  return{feitos,sec,txt:feitos>=N?mmss(sec):`${feitos} de ${N} estações · ${mmss(sec)}`,n:feitos>=N?sec:null}}
 return{txt:'',n:null}}

async function indBegin(){if(!IND.start){IND.start=Date.now();indSaveSt();toast('Treino iniciado');indBeep(1046);const t=INDOOR[IND.k];if(t.tipo==='emom'&&indTimed(t,t.ex[IND.cur])){indGo();return}}try{if(!IWL||IWL.released)IWL=await navigator.wakeLock.request('screen')}catch(e){}}
function indJump(j){const N=INDOOR[IND.k].ex.length;if(j<0||j>=N)return;IND.cur=j;if(IND.ph==='work'){IND.ph='idle';IND.pl=null}indSaveSt();render();scrollTo(0,0)}
function indGo(){if(!IND.start){IND.start=Date.now();toast('Treino iniciado')}try{if(!IWL||IWL.released)navigator.wakeLock.request('screen').then(w=>IWL=w).catch(()=>{})}catch(e){}
 const t=INDOOR[IND.k],e=t.ex[IND.cur];IND.ph='work';IND.pl=null;IND.end=Date.now()+indSec(t,e)*1000;IND.beepAt=null;indSaveSt();indBeep(1046);render();scrollTo(0,0)}
function indPause(){if(IND.ph!=='work')return;if(IND.pl!=null){IND.end=Date.now()+IND.pl;IND.pl=null}else IND.pl=Math.max(0,IND.end-Date.now());indSaveSt();render()}
function indComplete(){if(!IND.start){toast('Toque em Iniciar para começar a contar o tempo');return}if(IND.over)return;
 const t=INDOOR[IND.k],TP=t.tipo,i=IND.cur,e=t.ex[i],tm=indTimed(t,e);const D=IND.done[i]=IND.done[i]||[];
 const set={r:D.length,t:Date.now()};
 if(e.run)set.dist=IND.fmt.run;
 else if(tm){const full=indSec(t,e);const left=IND.ph==='work'?Math.max(0,(IND.pl!=null?IND.pl:IND.end-Date.now())/1000):0;set.sec=Math.round(full-left);
  if(TP==='emom')set.reps=parseInt(e.reps)||null;else{const pv=indPrev(IND.k,i);set.reps=pv&&pv[D.length]&&pv[D.length].reps||null}}
 else{set.reps=Math.round(num(($('#irp')||{}).value));if(!set.reps){toast('Informe as repetições');return}if(indPeso(e)){const kg=num(($('#ikg')||{}).value);if(kg>0)set.kg=kg}}
 D.push(set);IND.last={i,j:D.length-1};
 const nx=indNextIdx();if(nx==null){IND.ph='idle';indSaveSt();indBeep(1318,300);render();scrollTo(0,0);return}
 const wrap=nx<=i;const secs=wrap?t.roundRest:(TP==='tempo'?IND.fmt.rest:TP==='reps'?(t.exRest||15):0);
 IND.cur=nx;
 if(secs<=0){IND.ph='idle';indSaveSt();if(IND.auto&&indTimed(t,t.ex[nx])){indGo();return}indBeep(880,120);render();scrollTo(0,0);return}
 IND.ph='rest';IND.restLab=wrap?'Fim da volta · descanso':'Pausa';IND.end=Date.now()+secs*1000;IND.restTot=secs;IND.beepAt=null;indSaveSt();indBeep(520);render();scrollTo(0,0)}
function indLastReps(d){const L=IND.last;const s=L&&(IND.done[L.i]||[])[L.j];if(!s)return;s.reps=Math.max(0,(s.reps||(d>0?0:1))+d)||null;indSaveSt();const b=$('#lastreps');if(b)b.textContent=s.reps||'–'}
function indUndo(i){const D=IND.done[i];if(D&&D.length){D.pop();IND.cur=i;IND.ph='idle';IND.over=false;indSaveSt();render()}}
function indEnsure(){if(!INDT)INDT=setInterval(indTick,250)}
function indStop(){clearInterval(INDT);INDT=null;try{IWL&&IWL.release();IWL=null}catch(e){}}
function indTick(){if(!IND){indStop();return}const c=$('#iclock');if(c&&IND.start)c.textContent=mmss((Date.now()-IND.start)/1000);
 const t=INDOOR[IND.k];
 if(IND.start&&t.tipo==='amrap'&&!IND.over){const cl=(IND.start+IND.fmt.cap*60000-Date.now())/1000;const cc=$('#capclk');if(cc)cc.textContent=mmss(Math.max(0,cl));const s=Math.ceil(cl);if(s<=3&&s>0&&IND.capBeep!==s){IND.capBeep=s;indBeep(660,90)}
  if(cl<=0){IND.over=true;IND.ph='idle';indSaveSt();indBeep(1318,500);render();return}}
 if(IND.start&&t.tipo==='fortime'){const cc=$('#capclk');const el=(Date.now()-IND.start)/1000;if(cc&&!t.ex.every((_,j)=>(IND.done[j]||[]).length))cc.textContent=mmss(el)}
 if((IND.ph!=='work'&&IND.ph!=='rest')||IND.pl!=null)return;const e=t.ex[IND.cur];const left=(IND.end-Date.now())/1000;
 const tot=IND.ph==='work'?indSec(t,e):(IND.restTot||10);const s=Math.ceil(left);
 if(s<=3&&s>0&&IND.beepAt!==s){IND.beepAt=s;indBeep(660,90)}
 const k=$('#indclk');if(k)k.textContent=mmss(Math.max(0,s));const b=$('#indbar');if(b)b.style.width=Math.min(100,Math.max(0,100-left/tot*100))+'%';
 if(left<=0){if(IND.ph==='work')indComplete();else{IND.ph='idle';indSaveSt();if(IND.auto&&indTimed(t,e)&&STACK.length&&STACK[STACK.length-1][0]==='indoor')indGo();else{indBeep(1046);render()}}}}
function indBeep(f=880,ms=180){try{const a=window._ac||(window._ac=new (window.AudioContext||window.webkitAudioContext)());const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.value=.15;o.connect(g);g.connect(a.destination);o.start();setTimeout(()=>o.stop(),ms)}catch(e){}try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}}
function indFinish(){const sets=[];Object.entries(IND.done).forEach(([i,L])=>L.forEach(x=>sets.push({i:+i,...x})));if(!sets.length){toast('Nenhuma volta registrada');return}
 const k=IND.k,min=IND.start?Math.max(1,Math.round((Date.now()-IND.start)/60000)):INDOOR[k].min;const res=indResult();IND.res=res;IND.ph='idle';indSaveSt();indStop();indBeep(1318,300);indDone(k,min,sets,res)}

/* registrar (com ou sem sessão) e resumo comparando com a última vez */
let INDSETS=null,INDRES=null;
function indDone(k,min,sets,res){const t=INDOOR[k];INDSETS=sets||null;INDRES=res&&res.txt?res:null;const date=IND&&IND.k===k?IND.date:dk();
 let cmp='';if(sets){const mine=Object.values(S.cardio).filter(c=>c.indoor===k).sort(by('t'));
  if(t.tipo==='fortime'||t.tipo==='amrap'){const best=t.tipo==='fortime'?mine.filter(c=>c.resN).sort((x,y)=>x.resN-y.resN)[0]:mine.filter(c=>c.resN).sort((x,y)=>y.resN-x.resN)[0];
   const novo=res.n!=null&&(!best||(t.tipo==='fortime'?res.n<best.resN:res.n>best.resN));
   cmp=`<div class="panel" style="text-align:center;margin:14px 0;border-color:${novo?'var(--grn)':'var(--line)'}"><div class="small mut">${t.tipo==='fortime'?'Seu tempo':'Seu resultado'}</div><div class="n" style="font-size:34px;font-weight:850">${res.txt}</div><div class="small" style="color:${novo?'var(--grn)':'var(--steel)'}">${novo?(best?'Novo recorde! O anterior era '+best.res:'Primeiro registro: agora é bater esse número.'):best?'Recorde: '+best.res:''}</div></div>`}
  else{const tr=sets.reduce((a,x)=>a+(x.reps||0),0);const prev=mine.filter(c=>c.sets).pop();const pr=prev?prev.sets.reduce((a,x)=>a+(x.reps||0),0):null;const rounds=Math.min(...t.ex.map((_,j)=>sets.filter(x=>x.i===j).length));
   cmp=`<div class="strip" style="margin:14px 0;grid-template-columns:repeat(3,1fr)"><div><b>${min}</b><span>minutos</span></div><div><b>${rounds}</b><span>voltas completas</span></div><div><b>${tr||'–'}</b><span>repetições</span></div></div>${pr&&tr?`<p class="small" style="margin:0 0 10px;color:${tr>=pr?'var(--grn)':'var(--yel)'}">${tr>=pr?`+${tr-pr} repetições em relação à última vez. Evolução!`:`${pr-tr} repetições a menos que a última vez. Normal em dia cansado: o importante foi fazer.`}</p>`:''}`}}
 openSheet(`<h2>Registrar ${t.curto}</h2>${cmp}<div class="g2" style="margin-top:14px"><div class="field"><label>Duração (min)</label><input id="ind_min" inputmode="numeric" value="${min||t.min}"></div><div class="field"><label>Data</label><input id="ind_d" type="date" value="${date}" max="${dk()}"></div></div>
 ${!sets&&(t.tipo==='fortime'||t.tipo==='amrap')?`<div class="field"><label>${t.tipo==='fortime'?'Tempo final (min:seg)':'Voltas completas'}</label><input id="ind_res" inputmode="${t.tipo==='fortime'?'text':'numeric'}" placeholder="${t.tipo==='fortime'?'Ex.: 32:15':'Ex.: 6'}"></div>`:''}
 <div class="field"><label>Esforço geral (1 a 10)</label><div class="pse">${[...Array(10)].map((_,i)=>`<button onclick="PSE.ind=${i+1};document.querySelectorAll('#sheetc .pse button').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${i+1}</button>`).join('')}</div><div class="tiny mut" style="margin-top:6px">O próximo formato é ajustado por este número.</div></div>
 <div class="field"><label>Como foi (opcional)</label><input id="ind_n" placeholder="Ex.: fiz a versão mais fácil no burpee"></div>
 <button class="btn" onclick="indSave('${k}')">Salvar treino</button>`);PSE.ind=null}
function indSave(k){const t=INDOOR[k];const id=uid('C');const min=num($('#ind_min').value)||t.min;
 let res=INDRES;const ri=$('#ind_res');if(!res&&ri&&ri.value.trim()){const v=ri.value.trim();if(t.tipo==='fortime'){const p=v.split(':').map(Number);const sec=p.length>1?p[0]*60+p[1]:p[0]*60;res={txt:mmss(sec),n:sec}}else{const n=parseInt(v)||0;res={txt:n+' voltas',n:n*100}}}
 const fmt=IND&&IND.k===k?IND.fmt:indFmt(k);
 S.cardio[id]={id,t:Date.now(),date:$('#ind_d').value||dk(),mod:'indoor',indoor:k,min,km:t.tipo==='fortime'&&INDSETS?Math.round(INDSETS.filter(x=>x.dist).reduce((a,x)=>a+x.dist,0)/100)/10:0,fc:0,kcal:0,pse:PSE.ind||null,
  notes:t.n+(res?' · '+res.txt:'')+($('#ind_n').value?'. '+$('#ind_n').value:''),fmt,...(res?{res:res.txt,resN:res.n}:{}),
  ...(INDSETS?{sets:INDSETS.map(x=>({i:x.i,n:t.ex[x.i].n,r:x.r,reps:x.reps||null,kg:x.kg||null,sec:x.sec||null,dist:x.dist||null}))}:{})};
 touch('cardio/'+id);closeSheet();if(IND&&IND.k===k){IND=null;indSaveSt()}INDSETS=null;INDRES=null;delete IFMT[k];toast('Treino indoor registrado');STACK=[];go('treinar')}
