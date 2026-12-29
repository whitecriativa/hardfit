/* ===== Status do treino no Hoje e avaliação "Evoluí?" pelas fotos ===== */

/* o que foi treinado num dia (musculação, CrossFit, indoor, cardio) */
function trainsOn(k){const L=[];
 Object.values(S.logs).filter(l=>l.date===k).forEach(l=>L.push({n:ACT[l.sess]?ACT[l.sess].n:'Musculação',min:l.end&&l.start?Math.round((l.end-l.start)/6e4):0,forca:1}));
 Object.values(S.cardio).filter(c=>c.date===k).forEach(c=>L.push({n:c.mod==='indoor'&&typeof INDOOR!=='undefined'&&INDOOR[c.indoor]?INDOOR[c.indoor].n.split(' · ')[0]:ACT[c.mod]?ACT[c.mod].n:'Atividade',min:num(c.min),forca:c.mod==='crossfit'||c.mod==='indoor'}));
 return L}
const trainTxt=L=>L.map(x=>x.n+(x.min>0&&x.min<400?' · '+x.min+' min':'')).join(' + ');
function lastTrainBefore(k){const a=[...activeSet()].filter(x=>x<k).sort();return a[a.length-1]||null}
function trainStatus(){const k=dk(),y=addDays(k,-1);const T=trainsOn(k),Y=trainsOn(y);const last=T.length?k:lastTrainBefore(k);
 return{k,T,Y,last,gap:last?daysBetween(last,k):null,st:streak(),ws:weekSummary()}}

function trainCard(){const s=trainStatus();const ok=s.T.length>0;const lastL=s.last&&!ok?trainsOn(s.last):[];
 const wd=k=>['domingo','segunda','terça','quarta','quinta','sexta','sábado'][parseDk(k).getDay()];
 const sub=ok?trainTxt(s.T):s.gap===1?'Ontem você treinou. Hoje é dia de manter.':s.gap!=null?`Último treino há ${s.gap} dias (${wd(s.last)}, ${trainTxt(lastL)})`:'Nenhum treino registrado ainda.';
 const cor=ok?'var(--grn)':s.gap!=null&&s.gap>=3?'var(--yel)':'var(--steel2)';
 return`<div class="panel" style="margin-top:16px;padding:16px;border-color:${ok?'var(--grn)':'var(--line)'}">
 <div class="flex" style="gap:14px;align-items:center">
  <div style="width:52px;height:52px;flex:none;border-radius:50%;display:grid;place-items:center;background:${ok?'var(--grn)':'var(--s2)'};color:${ok?'#10261a':cor};font-size:26px;font-weight:900">${ok?'✓':s.gap!=null&&s.gap<=1?'•':'!'}</div>
  <div style="flex:1;min-width:0"><div style="font-size:19px;font-weight:850;line-height:1.2">${ok?'Você treinou hoje':'Ainda não treinou hoje'}</div><div class="small" style="margin-top:4px;color:${ok?'var(--wht)':cor};white-space:normal">${esc(sub)}</div></div>
 </div>
 <div class="strip" style="margin-top:14px;border:0;background:var(--s2);border-radius:12px">
  <div><b style="font-size:15px;color:${s.Y.length?'var(--grn)':'var(--steel2)'}">${s.Y.length?'✓ Treinou':'Descanso'}</b><span>ontem${s.Y.length?' · '+esc(s.Y.map(x=>x.n.replace('Treino ','')).join(', ')):''}</span></div>
  <div><b>${s.st}</b><span>dia(s) seguidos</span></div>
  <div><b>${s.ws.tre}</b><span>treinos na semana</span></div></div>
 ${ok?'':`<button class="btn sm ${s.gap!=null&&s.gap>=3?'blue':'ghost'}" style="margin-top:12px;width:100%" onclick="go('treinar')">Ir para o treino</button>`}</div><!--/train-->`}

/* lembrete e resultado das fotos no Hoje */
function photoDates(){return[...new Set(Object.values(S.photos).map(p=>p.date))].sort()}
const evos=()=>Object.values(S.reports).filter(r=>r.kind==='evo'&&r.j).sort(by('t'));
const VER={evoluiu:['Evoluiu','var(--grn)','✓'],manteve:['Manteve','var(--yel)','='],piorou:['Regrediu','var(--red)','↓'],inconclusivo:['Inconclusivo','var(--steel2)','?']};
function photoRow(){const D=photoDates();const last=D[D.length-1];const gap=last?daysBetween(last,dk()):null;const E=evos();const ev=E[E.length-1];const v=ev&&VER[ev.j.veredito];
 const t=!D.length?'Tire as primeiras fotos do corpo':gap>=14?`Fotos do corpo: última há ${gap} dias`:ev&&v?`Fotos: ${v[0].toLowerCase()} (${fmtDY(ev.a)} → ${fmtDY(ev.b)})`:D.length>1?'Evoluí? Compare suas fotos':'Fotos do corpo em dia';
 const d=!D.length?'Frente, lado e costas. Viram a base para medir a evolução.':gap>=14?'Hora de tirar novas fotos para ver se está evoluindo.':ev&&v?esc(ev.j.frase||''):D.length>1?`${D.length} datas salvas. O coach diz se você evoluiu.`:'Na próxima série de fotos dá para comparar.';
 const go2=!D.length||gap>=14?`openReg({txt:'Fotos do corpo'})`:D.length>1?`push('evoFoto')`:`go('evolucao')`;
 return`<button class="panel" style="width:100%;text-align:left;margin-top:10px" onclick="${go2}"><div class="flex" style="gap:12px;align-items:center"><div style="width:38px;height:38px;flex:none;border-radius:10px;display:grid;place-items:center;background:var(--s2);color:${v?v[1]:'var(--steel2)'};font-weight:900">${v?v[2]:'◧'}</div><div class="grow" style="min-width:0"><div class="t" style="font-weight:750">${t}</div><div class="small mut" style="white-space:normal">${d}</div></div><span class="chev"></span></div></button>`}

/* encaixa no Hoje: status do treino logo depois da data; fotos depois do plano */
{const H=V.hoje;V.hoje=()=>{let h=H();
 h=h.replace(/(<div class="lead">[^<]*<\/div>)/,'$1'+trainCard());
 h=h.replace('<div class="sec"><h3>Semana</h3>',photoRow()+'<div class="sec"><h3>Semana</h3>');return h}}

/* Evolução: botão principal das fotos vira "Evoluí?" e mostra o último veredito */
{const E0=V.evolucao;V.evolucao=()=>{let h=E0();const E=evos(),ev=E[E.length-1],D=photoDates();
 h=h.replace(/<button class="btn sm" onclick="push\('avaliacao'\)"[^>]*>Avaliar com o coach<\/button>/,`<button class="btn sm" onclick="push('evoFoto')" ${D.length>1?'':'disabled'}>Evoluí? Avaliar</button>`);
 if(ev){const v=VER[ev.j.veredito]||VER.inconclusivo;h=h.replace('<div class="panel"><div class="between"><h3>Fotos do corpo</h3>',`<button class="panel" style="width:100%;text-align:left;margin-top:16px;border-color:${v[1]}" onclick="push('evoFoto')"><div class="between"><h3>Evolução nas fotos</h3><b style="color:${v[1]}">${v[2]} ${v[0]}</b></div><p class="small mut" style="margin:6px 0 0">${fmtDY(ev.a)} → ${fmtDY(ev.b)}. ${esc(ev.j.frase||'')}</p></button><div class="panel"><div class="between"><h3>Fotos do corpo</h3>`)}
 return h}}

/* ===== tela "Evoluí?" ===== */
let EVF={a:null,b:null},EVST=null;
function photosAt(k){const m={};Object.values(S.photos).filter(p=>p.date===k).sort(by('t')).forEach(p=>m[p.pose||'Foto']=p);return m}
function pesoPerto(k){const W=Object.values(S.body).filter(x=>x.peso&&x.date);if(!W.length)return null;W.sort((x,y)=>Math.abs(daysBetween(x.date,k))-Math.abs(daysBetween(y.date,k)));const w=W[0];return daysBetween(w.date,k)<=10?w:null}
V.evoFoto=()=>{const D=photoDates();if(D.length<2)return`${hdr('Evoluí?')}<div class="panel small mut">Você precisa de fotos em pelo menos duas datas. Fotos antigas valem: escolha a data em que foram tiradas.</div><button class="btn" style="margin-top:12px" onclick="openReg({txt:'Fotos do corpo'})">Adicionar fotos</button>`;
 const a=D.includes(EVF.a)?EVF.a:D[0],b=D.includes(EVF.b)?EVF.b:D[D.length-1];const A=photosAt(a),B=photosAt(b);
 const poses=[...new Set([...Object.keys(A),...Object.keys(B)])].sort((x,y)=>['Frente','Lado','Costas'].indexOf(x)-['Frente','Lado','Costas'].indexOf(y));
 const sv=evos().filter(r=>r.a===a&&r.b===b).pop();const busy=EVST&&EVST.st==='busy';const pa=pesoPerto(a),pb=pesoPerto(b);
 return`${hdr('Evoluí?')}<p class="small mut" style="margin:0 0 12px">O coach compara as fotos das duas datas, pose por pose, junto com peso, treino e dieta, e diz se houve evolução.</p>
 <div class="g2"><div class="field"><label>Antes</label><select onchange="EVF.a=this.value;render()">${D.map(x=>`<option ${x===a?'selected':''} value="${x}">${fmtDY(x)}</option>`).join('')}</select></div><div class="field"><label>Depois</label><select onchange="EVF.b=this.value;render()">${D.map(x=>`<option ${x===b?'selected':''} value="${x}">${fmtDY(x)}</option>`).join('')}</select></div></div>
 <p class="tiny mut" style="margin:0 0 10px">${daysBetween(a,b)} dias entre as datas${pa&&pb?` · peso ${fmtKg(pa.peso)} → ${fmtKg(pb.peso)} kg`:''}</p>
 ${poses.map(p=>`<div class="tiny mut" style="margin:10px 0 4px">${esc(p)}</div><div class="g2">${[A[p],B[p]].map(x=>x?`<img ${assetAttr(x.asset)} alt="${esc(p)}" style="width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:10px;background:#000">`:`<div class="drop" style="aspect-ratio:3/4;display:grid;place-items:center"><span class="tiny">sem foto</span></div>`).join('')}</div>`).join('')}
 <div id="evoout">${busy?`<div class="panel small" style="margin-top:14px"><span class="spin"></span> ${EVST.msg}</div>`:EVST&&EVST.st==='err'?`<div class="panel small" style="margin-top:14px;border-color:var(--red)">${EVST.msg}</div>`:sv?evoResult(sv):''}</div>
 <button class="btn ${sv?'ghost':'blue'}" style="margin-top:14px" onclick="runEvo('${a}','${b}')" ${aiOn()&&a!==b&&!busy?'':'disabled'}>${sv?'Avaliar de novo':'Evoluí? Avaliar com o coach'}</button>
 ${a===b?'<p class="tiny mut" style="text-align:center">Escolha duas datas diferentes.</p>':''}
 <p class="tiny mut" style="margin:12px 0 0">Para comparar melhor: mesma luz, mesma distância, de manhã em jejum, sem pump.</p>`};
function evoResult(r){const j=r.j,v=VER[j.veredito]||VER.inconclusivo;const M={melhorou:['↑','var(--grn)'],igual:['=','var(--steel2)'],piorou:['↓','var(--red)'],'sem base':['?','var(--steel2)']};
 return`<div class="panel" style="margin-top:14px;border-color:${v[1]}"><div class="flex" style="gap:12px;align-items:center"><div style="width:48px;height:48px;border-radius:50%;flex:none;display:grid;place-items:center;background:${v[1]};color:#111;font-size:24px;font-weight:900">${v[2]}</div><div><div style="font-size:20px;font-weight:850;color:${v[1]}">${v[0]}</div><div class="tiny mut">Confiança ${esc(j.confianca||'–')}${j.motivo_confianca?': '+esc(j.motivo_confianca):''}</div></div></div>
 <p style="margin:12px 0 0;font-weight:650">${esc(j.frase||'')}</p>${j.resumo?`<p class="small" style="margin:8px 0 0">${esc(j.resumo)}</p>`:''}</div>
 ${(j.regioes||[]).length?`<div class="sec"><h3>Região por região</h3></div><div class="rows">${j.regioes.map(x=>{const m=M[x.mudanca]||M['sem base'];return`<div class="row" style="align-items:flex-start"><b style="width:22px;flex:none;color:${m[1]};font-size:18px">${m[0]}</b><div class="grow"><div class="t">${esc(x.regiao)}</div><div class="d" style="white-space:normal">${esc(x.obs||'')}</div></div></div>`}).join('')}</div>`:''}
 ${j.cuidados?`<div class="panel small" style="margin-top:10px"><b>O que pode enganar:</b> ${esc(j.cuidados)}</div>`:''}
 ${(j.foco||[]).length?`<div class="sec"><h3>Foco das próximas 4 semanas</h3></div><div class="panel small">${j.foco.map(x=>`<p style="margin:0 0 6px">• ${esc(x)}</p>`).join('')}</div>`:''}
 ${j.dica_foto?`<p class="tiny mut" style="margin:8px 0 0">Próximas fotos: ${esc(j.dica_foto)}</p>`:''}`}
async function runEvo(a,b){if(EVST&&EVST.st==='busy')return;const set=(st,msg)=>{EVST={st,msg};const o=$('#evoout');if(o&&st==='busy')o.innerHTML=`<div class="panel small" style="margin-top:14px"><span class="spin"></span> ${msg}</div>`;else render()};
 set('busy','Carregando as fotos…');
 try{const A=photosAt(a),B=photosAt(b);const imgs=[],lab=[];
  for(const p of ['Frente','Lado','Costas',...Object.keys(A),...Object.keys(B)].filter((x,i,s)=>s.indexOf(x)===i)){for(const[k,M]of[[a,A],[b,B]]){if(M[p]){try{imgs.push(await assetBlob(M[p].asset));lab.push(`${p} em ${fmtDY(k)} (${k===a?'ANTES':'DEPOIS'})`)}catch(e){}}}}
  if(!imgs.length)throw{message:'Não consegui abrir as fotos. Confira a internet e tente de novo.'};
  const pa=pesoPerto(a),pb=pesoPerto(b);const tr=Object.values(S.logs).filter(l=>l.date>=a&&l.date<=b).length,cf=Object.values(S.cardio).filter(c=>c.date>=a&&c.date<=b);
  set('busy','O coach está comparando… a IA gratuita pode levar até 1 minuto. Deixe o app aberto.');
  const ask=()=>aiAsk(`Contexto (JSON): ${ctx(14)}
Entre ${a} e ${b} (${daysBetween(a,b)} dias): ${tr} treinos de musculação, ${cf.filter(c=>c.mod==='crossfit'||c.mod==='indoor').length} CrossFit/indoor, ${cf.filter(c=>c.mod!=='crossfit'&&c.mod!=='indoor').length} cardios. Peso perto de ${a}: ${pa?pa.peso+' kg':'sem registro'}; perto de ${b}: ${pb?pb.peso+' kg':'sem registro'}.

Tarefa: responder com honestidade se o atleta EVOLUIU fisicamente entre as duas datas, como um treinador experiente. As ${imgs.length} imagens estão nesta ordem: ${lab.map((l,i)=>(i+1)+') '+l).join('; ')}.
Compare pose com pose. Evolução = menos gordura (cintura, abdômen, flancos, coxas, rosto) e/ou mais músculo ou forma (ombros, peito, braços, costas, glúteo, pernas). Separe o que é mudança real do que pode ser luz, ângulo, distância, roupa ou pump. Se as fotos não permitem afirmar, diga "inconclusivo". Não diagnostique saúde.
Responda SOMENTE com JSON válido, frases curtas, em português:
{"veredito":"evoluiu|manteve|piorou|inconclusivo","frase":"1 frase direta respondendo se ele evoluiu","confianca":"alta|média|baixa","motivo_confianca":"curto","resumo":"2 a 3 frases","regioes":[{"regiao":"Cintura e abdômen","mudanca":"melhorou|igual|piorou|sem base","obs":"1 frase"}],"cuidados":"o que pode estar enganando nas fotos","foco":["3 ações práticas de treino e dieta para as próximas 4 semanas"],"dica_foto":"1 frase de como tirar as próximas"}
Inclua nas regiões, quando visíveis: cintura e abdômen, peito, ombros, braços, costas, glúteo, coxas, rosto.`,{images:imgs,tier:'complex',json:true});
  let t=await ask(),j=parseJSON(t);
  if(!j||!j.veredito){set('busy','A resposta veio incompleta. Tentando de novo…');t=await ask();j=parseJSON(t)}
  if(!j||!j.veredito)throw{message:'A IA respondeu fora do formato. Tente de novo daqui a pouco.'};
  const id=uid('R');S.reports[id]={id,t:Date.now(),kind:'evo',a,b,j};touch('reports/'+id);EVST=null;render()}
 catch(e){EVST={st:'err',msg:e&&e.code?esc(aiErr(e)):esc(e&&e.message||'Não deu certo. Tente de novo.')};render()}}

/* versão visível em Ajustes, para conferir se o app atualizou */
const APP_V='v41 · 29/12';
{const A0=V.ajustes;V.ajustes=()=>A0()+`<p class="tiny mut" style="text-align:center;margin:18px 0 8px">HardFit ${APP_V}</p>`}
