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

/* tela do treino com descrição e cronômetro guiado */
let IND=null,INDT=null;
V.indoor=k=>{const t=INDOOR[k];if(!t)return hdr('Treino indoor');const run=IND&&IND.k===k;
 return`${hdr(t.n)}<p class="small" style="margin:-4px 0 12px">${t.obj}</p>
 ${run?indRunner():`<div class="panel"><div class="strip" style="border:0;background:none"><div><b>${t.ex.length}</b><span>exercícios</span></div><div><b>${t.rounds}</b><span>voltas</span></div><div><b>${t.tipo==='tempo'?t.work+'/'+t.rest:'reps'}</b><span>${t.tipo==='tempo'?'segundos':'por exercício'}</span></div><div><b>~${t.min}</b><span>min</span></div></div>
 <button class="btn" style="margin-top:12px" onclick="indStart('${k}')">Começar ${t.tipo==='tempo'?'com cronômetro':'o circuito'}</button>
 <button class="txtbtn" style="margin-top:10px" onclick="indDone('${k}',null)">Já fiz, só registrar</button></div>`}
 <div class="sec"><h3>Aquecimento</h3></div><div class="panel small">${t.aq}</div>
 <div class="sec"><h3>Exercícios</h3><span class="small mut">${t.tipo==='tempo'?`${t.work} s de exercício, ${t.rest} s de pausa`:`${t.rounds} voltas, ${t.roundRest} s entre voltas`}</span></div>
 <div class="rows">${t.ex.map((e,i)=>`<div class="row" style="align-items:flex-start;gap:12px">${e.mv&&MOVES[e.mv]?`<svg class="mv" data-mv="${e.mv}" viewBox="0 0 200 150" style="width:84px;flex:none;background:#1e2125;border-radius:10px">${moveFrame(e.mv,0)}</svg>`:`<span class="n" style="width:84px;flex:none;text-align:center;font-weight:800;font-size:22px;color:var(--steel2);padding-top:14px">${i+1}</span>`}<div class="grow"><div class="t">${i+1}. ${e.n}${e.reps?` <span class="mut small">· ${e.reps}</span>`:''}</div><div class="d" style="white-space:normal">${e.d}</div>${e.sem?`<div class="d" style="white-space:normal;color:var(--yel)">${t.tipo==='tempo'?'Sem impacto (joelho):':'Ajuste:'} ${e.sem}</div>`:''}<div style="margin-top:8px">${ytLink(e.n,1)}</div></div></div>`).join('')}</div>
 <div class="sec"><h3>Final</h3></div><div class="panel small">${t.calma}</div>`};
function indRunner(){const t=INDOOR[IND.k];const e=t.ex[IND.i];const nx=t.ex[IND.i+1]||(IND.r<t.rounds?t.ex[0]:null);
 const lab=IND.ph==='work'?(t.tipo==='tempo'?'Exercício':'Faça agora'):IND.ph==='rest'?'Pausa · prepare':'Descanso entre voltas';
 return`<div class="panel" style="border-color:${IND.ph==='work'?'var(--grn)':'var(--yel)'};text-align:center">
 <div class="small mut">Volta ${IND.r} de ${t.rounds} · exercício ${IND.i+1} de ${t.ex.length}</div>
 <div class="small" style="margin-top:10px;font-weight:700;color:${IND.ph==='work'?'var(--grn)':'var(--yel)'}">${lab}</div>
 <div style="font-size:24px;font-weight:850;margin:6px 0">${IND.ph==='work'?e.n:nx?'Próximo: '+nx.n:'Último!'}</div>
 ${(()=>{const x=IND.ph==='work'?e:nx;return x&&x.mv&&MOVES[x.mv]?`<div style="max-width:260px;margin:8px auto">${moveSVG(x.mv,'hero')}</div>`:''})()}
 ${IND.ph==='work'&&e.reps?`<div class="small mut">${e.reps}</div>`:''}
 ${IND.ph!=='work'||t.tipo==='tempo'?`<div id="indclk" class="n" style="font-size:64px;font-weight:850;line-height:1;margin:10px 0">${IND.left}</div>`:''}
 ${IND.ph==='work'?`<p class="small" style="margin:8px 0 0">${e.d}</p><div style="margin-top:8px">${ytLink(e.n,1)}</div>`:''}
 <div class="flex" style="gap:8px;justify-content:center;margin-top:14px">${IND.ph==='work'&&t.tipo==='reps'?`<button class="btn" onclick="indNext()">Feito</button>`:`<button class="btn ghost sm" onclick="indPause()">${IND.pause?'Continuar':'Pausar'}</button><button class="btn ghost sm" onclick="indNext()">Pular</button>`}</div>
 <button class="txtbtn" style="margin-top:12px;color:var(--red)" onclick="ask('Encerrar o treino agora?',()=>indFinish(),'Encerrar')">Encerrar e registrar</button></div>`}
function indBeep(f=880,ms=180){try{const a=window._ac||(window._ac=new (window.AudioContext||window.webkitAudioContext)());const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.value=.15;o.connect(g);g.connect(a.destination);o.start();setTimeout(()=>o.stop(),ms)}catch(e){}try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}}
async function indStart(k){const t=INDOOR[k];IND={k,r:1,i:0,ph:'work',left:t.work||0,t0:Date.now(),pause:false};try{IND.wl=await navigator.wakeLock.request('screen')}catch(e){}indBeep(1046);render();clearInterval(INDT);INDT=setInterval(indTick,1000)}
function indTick(){if(!IND||IND.pause)return;const t=INDOOR[IND.k];if(IND.ph==='work'&&t.tipo==='reps')return;IND.left--;if(IND.left<=3&&IND.left>0)indBeep(660,90);
 if(IND.left<=0){indNext();return}const c=$('#indclk');if(c)c.textContent=IND.left;else if(TAB&&STACK.length&&STACK[STACK.length-1][0]==='indoor')render()}
function indNext(){const t=INDOOR[IND.k];
 if(IND.ph==='work'){const last=IND.i>=t.ex.length-1;if(last&&IND.r>=t.rounds){indFinish();return}
  if(last){IND.ph='round';IND.left=t.roundRest}else if(t.tipo==='tempo'){IND.ph='rest';IND.left=t.rest}else{IND.i++;IND.ph='work';indBeep(1046);render();return}}
 else{if(IND.ph==='round'){IND.r++;IND.i=0}else IND.i++;IND.ph='work';IND.left=t.work||0}
 indBeep(IND.ph==='work'?1046:520);render()}
function indPause(){IND.pause=!IND.pause;render()}
function indFinish(){clearInterval(INDT);const k=IND.k,min=Math.max(1,Math.round((Date.now()-IND.t0)/60000));try{IND.wl&&IND.wl.release()}catch(e){}IND=null;indBeep(1318,300);indDone(k,min)}
function indDone(k,min){const t=INDOOR[k];openSheet(`<h2>Registrar ${t.curto}</h2><div class="g2" style="margin-top:14px"><div class="field"><label>Duração (min)</label><input id="ind_min" inputmode="numeric" value="${min||t.min}"></div><div class="field"><label>Data</label><input id="ind_d" type="date" value="${dk()}" max="${dk()}"></div></div>
 <div class="field"><label>Esforço (1 a 10)</label><div class="pse">${[...Array(10)].map((_,i)=>`<button onclick="PSE.ind=${i+1};document.querySelectorAll('#sheetc .pse button').forEach(b=>b.classList.remove('on'));this.classList.add('on')">${i+1}</button>`).join('')}</div></div>
 <div class="field"><label>Como foi (opcional)</label><input id="ind_n" placeholder="Ex.: fiz a versão sem impacto no agachamento"></div>
 <button class="btn" onclick="indSave('${k}')">Salvar treino</button>`);PSE.ind=null}
function indSave(k){const t=INDOOR[k];const id=uid('C');const min=num($('#ind_min').value)||t.min;S.cardio[id]={id,t:Date.now(),date:$('#ind_d').value||dk(),mod:'indoor',indoor:k,min,km:0,fc:0,kcal:0,pse:PSE.ind||null,notes:t.n+($('#ind_n').value?'. '+$('#ind_n').value:'')};touch('cardio/'+id);closeSheet();toast('Treino indoor registrado');pop()}
