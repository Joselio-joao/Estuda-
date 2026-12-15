"use strict";
const content=document.getElementById("content");
const pageTitle=document.getElementById("current-page");
const toast=document.getElementById("toast");
const labels={inicio:"Início",explorar:"Explorar",comunidades:"Comunidades",criar:"Criar",aprender:"Aprender",biblioteca:"Biblioteca",mensagens:"Mensagens",progresso:"Progresso",perfil:"Perfil",definicoes:"Definições"};
const views={
explorar:["Explorar","Descobre estados, publicações e vídeos da comunidade.","<section class=\"explore-hub\"><div class=\"explore-intro\"><p class=\"eyebrow\">ESTUDA+ · COMUNIDADE</p><h2>Descobre o que está a acontecer.</h2><p>Estados, publicações, fotografias, vídeos e conversas da comunidade académica.</p></div><section class=\"explore-social\">\n\n  <section class=\"social-strip\" aria-label=\"Estados recentes\">\n    <div class=\"social-strip-heading\"><div><h2>Estados</h2><p>O que a comunidade partilha hoje.</p></div></div>\n    <div class=\"stories-rail\" aria-label=\"Estados em sequência\">\n      <button class=\"story-item story-create\" type=\"button\" data-open-story=\"O teu estado\"><span class=\"story-ring\"><span class=\"avatar\">+</span></span><strong>O teu estado</strong></button>\n      <button class=\"story-item\" type=\"button\" data-open-story=\"Ana Paula\"><span class=\"story-ring\"><span class=\"avatar\">AP</span></span><strong>Ana Paula</strong><small>Estudante</small></button>\n      <button class=\"story-item\" type=\"button\" data-open-story=\"Ciência & Engenharia\"><span class=\"story-ring group\"><span class=\"avatar\">CE</span></span><strong>Ciência & Engenharia</strong><small>Comunidade</small></button>\n      <button class=\"story-item\" type=\"button\" data-open-story=\"Liceu Eiffel\"><span class=\"story-ring\"><span class=\"avatar\">LE</span></span><strong>Liceu Eiffel</strong><small>Instituição</small></button>\n      <button class=\"story-item\" type=\"button\" data-open-story=\"Mariana Costa\"><span class=\"story-ring\"><span class=\"avatar\">MC</span></span><strong>Mariana Costa</strong><small>Estudante</small></button>\n      <button class=\"story-item\" type=\"button\" data-open-story=\"Clube de Ciências\"><span class=\"story-ring group\"><span class=\"avatar\">CC</span></span><strong>Clube de Ciências</strong><small>Grupo</small></button>\n    </div>\n  </section>\n  <section class=\"composer\" aria-label=\"Criar publicação\">\n    <div class=\"composer-top\"><span class=\"avatar\">EJ</span><input id=\"post-input\" maxlength=\"600\" placeholder=\"O que estás a aprender hoje?\" aria-label=\"Texto da publicação\"></div>\n    <div class=\"composer-meta\"><label for=\"post-identity\">Publicar como</label><select id=\"post-identity\"><option value=\"profile\">O teu perfil</option><option value=\"group\">Grupo · Ciência & Engenharia</option><option value=\"page\">Página · Liceu Eiffel</option></select><label for=\"post-subject\">Disciplina</label><select id=\"post-subject\"><option value=\"Geral\">Geral</option><option>Matemática</option><option>Física</option><option>Química</option><option>Biologia</option><option>Informática</option><option>História</option><option>Português</option></select></div>\n    <div class=\"composer-bottom\"><span>Partilha uma dúvida, descoberta ou resumo.</span><button class=\"button primary small\" id=\"publish-post\" type=\"button\">Publicar</button></div>\n    <div class=\"composer-media-actions\" aria-label=\"Adicionar conteúdo multimédia\">\n      <label class=\"media-choice\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"8.5\" cy=\"9\" r=\"1.5\"/><path d=\"m21 15-5-5L5 20\"/></svg> Fotografia <input id=\"photo-upload\" type=\"file\" accept=\"image/jpeg,image/png,image/webp,image/gif\"></label>\n      <label class=\"media-choice\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"m10 8 6 4-6 4z\"/></svg> Reel <input id=\"reel-upload\" type=\"file\" accept=\"video/mp4,video/webm,video/quicktime\"></label>\n      <span id=\"media-selection-status\" class=\"media-selection-status\" aria-live=\"polite\">Imagem até 5 MB · vídeo até 20 MB</span>\n    </div>\n    <div id=\"media-preview\" class=\"media-preview\" hidden></div>\n  </section>\n  <section class=\"reels-section\" aria-label=\"Reels da comunidade\">\n    <div class=\"social-strip-heading\"><div><h2>Reels</h2><p>Vídeos curtos para aprender e partilhar.</p></div><span class=\"rail-hint\">Desliza para explorar</span></div>\n    <div class=\"reels-rail\">\n      <button class=\"reel-tile\" type=\"button\" data-open-reel=\"Decomposição de forças\" data-reel-author=\"João Luís\" data-reel-kind=\"Estudante\"><span class=\"reel-art reel-art-physics\"><small>FÍSICA · 30 SEG</small><strong>DECOMPOSIÇÃO<br>DE FORÇAS</strong><i>▶</i></span><span class=\"reel-tile-meta\"><strong>João Luís</strong><small>Explicação rápida</small></span></button>\n      <button class=\"reel-tile\" type=\"button\" data-open-reel=\"Três passos para estudar melhor\" data-reel-author=\"Sobre Processos\" data-reel-kind=\"Página\"><span class=\"reel-art reel-art-study\"><small>MÉTODO DE ESTUDO</small><strong>APRENDER<br>FAZENDO</strong><i>▶</i></span><span class=\"reel-tile-meta\"><strong>Sobre Processos</strong><small>Organização e prática</small></span></button>\n      <button class=\"reel-tile\" type=\"button\" data-open-reel=\"Experiência de biologia\" data-reel-author=\"Clube de Ciências\" data-reel-kind=\"Grupo\"><span class=\"reel-art reel-art-bio\"><small>BIOLOGIA</small><strong>OBSERVAR<br>PARA ENTENDER</strong><i>▶</i></span><span class=\"reel-tile-meta\"><strong>Clube de Ciências</strong><small>Experiência demonstrativa</small></span></button>\n      <button class=\"reel-tile\" type=\"button\" data-open-reel=\"Desafio de matemática\" data-reel-author=\"Matemática · 12.º ano\" data-reel-kind=\"Comunidade\"><span class=\"reel-art reel-art-math\"><small>DESAFIO DA SEMANA</small><strong>RESOLVE<br>COM LÓGICA</strong><i>▶</i></span><span class=\"reel-tile-meta\"><strong>Matemática · 12.º ano</strong><small>Desafio comunitário</small></span></button>\n    </div>\n  </section>\n  <div class=\"feed-toolbar\" role=\"group\" aria-label=\"Filtrar publicações\">\n    <button type=\"button\" class=\"feed-filter active\" data-feed-filter=\"all\" aria-pressed=\"true\">Para ti</button>\n    <button type=\"button\" class=\"feed-filter\" data-feed-filter=\"following\" aria-pressed=\"false\">A seguir</button>\n    <button type=\"button\" class=\"feed-filter\" data-feed-filter=\"school\" aria-pressed=\"false\">Escola</button>\n    <button type=\"button\" class=\"feed-filter\" data-feed-filter=\"question\" aria-pressed=\"false\">Perguntas</button>\n    <button type=\"button\" class=\"feed-filter\" data-feed-filter=\"photo\" aria-pressed=\"false\">Fotografias</button>\n    <button type=\"button\" class=\"feed-filter\" data-feed-filter=\"reel\" aria-pressed=\"false\">Reels</button>\n  </div>\n  <div class=\"feed\" id=\"feed\" aria-live=\"polite\">\n    <article class=\"post\" data-feed-type=\"question\"><div class=\"post-author\"><span class=\"avatar\">AP</span><div><strong>Ana Paula</strong><small>Estudante · há 18 min</small></div></div><p>Estou a rever as leis de Newton. Que métodos usam para relacionar a teoria com exercícios práticos?</p><div class=\"post-footer\"><span>Física · 12.º ano</span><button type=\"button\" data-action=\"like\" aria-pressed=\"false\">♡ Gostar</button></div></article>\n    <article class=\"post post-with-media\" data-feed-type=\"photo\"><div class=\"post-author\"><span class=\"avatar\">MC</span><div><strong>Mariana Costa</strong><small>Estudante · há 32 min</small></div></div><p>Resumo visual das fases da mitose para rever antes da avaliação.</p><div class=\"feed-photo-example\" role=\"img\" aria-label=\"Exemplo ilustrativo de fotografia educativa com esquema de biologia\"><div class=\"photo-sheet\"><span>BIOLOGIA</span><strong>MITOSE</strong><div class=\"cell-sequence\"><i></i><i></i><i></i><i></i></div><small>Divisão celular · resumo de estudo</small></div></div><div class=\"post-footer\"><span>Biologia · 12.º ano</span><button type=\"button\" data-action=\"like\" aria-pressed=\"false\">♡ Gostar</button></div></article>\n    <article class=\"post post-with-media\" data-feed-type=\"reel\"><div class=\"post-author\"><span class=\"avatar\">JL</span><div><strong>João Luís</strong><small>Estudante · há 45 min</small></div></div><p>Uma explicação rápida sobre a decomposição de forças.</p><div class=\"feed-reel-example\" role=\"img\" aria-label=\"Exemplo ilustrativo de Reel educativo em formato vertical\"><div class=\"reel-frame\"><span class=\"reel-kicker\">FÍSICA EM 30 SEGUNDOS</span><strong>DECOMPOSIÇÃO<br>DE FORÇAS</strong><span class=\"reel-play\" aria-hidden=\"true\">▶</span><small>CONCEITO · EXEMPLO · REVISÃO</small></div><span class=\"reel-duration\">0:30</span></div><div class=\"post-footer\"><span>Física · Reel</span><button type=\"button\" data-action=\"like\" aria-pressed=\"false\">♡ Gostar</button></div></article>\n    <article class=\"post\" data-feed-type=\"following\"><div class=\"post-author\"><span class=\"avatar\">CE</span><div><button class=\"group-name-link\" type=\"button\" data-view=\"comunidades\">Ciência & Engenharia</button><small>Comunidade · há 1 h</small></div></div><p>Esta semana vamos partilhar recursos de matemática, física e tecnologia para preparar os próximos desafios.</p><div class=\"post-footer\"><span>Ciência · Comunidade</span><button class=\"post-community-action\" type=\"button\" data-view=\"comunidades\" aria-label=\"Abrir comunidade\" title=\"Abrir comunidade\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 12h14M13 6l6 6-6 6\"></path></svg></button></div></article>\n  </div>\n  <p id=\"feed-empty\" class=\"feed-empty\" hidden>Não há publicações nesta categoria por enquanto.</p>\n</section></section>",
criar:["Criar publicação","Partilha uma pergunta, descoberta ou ideia com a comunidade.","<article class='post'><label for='new-post-content'><strong>O que gostarias de partilhar?</strong></label><textarea id='new-post-content' rows='5' placeholder='Escreve a tua publicação...'></textarea><button class='button primary' data-action='publish-draft'>Publicar na comunidade</button><p class='feedback'>A publicação ficará guardada neste dispositivo.</p></article>"],
comunidades:["Aprender em conjunto","Encontra grupos de estudo e participa em comunidades.","<div class='simple-list'><article class='post'><strong>Matemática · 12.º ano</strong><p>Exercícios, dúvidas e preparação para avaliações.</p><button class='button primary small' data-action='join'>Participar</button></article><article class='post'><strong>Ciência & Engenharia</strong><p>Projectos, investigação e tecnologia.</p><button class='button primary small' data-action='join'>Participar</button></article><article class='post'><strong>Preparação universitária</strong><p>Orientação para candidaturas e vida académica.</p><button class='button primary small' data-action='join'>Participar</button></article></div>"],
aprender:["Professor IA","Um espaço para organizar dúvidas e preparar o estudo.","<article class='post'><strong>O que queres compreender?</strong><p>Escreve um tema ou uma pergunta. Esta versão inicial ainda não está ligada a um serviço de inteligência artificial.</p><textarea id='ai-question' placeholder='Ex.: Explica a segunda lei de Newton...' rows='4'></textarea><button class='button primary' data-action='ask-ai'>Preparar pergunta</button><p id='ai-feedback' class='feedback'></p></article>"],
biblioteca:["Biblioteca","Materiais organizados por disciplina, com origem e disponibilidade identificadas.","<section class='library-workspace' aria-label='Catálogo da biblioteca'><div class='library-toolbar'><label for='library-filter'>Disciplina</label><select id='library-filter'><option value='all'>Todas as disciplinas</option></select></div><div id='library-status' class='library-status' role='status' aria-live='polite'>A preparar a biblioteca…</div><div id='library-list' class='library-list'></div></section>"],
mensagens:["Mensagens","Em breve poderás organizar conversas com colegas e comunidades.","<article class='post'><strong>As mensagens estão a ser preparadas.</strong><p>Esta versão inicial ainda não inclui envio de mensagens entre utilizadores.</p></article>"],
progresso:["O teu progresso","Planeia sessões, acompanha tarefas e mantém o teu percurso organizado.","<section class='study-workspace' aria-label='Plano de estudo'><div class='study-summary'><div><span class='muted'>Tarefas registadas</span><strong id='study-total'>0</strong></div><div><span class='muted'>Em curso</span><strong id='study-active'>0</strong></div><div><span class='muted'>Concluídas</span><strong id='study-done'>0</strong></div></div><form id='study-task-form' class='study-form'><h2>Adicionar tarefa</h2><label>O que precisas de estudar?<input id='study-title' name='title' maxlength='120' required placeholder='Ex.: Rever funções matemáticas'></label><div class='study-fields'><label>Disciplina<input id='study-subject' name='subject' maxlength='60' placeholder='Ex.: Matemática'></label><label>Data prevista<input id='study-due' name='due' type='date'></label><label>Prioridade<select id='study-priority' name='priority'><option value='normal'>Normal</option><option value='high'>Alta</option></select></label></div><button class='button primary' type='submit'>Guardar tarefa</button><p class='feedback'>Os registos ficam guardados apenas neste dispositivo.</p></form><div class='study-list-head'><div><h2>O teu plano</h2><p class='muted'>Atualiza o estado à medida que avanças.</p></div><div class='study-tools'><label class='study-filter'>Mostrar<select id='study-filter'><option value='all'>Todas</option><option value='todo'>Por começar</option><option value='doing'>Em curso</option><option value='done'>Concluídas</option></select></label><button class='button subtle small' type='button' data-action='study-export'>Exportar</button></div></div><div id='study-task-list' class='study-task-list' aria-live='polite'><p class='empty-study'>Ainda não adicionaste tarefas ao teu plano.</p></div></section>"],
perfil:["O teu perfil","A tua identidade académica no Estuda+.","<article class='post profile-card'><span class='avatar large'>EJ</span><div><strong>Estudante Estuda+</strong><p>Perfil de demonstração · Angola</p></div><p>Este perfil é local e demonstrativo. A criação de contas será implementada numa fase posterior.</p></article>"],
definicoes:["Definições","Preferências básicas desta demonstração.","<article class='post'><strong>Versão inicial</strong><p>Os dados de demonstração ficam guardados apenas neste dispositivo. Ainda não existe uma conta ou sincronização online.</p><button class='button subtle' data-action='clear'>Limpar publicações locais</button></article>"]
};
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(notify.timeout);notify.timeout=setTimeout(()=>toast.classList.remove("show"),2300)}
function readJSON(key,fallback){try{const raw=localStorage.getItem(key);return raw===null?fallback:JSON.parse(raw)}catch{return fallback}}
function writeJSON(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{notify("Não foi possível guardar neste dispositivo.");return false}}
function readValue(key,fallback=""){try{const value=localStorage.getItem(key);return value===null?fallback:value}catch{return fallback}}
function writeValue(key,value){try{localStorage.setItem(key,String(value));return true}catch{notify("Não foi possível guardar neste dispositivo.");return false}}
function removeValue(key){try{localStorage.removeItem(key);return true}catch{notify("Não foi possível alterar o armazenamento local.");return false}}
const THEME_KEY="estuda-plus-theme";
function applyTheme(theme,save=false){const selected=theme==="dark"?"dark":"light";document.documentElement.dataset.theme=selected;document.documentElement.style.colorScheme=selected;const control=document.querySelector("[data-theme-toggle]");if(control){const dark=selected==="dark";control.setAttribute("aria-pressed",String(dark));control.setAttribute("aria-label",dark?"Ativar modo claro":"Ativar modo escuro");const label=control.querySelector("span");if(label)label.textContent=dark?"Modo claro":"Modo escuro";}const meta=document.getElementById("theme-color-meta");if(meta)meta.content=selected==="dark"?"#171719":"#FFFFFF";if(save)writeValue(THEME_KEY,selected);}
applyTheme(readValue(THEME_KEY,"light"));



function normalizeSearch(value){return String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLocaleLowerCase("pt").trim()}
const LIBRARY_CATALOG_URL="./data/biblioteca.json";
let libraryCatalogRequest=null;
function validLibraryCatalog(data){
 if(!data||data.schemaVersion!==1||!Array.isArray(data.resources))return false;
 const ids=new Set();
 return data.resources.every(item=>{
  if(!item||typeof item.id!=="string"||!item.id.trim()||ids.has(item.id)||typeof item.title!=="string"||!item.title.trim()||typeof item.description!=="string"||typeof item.subject!=="string"||!item.subject.trim())return false;
  ids.add(item.id);
  if(item.url!==undefined){try{const u=new URL(item.url,window.location.href);if(!["https:","http:"].includes(u.protocol))return false}catch{return false}}
  return true;
 });
}
function libraryElement(tag,className,text){
 const node=document.createElement(tag);
 if(className)node.className=className;
 if(text!==undefined)node.textContent=String(text);
 return node;
}
function renderLibraryCatalog(data){
 const list=document.getElementById("library-list");
 const status=document.getElementById("library-status");
 const filter=document.getElementById("library-filter");
 if(!list||!status||!filter)return;
 const subjects=[...new Set(data.resources.map(item=>item.subject))].sort((a,b)=>a.localeCompare(b,"pt"));
 filter.replaceChildren(new Option("Todas as disciplinas","all"),...subjects.map(subject=>new Option(subject,subject)));
 const draw=()=>{
  const selected=filter.value;
  const records=data.resources.filter(item=>selected==="all"||item.subject===selected);
  list.replaceChildren();
  records.forEach(item=>{
   const card=libraryElement("article","library-card");
   const heading=libraryElement("h2","",item.title);
   const subject=libraryElement("p","library-subject",item.subject);
   const description=libraryElement("p","",item.description);
   const availability=libraryElement("span","library-availability",item.status||"Informação editorial");
   card.append(heading,subject,description,availability);
   if(item.url){
    const link=libraryElement("button","library-link","Abrir recurso");
    link.type="button";
    link.addEventListener("click",()=>window.open(item.url,"_blank","noopener,noreferrer"));
    card.append(link);
   }
   list.append(card);
  });
  status.textContent=records.length?records.length+" coleção(ões) disponíveis.": "Ainda não existem materiais publicados nesta disciplina.";
 };
 filter.addEventListener("change",draw);
 draw();
}
async function loadLibraryCatalog(){
 const status=document.getElementById("library-status");
 const list=document.getElementById("library-list");
 if(!status||!list)return;
 status.textContent="A carregar o catálogo…";
 list.replaceChildren();
 try{
  if(!libraryCatalogRequest){
   libraryCatalogRequest=fetch(LIBRARY_CATALOG_URL,{headers:{Accept:"application/json"}})
    .then(response=>{if(!response.ok)throw new Error("HTTP "+response.status);return response.json()})
    .then(data=>{if(!validLibraryCatalog(data))throw new Error("Estrutura do catálogo inválida");return data})
    .catch(error=>{libraryCatalogRequest=null;throw error});
  }
  const data=await libraryCatalogRequest;
  if(!document.getElementById("library-list"))return;
  renderLibraryCatalog(data);
 }catch(error){
  status.textContent="Não foi possível carregar a Biblioteca. Tenta novamente mais tarde.";
  const retry=libraryElement("button","button subtle small","Tentar novamente");
  retry.type="button";
  retry.addEventListener("click",()=>{libraryCatalogRequest=null;loadLibraryCatalog()});
  list.replaceChildren(retry);
 }
}

function render(view){if(!labels[view])view="inicio";pageTitle.textContent=labels[view];document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));if(view==="inicio"){content.innerHTML=document.getElementById("home-template")?.innerHTML||homeMarkup();}else{const p=views[view];content.innerHTML="<div class='page-heading'><p class='eyebrow'>ESTUDA+ · "+labels[view].toUpperCase()+"</p><h1>"+p[0]+"</h1><p class='lead'>"+p[1]+"</p></div>"+p[2]}content.focus({preventScroll:true});}
function homeMarkup(){return document.querySelector("#home-original")?.innerHTML||""}
const originalHome=content.innerHTML;
function restoreHome(){
  content.innerHTML=originalHome;
  restoreSavedPosts();
}
const FEED_DB_NAME="estuda-plus-feed";
function openFeedDB(){
 return new Promise((resolve,reject)=>{
  if(!("indexedDB" in window)){reject(new Error("Armazenamento local indisponível"));return}
  const request=indexedDB.open(FEED_DB_NAME,1);
  request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains("posts"))db.createObjectStore("posts",{keyPath:"id"})};
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error||new Error("Não foi possível abrir o armazenamento"));
 });
}
async function readFeedPosts(){
 const db=await openFeedDB();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction("posts","readonly"),request=tx.objectStore("posts").getAll();
  request.onsuccess=()=>{db.close();resolve(request.result||[])};
  request.onerror=()=>{db.close();reject(request.error)};
 });
}
async function saveFeedPost(post){
 const db=await openFeedDB();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction("posts","readwrite");
  tx.objectStore("posts").put(post);
  tx.oncomplete=()=>{db.close();resolve(true)};
  tx.onerror=()=>{db.close();reject(tx.error)};
  tx.onabort=()=>{db.close();reject(tx.error)};
 });
}
function buildSavedPost(item){
 const post=document.createElement("article");
 post.className="post"+(item.media?" post-with-media":"");
 post.dataset.feedType=item.type==="video"?"reel":item.type==="image"?"photo":"question";
 const author=document.createElement("div");author.className="post-author";
 const identity=item.creatorType==="group"?{initials:"CE",name:"Ciência & Engenharia",kind:"Grupo · Comunidade"}:item.creatorType==="page"?{initials:"LE",name:"Liceu Eiffel",kind:"Página · Instituição"}:{initials:"EJ",name:"Estudante Estuda+",kind:"Perfil · Estudante"};
  author.innerHTML="<span class='avatar'>"+identity.initials+"</span><div><strong>"+identity.name+"</strong><small>"+identity.kind+" · Agora</small></div>";
 post.append(author);
 if(item.text){const p=document.createElement("p");p.textContent=item.text;post.append(p)}
 if(item.media){
  const media=document.createElement(item.type==="video"?"video":"img");
  media.className="post-upload-media";media.src=URL.createObjectURL(item.media);
  if(item.type==="video"){media.controls=true;media.playsInline=true;media.preload="metadata"}
  else media.alt="Fotografia partilhada na publicação";
  post.append(media);
 }
 const footer=document.createElement("div");footer.className="post-footer";
 const subject=document.createElement("span");subject.textContent=(item.subject||"Geral")+(item.type==="video"?" · Reel":item.type==="image"?" · Fotografia":"");
 const like=document.createElement("button");like.type="button";like.dataset.action="like";like.setAttribute("aria-pressed","false");like.textContent="♡ Gostar";
 footer.append(subject,like);post.append(footer);
 return post;
}
async function restoreSavedPosts(){
 const feed=document.getElementById("feed");if(!feed)return;
 feed.querySelectorAll("[data-local-post]").forEach(post=>post.remove());
 try{
  const saved=await readFeedPosts();
  saved.sort((a,b)=>b.createdAt-a.createdAt).forEach(item=>{
   const post=buildSavedPost(item);post.dataset.localPost="true";feed.append(post);
  });
 }catch(error){notify("As publicações deste dispositivo não puderam ser recuperadas.");}
}
document.addEventListener("click",e=>{if(e.target.closest("[data-theme-toggle]")){applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark",true);return}const nav=e.target.closest("[data-view]");if(nav){e.preventDefault();const v=nav.dataset.view; if(v==="inicio"){restoreHome();renderHomeDashboard();}else{const p=views[v];if(!p)return;content.innerHTML="<div class='page-heading'><p class='eyebrow'>ESTUDA+ · "+labels[v].toUpperCase()+"</p><h1>"+p[0]+"</h1><p class='lead'>"+p[1]+"</p></div>"+p[2];pageTitle.textContent=labels[v];if(v==="biblioteca")loadLibraryCatalog();if(v==="explorar"){initSocialFeed();restoreSavedPosts()}}document.querySelectorAll("[data-view]").forEach(b=>{const active=b.dataset.view===v;b.classList.toggle("active",active);if(b.closest(".mobile-nav")){if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")}});applySearch();window.scrollTo({top:0,left:0,behavior:"auto"});content.focus({preventScroll:true});return}
const action=e.target.closest("[data-action]")?.dataset.action;if(action==="publish-draft"){const field=document.getElementById("new-post-content");const value=field?.value.trim();if(!value){notify("Escreve algo antes de publicar.");return}const saved=readJSON("estuda-plus-posts",[]);if(Array.isArray(saved)){saved.unshift(value);writeJSON("estuda-plus-posts",saved.slice(0,30))}restoreHome();pageTitle.textContent=labels.inicio;document.querySelectorAll("[data-view]").forEach(b=>{const active=b.dataset.view==="inicio";b.classList.toggle("active",active);if(b.closest(".mobile-nav")){if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")}});notify("Publicação guardada na comunidade.");return}if(action==="like"){const button=e.target.closest("button");const liked=button.getAttribute("aria-pressed")==="true";button.setAttribute("aria-pressed",String(!liked));button.textContent=liked?"♡ Gostar":"♥ Gostaste";notify(liked?"Gostaste removido.":"Publicação adicionada aos teus gostos.");}if(action==="join"){e.target.textContent="A participar";e.target.disabled=true;notify("Comunidade adicionada à tua lista.");}if(action==="ask-ai"){const q=document.getElementById("ai-question")?.value.trim();document.getElementById("ai-feedback").textContent=q?"Pergunta preparada. A ligação ao Professor IA será adicionada numa próxima fase.":"Escreve primeiro a tua pergunta.";}});
// A antiga ligação ao botão focus-composer foi removida: Criar agora é um destino real da barra móvel.
let seconds=1500,interval=null,endAt=0;function paint(){const el=document.getElementById("timer");if(el)el.textContent=String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0")}
document.addEventListener("click",e=>{const a=e.target.closest("[data-action]")?.dataset.action;if(a==="start"&&!interval){endAt=Date.now()+seconds*1000;interval=setInterval(()=>{seconds=Math.max(0,Math.ceil((endAt-Date.now())/1000));paint();if(!seconds){clearInterval(interval);interval=null;const st=document.getElementById("timer-status");if(st)st.textContent="Tempo concluído. Faz uma pausa.";notify("Sessão de foco concluída.")}},250);document.getElementById("timer-status").textContent="Sessão em andamento."}if(a==="pause"&&interval){seconds=Math.max(0,Math.ceil((endAt-Date.now())/1000));clearInterval(interval);interval=null;paint();document.getElementById("timer-status").textContent="Sessão pausada."}if(a==="reset"){clearInterval(interval);interval=null;seconds=1500;paint();const st=document.getElementById("timer-status");if(st)st.textContent="Temporizador reiniciado."}if(a==="complete"){let n=Math.max(0,Number(readValue("estuda-plus-sessions","0"))||0)+1;writeValue("estuda-plus-sessions",n);const count=document.getElementById("session-count");if(count)count.textContent=n;notify("Sessão registada.")}if(a==="clear"){if(removeValue("estuda-plus-posts"))notify("Publicações locais removidas.");}});
const searchInput=document.getElementById("search-all");
let searchStatus=null;
function applySearch(){
  if(!searchInput||!searchStatus)return;
  const query=normalizeSearch(searchInput.value);
  const items=[...content.querySelectorAll(".post, .feature")];
  let visible=0;
  items.forEach(item=>{
    const match=!query||normalizeSearch(item.textContent).includes(query);
    item.hidden=!match;
    if(match) visible++;
  });
  searchStatus.hidden=!query;
  searchStatus.textContent=query?(visible?visible+" resultado(s) nesta página.":"Nenhum resultado nesta página."):"";
}
if(searchInput){
  searchInput.setAttribute("aria-label","Pesquisar nesta página");
  searchInput.placeholder="Pesquisar nesta página";
  searchStatus=document.createElement("p");
  searchStatus.className="search-status";
  searchStatus.setAttribute("role","status");
  searchStatus.setAttribute("aria-live","polite");
  searchStatus.hidden=true;
  searchInput.closest(".search").insertAdjacentElement("afterend",searchStatus);
  searchInput.addEventListener("input",applySearch);
  applySearch();
}
restoreSavedPosts();


// Plano de estudo: quadro local inspirado no CRUD de investigações do EarthTrend AI.
const STUDY_KEY="estuda-plus-study-plan-v1";
function readStudyTasks(){
  try{
    const value=readJSON(STUDY_KEY,[]);
    return Array.isArray(value)?value.filter(x=>x&&typeof x.id==="string"&&typeof x.title==="string"):[];
  }catch{return []}
}
function writeStudyTasks(items){
  return writeJSON(STUDY_KEY,items);
}
function renderStudyPlan(){
  const list=document.getElementById("study-task-list");
  if(!list)return;
  const items=readStudyTasks();
  const filter=document.getElementById("study-filter")?.value||"all";
  const total=document.getElementById("study-total");
  const active=document.getElementById("study-active");
  const done=document.getElementById("study-done");
  if(total)total.textContent=String(items.length);
  if(active)active.textContent=String(items.filter(x=>x.status==="doing").length);
  if(done)done.textContent=String(items.filter(x=>x.status==="done").length);
  list.replaceChildren();
  const visible=items.filter(x=>filter==="all"||x.status===filter);
  if(!visible.length){
    const empty=document.createElement("p");
    empty.className="empty-study";
    empty.textContent=items.length?"Não existem tarefas neste filtro.":"Ainda não adicionaste tarefas ao teu plano.";
    list.append(empty);return;
  }
  visible.forEach(item=>{
    const row=document.createElement("article");row.className="study-task";
    const info=document.createElement("div");info.className="study-task-info";
    const title=document.createElement("strong");title.textContent=item.title;
    const meta=document.createElement("p");meta.className="muted";
    meta.textContent=[item.subject||"Sem disciplina",item.due?new Date(item.due+"T12:00:00").toLocaleDateString("pt-PT"):"Sem data",item.priority==="high"?"Prioridade alta":"Prioridade normal"].join(" · ");
    info.append(title,meta);
    const controls=document.createElement("div");controls.className="study-task-controls";
    const state=document.createElement("select");state.setAttribute("aria-label","Estado de "+item.title);state.dataset.studyStatus=item.id;
    [["todo","Por começar"],["doing","Em curso"],["done","Concluída"]].forEach(([value,label])=>{const option=document.createElement("option");option.value=value;option.textContent=label;state.append(option)});
    state.value=["todo","doing","done"].includes(item.status)?item.status:"todo";
    const remove=document.createElement("button");remove.type="button";remove.className="text-link";remove.dataset.studyDelete=item.id;remove.textContent="Eliminar";
    controls.append(state,remove);row.append(info,controls);list.append(row);
  });
}
document.addEventListener("submit",event=>{
  if(event.target?.id!=="study-task-form")return;
  event.preventDefault();
  const title=document.getElementById("study-title")?.value.trim();
  if(!title){notify("Escreve o nome da tarefa.");return}
  const items=readStudyTasks();
  const task={id:window.crypto?.randomUUID?crypto.randomUUID():"task-"+Date.now()+"-"+Math.random().toString(36).slice(2),title,subject:document.getElementById("study-subject")?.value.trim()||"",due:document.getElementById("study-due")?.value||"",priority:document.getElementById("study-priority")?.value==="high"?"high":"normal",status:"todo",created:new Date().toISOString(),updated:new Date().toISOString()};
  if(writeStudyTasks([task,...items])){event.target.reset();renderStudyPlan();notify("Tarefa adicionada ao teu plano.")}
});
document.addEventListener("change",event=>{
  if(event.target?.id==="study-filter"){renderStudyPlan();return}
  const id=event.target?.dataset?.studyStatus;
  if(!id)return;
  const items=readStudyTasks().map(item=>item.id===id?{...item,status:event.target.value,updated:new Date().toISOString()}:item);
  if(writeStudyTasks(items)){renderStudyPlan();notify("Estado da tarefa atualizado.")}
});
document.addEventListener("click",event=>{
  const nav=event.target.closest("[data-view='progresso']");
  if(nav){renderStudyPlan();return}
  const remove=event.target.closest("[data-study-delete]");
  if(remove){
    const id=remove.dataset.studyDelete;
    if(writeStudyTasks(readStudyTasks().filter(item=>item.id!==id))){renderStudyPlan();notify("Tarefa eliminada.");}
    return;
  }
  if(event.target.closest("[data-action='study-export']")){
    const items=readStudyTasks();
    if(!items.length){notify("Não existem tarefas para exportar.");return}
    const blob=new Blob([JSON.stringify({application:"Estuda+",type:"study-plan",exportedAt:new Date().toISOString(),tasks:items},null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download="estuda-mais-plano-de-estudo.json";document.body.append(link);link.click();link.remove();URL.revokeObjectURL(url);
    notify("Plano de estudo exportado.");return;
  }
});

function renderHomeDashboard(){
  const items=readStudyTasks();
  const total=document.getElementById("home-task-total");
  const active=document.getElementById("home-task-active");
  const done=document.getElementById("home-task-done");
  if(total)total.textContent=String(items.length);
  if(active)active.textContent=String(items.filter(x=>x.status==="doing").length);
  if(done)done.textContent=String(items.filter(x=>x.status==="done").length);
  const upcoming=document.getElementById("dashboard-upcoming");
  if(!upcoming)return;
  const next=items.find(x=>x.status!=="done");
  if(next){
    upcoming.innerHTML="";
    const mark=document.createElement("div");mark.className="appointment-mark";mark.textContent="↗";
    const copy=document.createElement("div");copy.className="appointment-copy";
    const title=document.createElement("strong");title.textContent=next.title;
    const detail=document.createElement("p");detail.textContent=[next.subject||"Sem disciplina",next.due?new Date(next.due+"T12:00:00").toLocaleDateString("pt-PT"):"Sem data definida"].join(" · ");
    copy.append(title,detail);
    const link=document.createElement("button");link.className="text-link";link.dataset.view="progresso";link.textContent="Continuar →";
    upcoming.append(mark,copy,link);
  }
}
renderHomeDashboard();


// Navegação lateral móvel: foco contido, fecho previsível e scroll de fundo bloqueado.
(()=>{
 const toggle=document.getElementById("menu-toggle");
 const backdrop=document.getElementById("sidebar-backdrop");
 const sidebar=document.getElementById("primary-sidebar");
 if(!toggle||!backdrop||!sidebar)return;
 let previousFocus=null;
 const setHidden=hidden=>sidebar.setAttribute("aria-hidden",String(hidden));
 const close=(restore=true)=>{
  const wasOpen=document.body.classList.contains("sidebar-open");
  document.body.classList.remove("sidebar-open");
  backdrop.hidden=true;
  toggle.setAttribute("aria-expanded","false");
  toggle.setAttribute("aria-label","Abrir navegação");
  setHidden(window.innerWidth<=820);
  if(restore&&wasOpen)(previousFocus instanceof HTMLElement?previousFocus:toggle).focus({preventScroll:true});
  previousFocus=null;
 };
 const open=()=>{
  previousFocus=document.activeElement;
  backdrop.hidden=false;
  document.body.classList.add("sidebar-open");
  toggle.setAttribute("aria-expanded","true");
  toggle.setAttribute("aria-label","Fechar navegação");
  setHidden(false);
  (sidebar.querySelector(".nav-link.active")||sidebar.querySelector(".nav-link"))?.focus({preventScroll:true});
 };
 toggle.addEventListener("click",()=>document.body.classList.contains("sidebar-open")?close():open());
 backdrop.addEventListener("click",()=>close());
 sidebar.addEventListener("click",event=>{
  if(event.target.closest("[data-view]"))close(false);
 });
 document.addEventListener("keydown",event=>{
  if(!document.body.classList.contains("sidebar-open"))return;
  if(event.key==="Escape"){event.preventDefault();close();return}
  if(event.key!=="Tab")return;
  const focusable=[...sidebar.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>el.getClientRects().length);
  if(!focusable.length){event.preventDefault();toggle.focus();return}
  const first=focusable[0],last=focusable[focusable.length-1];
  if(!sidebar.contains(document.activeElement)){event.preventDefault();(event.shiftKey?last:first).focus();return}
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
 });
 window.addEventListener("resize",()=>{if(window.innerWidth>820){close(false);setHidden(false)}else if(!document.body.classList.contains("sidebar-open"))setHidden(true)});
 setHidden(window.innerWidth<=820);
})();




// Feed académico: inicialização sob demanda ao abrir Explorar.
function initSocialFeed(){
 const photo=document.getElementById("photo-upload"),reel=document.getElementById("reel-upload");
 const preview=document.getElementById("media-preview"),status=document.getElementById("media-selection-status");
 const caption=document.getElementById("post-input"),subject=document.getElementById("post-subject");
 const publish=document.getElementById("publish-post"),feed=document.getElementById("feed");
 if(!photo||!reel||!preview||!publish||!feed||feed.dataset.initialized==="true")return;
 feed.dataset.initialized="true";
 let chosen=null,previewUrl=null;
 const releasePreview=()=>{
  if(previewUrl)URL.revokeObjectURL(previewUrl);
  previewUrl=null;chosen=null;preview.replaceChildren();preview.hidden=true;
  if(status)status.textContent="Imagem até 5 MB · vídeo até 20 MB";
  photo.value="";reel.value="";
 };
 const selectMedia=(file,type)=>{
  if(!file)return;
  const allowed=type==="image"?["image/jpeg","image/png","image/webp","image/gif"]:["video/mp4","video/webm","video/quicktime"];
  const limit=type==="image"?5*1024*1024:20*1024*1024;
  if(!allowed.includes(file.type)){notify(type==="image"?"Formato de imagem não suportado.":"Formato de vídeo não suportado.");return}
  if(file.size>limit){notify(type==="image"?"A imagem deve ter até 5 MB.":"O vídeo deve ter até 20 MB.");return}
  if(previewUrl)URL.revokeObjectURL(previewUrl);
  previewUrl=URL.createObjectURL(file);chosen={file,type,url:previewUrl};
  const media=document.createElement(type==="image"?"img":"video");
  media.src=previewUrl;media.alt=type==="image"?"Pré-visualização da fotografia":"Pré-visualização do Reel";
  if(type==="video"){media.controls=true;media.playsInline=true;media.preload="metadata"}
  preview.replaceChildren(media);preview.hidden=false;
  if(status)status.textContent=file.name;
 };
 photo.addEventListener("change",()=>{reel.value="";selectMedia(photo.files?.[0],"image")});
 reel.addEventListener("change",()=>{photo.value="";selectMedia(reel.files?.[0],"video")});
 publish.addEventListener("click",async()=>{
  const text=caption.value.trim();
  if(!text&&!chosen){notify("Escreve uma mensagem ou adiciona uma fotografia/vídeo.");return}
  publish.disabled=true;
  const record={id:Date.now()+"-"+Math.random().toString(36).slice(2,8),text,subject:subject?.value||"Geral",type:chosen?.type||"text",media:chosen?.file||null,creatorType:document.getElementById("post-identity")?.value||"profile",createdAt:Date.now()};
  try{
   await saveFeedPost(record);
   const post=buildSavedPost(record);post.dataset.localPost="true";feed.prepend(post);
   caption.value="";if(subject)subject.value="Geral";releasePreview();
   notify("Publicação guardada neste dispositivo.");
  }catch(error){
   notify("Não foi possível guardar. Verifica o espaço disponível no dispositivo.");
  }finally{publish.disabled=false}
 });
 document.querySelectorAll("[data-feed-filter]").forEach(button=>{
  button.addEventListener("click",()=>{
   const filter=button.dataset.feedFilter;
   document.querySelectorAll("[data-feed-filter]").forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});
   let visible=0;
   feed.querySelectorAll(".post").forEach(post=>{
    const type=post.dataset.feedType||"question";
    const show=filter==="all"||(filter==="photo"&&type==="photo")||(filter==="reel"&&type==="reel")||(filter==="question"&&type==="question")||(filter==="school"&&["school","question"].includes(type))||(filter==="following"&&type==="following");
    post.hidden=!show;if(show)visible++;
   });
   const empty=document.getElementById("feed-empty");if(empty)empty.hidden=visible>0;
  });
 });
 restoreSavedPosts();
}

// Visualização social: estados e Reels abrem em ecrã inteiro, mantendo a autoria.
(()=>{
 const viewer=document.getElementById("social-viewer");
 if(!viewer)return;
 const author=document.getElementById("viewer-author"),kind=document.getElementById("viewer-kind"),avatar=document.getElementById("viewer-avatar"),content=document.getElementById("social-viewer-content"),caption=document.getElementById("viewer-caption");
 let lastFocus=null;
 const close=()=>{viewer.hidden=true;document.body.classList.remove("social-viewer-open");content.replaceChildren();if(lastFocus instanceof HTMLElement)lastFocus.focus({preventScroll:true});};
 document.addEventListener("click",event=>{
  if(event.target.closest("[data-close-viewer]")){close();return;}
  const reel=event.target.closest("[data-open-reel]"),story=event.target.closest("[data-open-story]");
  if(!reel&&!story)return;
  lastFocus=event.target.closest("button");
  const isReel=!!reel,name=isReel?reel.dataset.reelAuthor:story.dataset.openStory,type=isReel?reel.dataset.reelKind:(name==="O teu estado"?"O teu estado":"Estado da comunidade");
  const initials=(name||"E").split(/\s+/).map(x=>x[0]).join("").slice(0,2).toUpperCase();
  author.textContent=name;kind.textContent=type+" · Estuda+";avatar.textContent=initials;
  caption.textContent=isReel?reel.dataset.openReel:"Partilha atualizada por "+name+".";
  content.className="social-viewer-content"+(isReel?" viewer-reel":" viewer-story");
  const card=document.createElement("div");card.className=isReel?"viewer-reel-art":"viewer-story-art";
  const kicker=document.createElement("small");kicker.textContent=isReel?"REEL EDUCATIVO":"ESTADO DA COMUNIDADE";
  const title=document.createElement("strong");title.textContent=isReel?reel.dataset.openReel:(name==="O teu estado"?"O teu próximo momento começa aqui.":"Uma ideia, descoberta ou momento de aprendizagem.");
  const hint=document.createElement("span");hint.textContent=isReel?"Vídeo demonstrativo · conteúdo de exemplo":"Pré-visualização de estado · exemplo";
  card.append(kicker,title,hint);content.replaceChildren(card);viewer.hidden=false;document.body.classList.add("social-viewer-open");viewer.querySelector(".viewer-close")?.focus({preventScroll:true});
 });
 document.addEventListener("keydown",event=>{if(!viewer.hidden&&event.key==="Escape"){event.preventDefault();close();}});
})();
