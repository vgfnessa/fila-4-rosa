// ===============================
// FILA DAS 4 ROSAS
// Parte 1
// ===============================

let participantes = [];

const MAX_FILA = 10;

const listaAdmin = document.getElementById("listaAdmin");
const filaPublica = document.getElementById("filaPublica");

const novoNome = document.getElementById("novoNome");
const btnAdicionar = document.getElementById("btnAdicionar");
const btnLimpar = document.getElementById("btnLimpar");

// ---------- SALVAR ----------

function salvar(){

localStorage.setItem(
"fila4rosas",
JSON.stringify(participantes)
);

}

// ---------- CARREGAR ----------

function carregar(){

const dados =
localStorage.getItem("fila4rosas");

if(dados){

participantes = JSON.parse(dados);

}

}

// ---------- ADICIONAR ----------

btnAdicionar.onclick = ()=>{

const nome =
novoNome.value.trim();

if(nome=="") return;

participantes.push({

id:Date.now(),

nome:nome,

rosas:0

});

novoNome.value="";

ordenar();

salvar();

renderizar();

};

// ---------- LIMPAR ----------

btnLimpar.onclick=()=>{

if(!confirm("Limpar toda a lista?"))
return;

participantes=[];

salvar();

renderizar();

};

// ---------- REMOVER ----------

function remover(id){

participantes=
participantes.filter(p=>p.id!=id);

salvar();

renderizar();

}

// ---------- ORDENAR ----------

function ordenar(){

participantes.sort((a,b)=>{

const ca=a.rosas>=4;
const cb=b.rosas>=4;

if(ca && !cb) return -1;

if(!ca && cb) return 1;

return 0;

});

}

// ---------- ROSAS ----------

function rosasTexto(qtd){

let txt="";

for(let i=0;i<4;i++){

txt+=
i<qtd
?"🌹"
:"⬜";

}

return txt;

}

// ===============================
// FILA DAS 4 ROSAS
// Parte 2
// ===============================

// ---------- MAIS ROSA ----------

function mais(id){

const p=participantes.find(x=>x.id==id);

if(!p) return;

if(p.rosas<4){

p.rosas++;

}

ordenar();

salvar();

renderizar();

}

// ---------- MENOS ROSA ----------

function menos(id){

const p=participantes.find(x=>x.id==id);

if(!p) return;

if(p.rosas>0){

p.rosas--;

}

ordenar();

salvar();

renderizar();

}

// ---------- STATUS ----------

function statusTexto(rosas){

if(rosas>=4){

return "✅";

}

return "⏳";

}

// ---------- RENDER ADMIN ----------

function renderAdmin(){

listaAdmin.innerHTML="";

participantes.forEach(p=>{

const tr=document.createElement("tr");

if(p.rosas>=4){

tr.classList.add("linhaCompleta");

}

tr.innerHTML=`

<td>${p.nome}</td>

<td>${rosasTexto(p.rosas)}</td>

<td>
<button
class="btnMais"
onclick="mais(${p.id})">
+
</button>
</td>

<td>
<button
class="btnMenos"
onclick="menos(${p.id})">
-
</button>
</td>

<td>${statusTexto(p.rosas)}</td>

<td>
<button
class="btnExcluir"
onclick="remover(${p.id})">
🗑
</button>
</td>

`;

listaAdmin.appendChild(tr);

});

}
// ===============================
// FILA DAS 4 ROSAS
// Parte 3
// ===============================

// ---------- RENDER OVERLAY ----------

function renderOverlay(){

filaPublica.innerHTML="";

for(let i=0;i<MAX_FILA;i++){

const p=participantes[i];

const item=document.createElement("div");

item.className="itemFila";

if(p){

if(p.rosas>=4){

item.classList.add("completo");

}

item.innerHTML=`

<div style="display:flex;align-items:center;width:100%;justify-content:space-between;">

<div>

<b>${i+1}. ${p.nome}</b>

</div>

<div class="rosas">

${rosasTexto(p.rosas)}

</div>

</div>

`;

}else{

item.innerHTML=`

<div style="opacity:.35">

<b>${i+1}.</b>

</div>

`;

}

filaPublica.appendChild(item);

}

}

// ---------- RENDER GERAL ----------

function renderizar(){

ordenar();

renderAdmin();

renderOverlay();

}

// ---------- ENTER ----------

novoNome.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

btnAdicionar.click();

}

});

// ---------- INICIAR ----------

carregar();

renderizar();