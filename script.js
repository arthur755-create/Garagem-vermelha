const IMG={hornet:"imagens/hornet.jpg",bmw:"imagens/bmw-s1000rr.jpg",africa:"imagens/africa-twin.jpg",twister:"imagens/cb-twister.jpg"};
const M=[
{id:"hornet",nome:"Honda Hornet",sub:"CB 600F",cat:"Naked",alt:"Honda Hornet vermelha com garfo dourado",txt:"Naked de quatro cilindros que gira alto, com som inconfundível e posição de pilotagem ereta.",
 f:[["Motor","4 cilindros em linha, 4 tempos, refrigerado a líquido"],["Cilindrada","599 cc"],["Potência","aprox. 102 cv a 12.000 rpm"],["Torque","aprox. 6,4 kgf·m a 10.500 rpm"],["Câmbio","6 marchas"],["Freios","Discos duplos na frente (ABS conforme versão)"],["Peso","aprox. 200 kg (em ordem de marcha)"],["Tanque","19 L"],["Altura do assento","aprox. 800 mm"]]},
{id:"bmw",nome:"BMW S1000RR",sub:"Edição 2025",cat:"Esportiva",alt:"BMW S1000RR cinza e preta",txt:"Superesportiva de pista liberada para a rua, com eletrônica completa e acerto fino de suspensão.",
 f:[["Motor","4 cilindros em linha, comando variável ShiftCam"],["Cilindrada","999 cc"],["Potência","aprox. 210 cv a 13.750 rpm"],["Torque","aprox. 11,5 kgf·m a 11.000 rpm"],["Câmbio","6 marchas com quickshifter"],["Freios","Discos duplos de 320 mm, ABS Pro"],["Peso","aprox. 197 kg (em ordem de marcha)"],["Tanque","16,5 L"],["Altura do assento","aprox. 824 mm"],["Eletrônica","Modos de pilotagem, controle de tração e de wheelie"]]},
{id:"africa",nome:"Honda Africa Twin",sub:"CRF1100L",cat:"Trail",alt:"Honda Africa Twin azul, branca e vermelha",txt:"Big trail para estrada e terra, com conforto para dois e autonomia de viagem longa.",
 f:[["Motor","2 cilindros em linha, 4 tempos, refrigerado a líquido"],["Cilindrada","1.084 cc"],["Potência","aprox. 102 cv a 7.500 rpm"],["Torque","aprox. 10,6 kgf·m a 6.250 rpm"],["Câmbio","6 marchas (DCT automático em versões)"],["Freios","Discos duplos na frente, ABS em curva"],["Peso","aprox. 226 kg (em ordem de marcha)"],["Tanque","18,8 L"],["Altura do assento","850 ou 870 mm (regulável)"],["Altura livre do solo","aprox. 204 mm"]]},
{id:"twister",nome:"Honda CB Twister",sub:"CB 300F",cat:"Naked",alt:"Honda CB Twister vermelha",txt:"Naked leve e econômica para a cidade, com baixa manutenção e fácil de pilotar.",
 f:[["Motor","1 cilindro, 4 tempos, refrigerado a ar e óleo"],["Cilindrada","293,5 cc"],["Potência","aprox. 25 cv (flex)"],["Torque","aprox. 2,8 kgf·m"],["Câmbio","6 marchas"],["Freios","Disco na frente e atrás, ABS"],["Peso","aprox. 148 kg (em ordem de marcha)"],["Tanque","14,1 L"],["Altura do assento","aprox. 790 mm"]]}
];
const $=s=>document.querySelector(s);
$("#slides").innerHTML=M.map((m,i)=>`<article class="slide" aria-label="${i+1} de ${M.length}"><div class="txt"><h1>${m.nome}<span>${m.sub}</span></h1><p>${m.txt}</p><a class="btn" href="#c-${m.id}">Ver ficha técnica</a></div><div class="ph"><img src="${IMG[m.id]}" alt="${m.alt}"></div></article>`).join("");
const S=[...document.querySelectorAll(".slide")];let cur=0;
$("#dots").innerHTML=M.map((m,i)=>`<button type="button" aria-label="Ir para ${m.nome}"></button>`).join("");
const D=[...document.querySelectorAll("#dots button")];
function go(n){cur=(n+M.length)%M.length;S.forEach((s,i)=>s.classList.toggle("on",i===cur));D.forEach((d,i)=>d.setAttribute("aria-current",i===cur))}
D.forEach((d,i)=>d.onclick=()=>go(i));$("#prev").onclick=()=>go(cur-1);$("#next").onclick=()=>go(cur+1);go(0);
const cats=["Todas",...new Set(M.map(m=>m.cat))];let sel="Todas";
function draw(){
 $("#tabs").innerHTML=cats.map(c=>`<button role="tab" type="button" aria-selected="${c===sel}">${c}</button>`).join("");
 [...document.querySelectorAll("[role=tab]")].forEach(b=>b.onclick=()=>{sel=b.textContent;draw()});
 $("#cards").innerHTML=M.filter(m=>sel==="Todas"||m.cat===sel).map(m=>`<article class="card" id="c-${m.id}"><img src="${IMG[m.id]}" alt="${m.alt}" loading="lazy"><div class="b"><span class="tag">${m.cat}</span><h3>${m.nome} ${m.sub}</h3><dl>${m.f.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join("")}<div><dt>Ano, km e preço</dt><dd>Sob consulta</dd></div></dl><a class="btn" href="#contato" data-m="${m.id}">Tenho interesse</a></div></article>`).join("");
 document.querySelectorAll("[data-m]").forEach(a=>a.onclick=()=>{$("#fmoto").value=a.dataset.m});
}
draw();
$("#fmoto").innerHTML=M.map(m=>`<option value="${m.id}">${m.nome} ${m.sub}</option>`).join("");
$("#form").onsubmit=e=>{e.preventDefault();const f=e.target;if(!f.nome.value.trim()||!f.email.value.includes("@")){$("#fok").textContent="Preencha seu nome e um e-mail válido.";return}$("#fok").textContent="Mensagem pronta, "+f.nome.value.trim()+". Este site de demonstração não envia dados.";};
const root=document.documentElement,L=$("#login"),A=$("#a11y");
$("#openLogin").onclick=()=>L.showModal();$("#openA11y").onclick=()=>A.showModal();
document.querySelectorAll(".close").forEach(b=>b.onclick=()=>b.closest("dialog").close());
$("#lform").onsubmit=e=>{e.preventDefault();$("#lok").textContent="Login de demonstração: nenhuma conta é criada."};
document.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>root.dataset.theme=b.dataset.t);
let fs=100;$("#fplus").onclick=()=>{fs=Math.min(150,fs+10);root.style.setProperty("--fs",fs+"%")};$("#fminus").onclick=()=>{fs=Math.max(80,fs-10);root.style.setProperty("--fs",fs+"%")};
$("#hc").onclick=()=>{root.dataset.contrast=root.dataset.contrast==="high"?"":"high"};
