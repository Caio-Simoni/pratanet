/* Base de todas as telas: topo, menu, WhatsApp, horário ao vivo, títulos, entradas, vídeo e o quiz. */
window.PRONTO=1;
const D=window.PRATA,H=document.documentElement,BASE=document.body.dataset.base;
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const QUIETO=matchMedia("(prefers-reduced-motion: reduce)").matches,CEL=matchMedia("(max-width:900px)"),MOUSE=matchMedia("(hover:hover) and (pointer:fine)").matches;
const NATAL=Date.now()<Date.parse(D.natal.fim),PL=Object.fromEntries(D.planos.map(p=>[p.id,p]));
const reais=v=>v.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
const ico=n=>`<svg class="i${n==="zap"||n==="play"?" i--f":""}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const preco=v=>{const[a,b]=reais(v).split(",");return`<span class="preco num"><small>R$</small><span data-int>${a}</span><span class="dir"><b>,${b}</b><i>/mês</i></span></span>`};
const wa=(q,t)=>`https://wa.me/${D.contato[q]}?text=${encodeURIComponent(t)}`;
const guarda={ler(k){try{return localStorage.getItem(k)}catch(e){return null}},por(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
gsap.registerPlugin(ScrollTrigger);gsap.defaults({ease:"expo.out",duration:1});
const conta=(el,de,ate,f=v=>Math.round(v).toLocaleString("pt-BR"),d=.9)=>{if(QUIETO){el.textContent=f(ate);return}const o={v:de};return gsap.to(o,{v:ate,duration:d,ease:"power3.out",overwrite:true,onUpdate:()=>el.textContent=f(o.v)})};
const visivel=(el,f,m="0px")=>new IntersectionObserver(([e])=>f(e.isIntersecting),{rootMargin:m}).observe(el);
/* pausar movimento: vale no site todo e fica lembrado. Os lacos de script perguntam por PARADO */
let PARADO=guarda.ler("parado")==="1";
const pintaPausa=()=>{H.classList.toggle("parado",PARADO);$$(".pausa").forEach(b=>{b.setAttribute("aria-pressed",PARADO);b.textContent=PARADO?"Voltar o movimento":"Pausar movimento"})};
$$(".pausa").forEach(b=>{if(QUIETO){b.hidden=true;return}b.hidden=false;b.addEventListener("click",()=>{PARADO=!PARADO;guarda.por("parado",PARADO?"1":"0");pintaPausa()})});pintaPausa();
/* de onde partiu o clique: a tela nova abre em círculo dali */
addEventListener("click",e=>{const a=e.target.closest("a[href]");if(a&&a.origin===location.origin&&e.clientX)try{sessionStorage.setItem("clique",JSON.stringify([e.clientX,e.clientY]))}catch(_){}},true);
/* cidade escolhida vale para o site todo */
let cidade=guarda.ler("cidade")==="pr"?"pr":"sm";const naCidade=[];
$$("[data-cidade].seg,[data-cidade][role=radiogroup]").forEach(s=>{s.innerHTML=[["sm","São Manuel"],["pr","Pratânia"]].map(([k,n])=>`<button role="radio" data-c="${k}">${n}</button>`).join("");
  const pinta=()=>$$("button",s).forEach(b=>{const o=b.dataset.c===cidade;b.setAttribute("aria-checked",o);b.tabIndex=o?0:-1});pinta();naCidade.push(pinta);
  s.addEventListener("click",e=>{const b=e.target.closest("button");if(b)mudaCidade(b.dataset.c)});
  s.addEventListener("keydown",e=>{if(/Arrow/.test(e.key)){e.preventDefault();mudaCidade(cidade==="sm"?"pr":"sm");$("[aria-checked=true]",s).focus()}})});
function mudaCidade(c){cidade=c;guarda.por("cidade",c);naCidade.forEach(f=>f())}
const vel=p=>D.velocidade[p.tipo][cidade];
/* topo */
const topo=$(".topo"),fio=$(".fio");let ult=scrollY;
const rola=()=>{const y=scrollY,m=H.scrollHeight-innerHeight;fio.style.transform=`scaleX(${m>0?y/m:0})`;if(!menuAberto){if(y>ult+5&&y>500)topo.classList.add("some");else if(y<ult-5||y<500)topo.classList.remove("some")}ult=y};let menuAberto=false;
addEventListener("scroll",rola,{passive:true});rola();
const nav=$(".topo__nav"),mk=$(".topo__m");
if(MOUSE){const vai=a=>{$$("a",nav).forEach(x=>x.classList.toggle("na",x===a));if(!a){mk.style.opacity=0;return}if(mk.style.opacity!=="1"){mk.style.transition="opacity .3s"}else mk.style.transition="";mk.style.width=a.offsetWidth+"px";mk.style.transform=`translateX(${a.offsetLeft}px)`;requestAnimationFrame(()=>{mk.style.opacity=1})};
  nav.addEventListener("mouseover",e=>{const a=e.target.closest("a");a&&vai(a)});nav.addEventListener("mouseleave",()=>vai(null))}
/* menu do celular */
const menu=$("#menu"),bg=$(".topo__bg");
const abreMenu=a=>{menuAberto=a;bg.setAttribute("aria-expanded",a);menu.hidden=false;document.body.style.overflow=a?"hidden":"";
  const r=bg.getBoundingClientRect(),c=`${r.left+r.width/2}px ${r.top+r.height/2}px`,f=[`circle(0px at ${c})`,`circle(150vmax at ${c})`];
  if(QUIETO||!menu.animate){menu.hidden=!a;return}const an=menu.animate({clipPath:a?f:f.reverse()},{duration:a?700:420,easing:"cubic-bezier(.6,0,.2,1)",fill:"both"});
  if(a){gsap.fromTo("#menu nav a",{y:44,opacity:0},{y:0,opacity:1,stagger:.045,delay:.14,duration:.8});$("a",menu).focus({preventScroll:true})}else an.onfinish=()=>{menu.hidden=true;an.cancel()}};
bg.addEventListener("click",()=>abreMenu(!menuAberto));
/* WhatsApp */
const zb=$(".zap__b"),zm=$("#zapm"),zt=$("[data-zapm]");
const abreZap=a=>{zm.hidden=!a;zb.setAttribute("aria-expanded",a)};zb.addEventListener("click",()=>abreZap(zm.hidden));
zt.addEventListener("click",()=>folha("Falar no WhatsApp",`<div class="zap__m" style="position:static;width:100%;box-shadow:none;animation:none">${zm.innerHTML}</div>`));
document.addEventListener("click",e=>{if(!zm.hidden&&!e.target.closest(".zap"))abreZap(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"){if(menuAberto){abreMenu(false);bg.focus()}if(!zm.hidden){abreZap(false);zb.focus()}}});
/* aberto agora? sempre no horário de Brasília */
function agora(){const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23",weekday:"short"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  return{data:`${p.year}-${p.month}-${p.day}`,h:+p.hour+p.minute/60,dia:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday)}}
const tipoDia=(data,dia)=>dia===0||dia===6||D.horario.feriados.includes(data)?"fds":"semana";
const hh=h=>Math.floor(h)+"h"+(h%1?String(Math.round(h%1*60)).padStart(2,"0"):"");
function vivo(k){const n=agora(),f=D.horario[k][tipoDia(n.data,n.dia)];if(f&&n.h>=f[0]&&n.h<f[1])return[true,`Aberto agora, até ${hh(f[1])}`];
  if(f&&n.h<f[0])return[false,`Abre hoje às ${hh(f[0])}`];
  for(let i=1;i<9;i++){const d=new Date(Date.parse(n.data+"T12:00:00Z")+i*864e5),g=D.horario[k][tipoDia(d.toISOString().slice(0,10),d.getUTCDay())];if(g)return[false,`Abre ${i===1?"amanhã":["domingo","segunda","terça","quarta","quinta","sexta","sábado"][d.getUTCDay()]} às ${hh(g[0])}`]}return[false,"Fechado"]}
const pintaVivo=()=>$$("[data-vivo]").forEach(e=>{const[a,t]=vivo(e.dataset.vivo);e.classList.toggle("fechado",!a);e.textContent=(e.dataset.vivo==="loja"?"Loja: ":"Atendimento: ")+t[0].toLowerCase()+t.slice(1)});pintaVivo();setInterval(pintaVivo,30000);
/* títulos sobem palavra por palavra; blocos sobem em cascata */
const parte=el=>{const anda=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/([ \n\t]+)/).forEach(t=>{if(!t)return;if(/^[ \n\t]+$/.test(t)){f.append(" ");return}const s=document.createElement("span");s.className="pl";const i=document.createElement("span");i.textContent=t;s.append(i);f.append(s)});c.replaceWith(f)}else if(c.classList?.contains("marca")){}else if(c.nodeType===1)anda(c)});anda(el)};
$$("[data-tit]").forEach(el=>{if(QUIETO)return;parte(el);const ps=$$(".pl>span",el),m=$(".marca",el),ja=el.dataset.tit==="ja";
  const vai=()=>{el.classList.add("ok");gsap.from(ps,{yPercent:115,rotate:5,duration:1.15,stagger:.055,delay:ja?.12:0});if(m)gsap.from(m,{scale:.4,rotate:14,opacity:0,duration:1.1,delay:.5,ease:"back.out(2)"})};
  ja?vai():ScrollTrigger.create({trigger:el,start:"top 88%",once:true,onEnter:vai})});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("ok");io.unobserve(e.target);setTimeout(()=>{e.target.removeAttribute("data-sobe");e.target.classList.remove("ok")},1500)}}),{rootMargin:"0px 0px -9% 0px"});$$("[data-sobe]").forEach(e=>io.observe(e));
if(!QUIETO)$$("[data-px]").forEach(e=>gsap.fromTo(e,{y:-e.dataset.px},{y:+e.dataset.px,ease:"none",scrollTrigger:{trigger:e.parentElement,start:"top bottom",end:"bottom top",scrub:.6}}));
/* janela única: quiz, vídeo e WhatsApp do celular */
const dlg=$("dialog.qz");
function folha(t,h,barra=0,feito=0){dlg.innerHTML=`<div class="qz__t"><p>${t}</p><button class="qz__x" aria-label="Fechar">${ico("x")}</button>${barra?`<div class="qz__b" aria-hidden="true">${Array.from({length:barra},(_,i)=>`<i class="${i<feito?"ok":""}"></i>`).join("")}</div>`:""}</div><div class="qz__c">${h}</div>`;if(!dlg.open)dlg.showModal();$(".qz__x",dlg).onclick=()=>dlg.close()}
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener("close",()=>{dlg.innerHTML=""});
document.addEventListener("click",e=>{const v=e.target.closest("[data-video]");if(v){e.preventDefault();const alto=v.dataset.forma==="alto";folha($(".t3",v)?.textContent||"Fala, cliente!",`<iframe style="width:100%;aspect-ratio:16/9;border:0;border-radius:20px;background:#000" src="https://www.youtube-nocookie.com/embed/${v.dataset.video}?autoplay=1&rel=0" title="Vídeo da Pratanet" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`);$(".qz__c",dlg).style.minHeight="0"}
  if(e.target.closest("[data-quiz]")){e.preventDefault();if(menuAberto)abreMenu(false);abreZap(false);quiz()}});
/* quiz: a regra fica toda em indica() */
const PERG=[["Quem mora aí?",[["Só eu","um"],["Um casal","dois"],["Família com criança","urso"],["Casa cheia","casa"]]],["O que mais acontece na internet?",[["Filmes e séries","tv"],["Jogos online","jogo"],["Desenho para as crianças","urso"],["Trabalho e estudo","note"]]],["Quantos apps você quer já no plano?",[["Um já resolve","grade"],["Dois ou três","tv"],["Quanto mais, melhor","presente"]]]];
function indica([a,b,c]){if(c===2)return["plus","São 2 apps Premium e 2 Standard, o plano com mais coisa dentro."];if(c===1)return["confort","Um app Premium e dois Standard dão conta da casa toda sem pesar."];
  if(b===1)return["gamer","O ExitLag vem junto e melhora a rota até o servidor do jogo."];if(b===2)return["kids","O PlayKids já vem no plano, com desenho e brincadeira para a criançada."];return["essence","Fibra na velocidade mais alta da sua cidade e 1 app Premium à sua escolha."]}
function quiz(r=[]){const i=r.length;if(i<3){const[q,os]=PERG[i];folha(q,`<div class="qz__o">${os.map(([t,n])=>`<button>${ico(n)}${t}</button>`).join("")}</div>${i?`<button class="volta" style="margin-top:22px">${ico("volta")} Voltar</button>`:""}`,3,i);
    $$(".qz__o button",dlg).forEach((b,k)=>b.onclick=()=>quiz([...r,k]));const v=$(".volta",dlg);if(v)v.onclick=()=>quiz(r.slice(0,-1));if(!QUIETO)gsap.from($$(".qz__o button",dlg),{y:26,opacity:0,stagger:.05,duration:.7,clearProps:"all"});$(".qz__o button",dlg).focus({preventScroll:true});return}
  const[id,pq]=indica(r),p=PL[id],nt=NATAL&&id==="essence";
  folha("Eu iria de "+p.nome,`<div class="qz__r" style="--cor:${p.cor}"><div>${preco(nt?D.natal.preco:p.preco)}</div><p style="font-size:1.1rem">${pq}${nt?` Neste Natal, esse valor vale nos 3 primeiros meses; depois, R$ ${reais(D.natal.depois)}.`:""}</p>${r[0]===3||r[0]===2?`<p style="background:#fff;border-radius:18px;padding:16px 18px"><b>Dica:</b> casa grande ou com muita parede pede o <a class="lk" href="${BASE}servicos/#mesh">PrataMesh</a>, que leva o Wi-Fi até o último quarto.</p>`:""}<div class="acoes"><a class="bt bt--v" href="${BASE}assine/?plano=${nt?"natal":id}">Assinar esse ${ico("seta")}</a><a class="bt bt--t" href="${BASE}planos/?p=${id}">Ver detalhes</a></div><button class="volta" style="justify-self:start">${ico("volta")} Refazer</button></div>`,3,3);
  $(".volta",dlg).onclick=()=>quiz();const n=$("[data-int]",dlg);conta(n,0,parseInt(n.textContent))}
const mascara=i=>i.addEventListener("input",()=>{const n=i.value.replace(/\D/g,"").slice(0,11);i.value=n.length>7?`(${n.slice(0,2)}) ${n.slice(2,n.length-4)}-${n.slice(-4)}`:n.length>2?`(${n.slice(0,2)}) ${n.slice(2)}`:n});
document.addEventListener("input",e=>e.target.closest(".cp.ruim")?.classList.remove("ruim"));
const falta=(f,reg)=>{let pri;$$(".cp",f).forEach(c=>c.classList.remove("ruim"));for(const k in reg){const i=f.elements[k];if(!reg[k](i.value.trim())){i.closest(".cp").classList.add("ruim");i.setAttribute("aria-invalid","true");pri=pri||i}else i.removeAttribute("aria-invalid")}pri?.focus();return!pri};
addEventListener("load",()=>ScrollTrigger.refresh());
