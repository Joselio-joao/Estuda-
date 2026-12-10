"use strict";
const content=document.getElementById("content");
const pageTitle=document.getElementById("current-page");
const toast=document.getElementById("toast");
const labels={inicio:"Início",explorar:"Explorar",comunidades:"Comunidades",criar:"Criar",aprender:"Aprender",biblioteca:"Biblioteca",mensagens:"Mensagens",progresso:"Progresso",perfil:"Perfil",definicoes:"Definições"};
const views={
explorar:["Explorar a comunidade","Descobre conversas, perguntas e ideias de estudantes.","<div class='simple-list'><article class='post'><strong>Ciência e tecnologia</strong><p>Explora temas, projectos e descobertas partilhadas pela comunidade.</p></article><article class='post'><strong>Preparação universitária</strong><p>Encontra colegas que estão a preparar os próximos passos académicos.</p></article></div>"],
criar:["Criar publicação","Partilha uma pergunta, descoberta ou ideia com a comunidade.","<article class='post'><label for='new-post-content'><strong>O que gostarias de partilhar?</strong></label><textarea id='new-post-content' rows='5' placeholder='Escreve a tua publicação...'></textarea><button class='button primary' data-action='publish-draft'>Publicar na comunidade</button><p class='feedback'>A publicação ficará guardada neste dispositivo.</p></article>"],
comunidades:["Aprender em conjunto","Encontra grupos de estudo e participa em comunidades.","<div class='simple-list'><article class='post'><strong>Matemática · 12.º ano</strong><p>Exercícios, dúvidas e preparação para avaliações.</p><button class='button primary small' data-action='join'>Participar</button></article><article class='post'><strong>Ciência & Engenharia</strong><p>Projectos, investigação e tecnologia.</p><button class='button primary small' data-action='join'>Participar</button></article><article class='post'><strong>Preparação universitária</strong><p>Orientação para candidaturas e vida académica.</p><button class='button primary small' data-action='join'>Participar</button></article></div>"],
aprender:["Professor IA","Um espaço para organizar dúvidas e preparar o estudo.","<article class='post'><strong>O que queres compreender?</strong><p>Escreve um tema ou uma pergunta. Esta versão inicial ainda não está ligada a um serviço de inteligência artificial.</p><textarea id='ai-question' placeholder='Ex.: Explica a segunda lei de Newton...' rows='4'></textarea><button class='button primary' data-action='ask-ai'>Preparar pergunta</button><p id='ai-feedback' class='feedback'></p></article>"],
biblioteca:["Biblioteca","Materiais de apoio para acompanhar os teus estudos.","<div class='simple-list'><article class='post'><strong>Matemática</strong><p>Apontamentos, exercícios e resumos.</p><span class='muted'>Colecção inicial</span></article><article class='post'><strong>Física</strong><p>Conceitos fundamentais e prática.</p><span class='muted'>Colecção inicial</span></article><article class='post'><strong>Química</strong><p>Guias de estudo e preparação.</p><span class='muted'>Colecção inicial</span></article></div>"],
mensagens:["Mensagens","Em breve poderás organizar conversas com colegas e comunidades.","<article class='post'><strong>As mensagens estão a ser preparadas.</strong><p>Esta versão inicial ainda não inclui envio de mensagens entre utilizadores.</p></article>"],
progresso:["O teu progresso","Organiza uma sessão de estudo e acompanha o teu ritmo.","<article class='post'><strong>Sessão de concentração</strong><p>Usa um período de foco e faz uma pausa quando terminares.</p><div id='timer' class='timer'>25:00</div><div class='timer-controls'><button class='button primary' data-action='start'>Iniciar</button><button class='button subtle' data-action='pause'>Pausar</button><button class='button subtle' data-action='reset'>Reiniciar</button></div><p id='timer-status' class='feedback'>Pronto para começar.</p><p>Sessões concluídas neste dispositivo: <strong id='session-count'>0</strong></p><button class='button subtle' data-action='complete'>Registar sessão concluída</button></article>"],
perfil:["O teu perfil","A tua identidade académica no Estuda+.","<article class='post profile-card'><span class='avatar large'>EJ</span><div><strong>Estudante Estuda+</strong><p>Perfil de demonstração · Angola</p></div><p>Este perfil é local e demonstrativo. A criação de contas será implementada numa fase posterior.</p></article>"],
definicoes:["Definições","Preferências básicas desta demonstração.","<article class='post'><strong>Versão inicial</strong><p>Os dados de demonstração ficam guardados apenas neste dispositivo. Ainda não existe uma conta ou sincronização online.</p><button class='button subtle' data-action='clear'>Limpar publicações locais</button></article>"]
};
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(notify.timeout);notify.timeout=setTimeout(()=>toast.classList.remove("show"),2300)}
function render(view){if(!labels[view])view="inicio";pageTitle.textContent=labels[view];document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));if(view==="inicio"){content.innerHTML=document.getElementById("home-template")?.innerHTML||homeMarkup();}else{const p=views[view];content.innerHTML="<div class='page-heading'><p class='eyebrow'>ESTUDA+ · "+labels[view].toUpperCase()+"</p><h1>"+p[0]+"</h1><p class='lead'>"+p[1]+"</p></div>"+p[2]}content.focus({preventScroll:true});}
function homeMarkup(){return document.querySelector("#home-original")?.innerHTML||""}
const originalHome=content.innerHTML;
function restoreHome(){
  content.innerHTML=originalHome;
  restoreSavedPosts();
}
function restoreSavedPosts(){
  const feed=document.getElementById("feed");
  if(!feed)return;
  try{
    const saved=JSON.parse(localStorage.getItem("estuda-plus-posts")||"[]");
    saved.slice(0,30).forEach(value=>{
      const post=document.createElement("article");
      post.className="post";
      const author=document.createElement("div");
      author.className="post-author";
      author.innerHTML="<span class='avatar'>EJ</span><div><strong>Estudante Estuda+</strong><small>Guardado neste dispositivo</small></div>";
      const p=document.createElement("p");
      p.textContent=String(value);
      post.append(author,p);
      feed.appendChild(post);
    });
  }catch(error){notify("Não foi possível recuperar as publicações guardadas.");}
}
document.addEventListener("click",e=>{const nav=e.target.closest("[data-view]");if(nav){e.preventDefault();const v=nav.dataset.view; if(v==="inicio")restoreHome();else{const p=views[v];if(!p)return;content.innerHTML="<div class='page-heading'><p class='eyebrow'>ESTUDA+ · "+labels[v].toUpperCase()+"</p><h1>"+p[0]+"</h1><p class='lead'>"+p[1]+"</p></div>"+p[2];pageTitle.textContent=labels[v]}document.querySelectorAll("[data-view]").forEach(b=>{const active=b.dataset.view===v;b.classList.toggle("active",active);if(b.closest(".mobile-nav")){if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")}});applySearch();content.focus({preventScroll:true});return}
const action=e.target.closest("[data-action]")?.dataset.action;if(action==="publish-draft"){const field=document.getElementById("new-post-content");const value=field?.value.trim();if(!value){notify("Escreve algo antes de publicar.");return}try{const saved=JSON.parse(localStorage.getItem("estuda-plus-posts")||"[]");saved.unshift(value);localStorage.setItem("estuda-plus-posts",JSON.stringify(saved.slice(0,30)))}catch{}restoreHome();pageTitle.textContent=labels.inicio;document.querySelectorAll("[data-view]").forEach(b=>{const active=b.dataset.view==="inicio";b.classList.toggle("active",active);if(b.closest(".mobile-nav")){if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")}});notify("Publicação guardada na comunidade.");return}if(action==="like"){const button=e.target.closest("button");const liked=button.getAttribute("aria-pressed")==="true";button.setAttribute("aria-pressed",String(!liked));button.textContent=liked?"♡ Gostar":"♥ Gostaste";notify(liked?"Gostaste removido.":"Publicação adicionada aos teus gostos.");}if(action==="join"){e.target.textContent="A participar";e.target.disabled=true;notify("Comunidade adicionada à tua lista.");}if(action==="ask-ai"){const q=document.getElementById("ai-question")?.value.trim();document.getElementById("ai-feedback").textContent=q?"Pergunta preparada. A ligação ao Professor IA será adicionada numa próxima fase.":"Escreve primeiro a tua pergunta.";}});
const composer=document.getElementById("post-input");document.getElementById("publish-post").addEventListener("click",()=>{const value=composer.value.trim();if(!value){notify("Escreve algo antes de publicar.");return}const post=document.createElement("article");post.className="post";post.innerHTML="<div class='post-author'><span class='avatar'>EJ</span><div><strong>Estudante Estuda+</strong><small>Agora · Neste dispositivo</small></div></div>";const p=document.createElement("p");p.textContent=value;post.appendChild(p);document.getElementById("feed").prepend(post);composer.value="";try{const old=JSON.parse(localStorage.getItem("estuda-plus-posts")||"[]");old.unshift(value);localStorage.setItem("estuda-plus-posts",JSON.stringify(old.slice(0,30)))}catch{}notify("Publicação adicionada.");});
// A antiga ligação ao botão focus-composer foi removida: Criar agora é um destino real da barra móvel.
let seconds=1500,interval=null,endAt=0;function paint(){const el=document.getElementById("timer");if(el)el.textContent=String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0")}
document.addEventListener("click",e=>{const a=e.target.closest("[data-action]")?.dataset.action;if(a==="start"&&!interval){endAt=Date.now()+seconds*1000;interval=setInterval(()=>{seconds=Math.max(0,Math.ceil((endAt-Date.now())/1000));paint();if(!seconds){clearInterval(interval);interval=null;const st=document.getElementById("timer-status");if(st)st.textContent="Tempo concluído. Faz uma pausa.";notify("Sessão de foco concluída.")}},250);document.getElementById("timer-status").textContent="Sessão em andamento."}if(a==="pause"&&interval){seconds=Math.max(0,Math.ceil((endAt-Date.now())/1000));clearInterval(interval);interval=null;paint();document.getElementById("timer-status").textContent="Sessão pausada."}if(a==="reset"){clearInterval(interval);interval=null;seconds=1500;paint();const st=document.getElementById("timer-status");if(st)st.textContent="Temporizador reiniciado."}if(a==="complete"){let n=Number(localStorage.getItem("estuda-plus-sessions")||0)+1;localStorage.setItem("estuda-plus-sessions",String(n));const count=document.getElementById("session-count");if(count)count.textContent=n;notify("Sessão registada.")}if(a==="clear"){localStorage.removeItem("estuda-plus-posts");notify("Publicações locais removidas.");}});
const searchInput=document.getElementById("search-all");
let searchStatus=null;
function applySearch(){
  if(!searchInput||!searchStatus)return;
  const query=searchInput.value.trim().toLocaleLowerCase("pt");
  const items=[...content.querySelectorAll(".post, .feature")];
  let visible=0;
  items.forEach(item=>{
    const match=!query||item.textContent.toLocaleLowerCase("pt").includes(query);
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
