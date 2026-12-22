// EDIT HERE: one entry per project. shot = key in img/shots.js (preview image).
// live = true when the project is online at `url`; otherwise only the repo link is shown.
const PROJECTS=[
  {name:'WestSystem',shot:'westsystem',live:true,url:'https://2cca42af.westsystem.pages.dev',repo:'https://github.com/paauloCezar/westsystem',label:'2cca42af.westsystem.pages.dev',tags:['HTML','CSS','JavaScript'],
   d:{pt:'Landing page responsiva da minha empresa de soluções digitais, com animações acessíveis, contato pelo WhatsApp com mensagem pronta e páginas de termos e privacidade (LGPD).',en:'Responsive landing page for my digital solutions company, with accessible animations, WhatsApp contact with a ready-made message, and terms and privacy pages (LGPD).'}},
  {name:'Acervo de Notas',shot:'acervo',live:true,url:'https://p26-2b-a8e8-1049-96b9-da17.pages.dev',repo:'https://github.com/paauloCezar/Avalia2026-2/tree/entrega/P26-2B-A8E8-1049-96B9-DA17/P26-2B-A8E8-1049-96B9-DA17',label:'p26-2b-a8e8-1049-96b9-da17.pages.dev',tags:['JavaScript','Discord OAuth','Cloudflare'],
   d:{pt:'Projeto da faculdade: aplicação full stack em JavaScript com API serverless, banco D1 (SQL) e 42 testes automatizados. Login com Discord (OAuth 2.0), importação em 6 formatos, tags e coleções, leitura em voz alta e 10 agentes de IA coordenados no Claude Code.',en:'College project: full stack JavaScript app with a serverless API, D1 database (SQL) and 42 automated tests. Discord login (OAuth 2.0), import in 6 formats, tags and collections, read-aloud, and 10 AI agents coordinated in Claude Code.'}},
  {name:'ERP Controle de Estoque',shot:'erp',live:true,url:'https://paaulocezar.github.io/ERP-controle-de-estoque/',repo:'https://github.com/paauloCezar/ERP-controle-de-estoque',label:'paaulocezar.github.io/ERP-controle-de-estoque',tags:['HTML','CSS','JavaScript'],
   d:{pt:'ERP web acadêmico para estoque automotivo, feito em equipe de 3 pessoas: login, cadastro sem duplicidade, código sequencial e consulta de estoque, com dados em LocalStorage.',en:'Academic web ERP for automotive stock, built by a team of 3: login, duplicate-free registration, sequential codes and stock lookup, with data in LocalStorage.'}},
  {name:'OAuth Login Lab',shot:'oauth',live:true,url:'https://oauth-login-lab.pages.dev',repo:'https://github.com/paauloCezar/oauth-login-lab',label:'oauth-login-lab.pages.dev',tags:['JavaScript','HTML','Cloudflare'],
   d:{pt:'Login federado com Google (OIDC) e GitHub (OAuth 2.0), com PKCE, state, nonce e validação de JWT. Banco D1 (SQLite) com 4 migrações SQL, CI/CD com 3 workflows de GitHub Actions e revisão de PR por IA.',en:'Federated login with Google (OIDC) and GitHub (OAuth 2.0), with PKCE, state, nonce and JWT validation. D1 database (SQLite) with 4 SQL migrations, CI/CD with 3 GitHub Actions workflows and AI PR review.'}}
];
const T={
 pt:{back:'← Voltar',title:'Todos os projetos',sub:'Tudo o que eu já fiz e coloquei no ar na minha VPS, num só lugar.',live:'no ar',repoOnly:'código aberto',open:'Abrir projeto ↗',code:'Ver código ↗'},
 en:{back:'← Back',title:'All projects',sub:'Everything I have built and deployed on my VPS, in one place.',live:'live',repoOnly:'open source',open:'Open project ↗',code:'View code ↗'}};
let lang='pt';try{lang=localStorage.getItem('lang')==='en'?'en':'pt'}catch(e){}
function render(){
  const d=T[lang];document.documentElement.lang=lang==='pt'?'pt-BR':'en';
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=d[e.dataset.i]);
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));
  document.getElementById('grid').innerHTML=PROJECTS.map(p=>`<article class="card">
    <a class="thumb" href="${p.repo||p.url}" target="_blank" rel="noopener" title="${p.repo?d.code:d.open}">${window.SHOTS&&SHOTS[p.shot]?`<img src="${SHOTS[p.shot]}" alt="${p.name}">`:''}</a>
    <div class="top"><span>${p.label}</span>${p.live?`<span class="live">${d.live}</span>`:`<span>${d.repoOnly}</span>`}</div>
    <h2>${p.name}</h2><p>${p.d[lang]}</p>
    <div class="tags">${p.tags.map(t=>`<span>${t}</span>`).join('')}</div>
    <div class="acts">${p.live?`<a class="open" href="${p.url}" target="_blank" rel="noopener">${d.open}</a>`:''}${p.repo?`<a class="${p.live?'ghost':'open'}" href="${p.repo}" target="_blank" rel="noopener">${d.code}</a>`:''}</div></article>`).join('');
}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{lang=b.dataset.l;try{localStorage.setItem('lang',lang)}catch(e){}render()});
render();
// back to the site: index.html replays the laptop zoom backwards (1s shorter than the way in)
document.querySelector('.back').addEventListener('click',e=>{e.preventDefault();try{sessionStorage.setItem('zoomback','1')}catch(err){}location.href='index.html#projetos'});
