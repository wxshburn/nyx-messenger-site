/* NYX Messenger — Main Landing Page Interactive Engine (RU/EN) */
// NYX particle background: 60fps sprite-cached starfield.
(() => {
  const canvas = document.getElementById("particles-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  let width = 0, height = 0, particles = [], rafId = 0, lastTime = 0;
  const colors = ["224,220,255", "173,160,255", "145,139,190"];
  const sprites = colors.map((rgb) => {
    const c = document.createElement("canvas");
    c.width = 24;
    c.height = 24;
    const gctx = c.getContext("2d");
    const grad = gctx.createRadialGradient(12, 12, 0.5, 12, 12, 11);
    grad.addColorStop(0, `rgba(${rgb},1)`);
    grad.addColorStop(0.32, `rgba(${rgb},0.85)`);
    grad.addColorStop(0.65, `rgba(${rgb},0.18)`);
    grad.addColorStop(1, `rgba(${rgb},0)`);
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 24, 24);
    return c;
  });

  function resize() {
    const oldWidth = width, oldHeight = height, oldParticles = particles;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const mobile = width < 700;
    const areaCount = Math.floor((width * height) / (mobile ? 6500 : 5200));
    const count = Math.max(mobile ? 65 : 110, Math.min(mobile ? 115 : 220, areaCount));
    particles = oldParticles.slice(0, count).map(p => ({
      ...p,
      x: oldWidth ? (p.x / oldWidth) * width : Math.random() * width,
      y: oldHeight ? (p.y / oldHeight) * height : Math.random() * height
    }));
    while (particles.length < count) particles.push({
      x: Math.random() * width, y: Math.random() * height,
      radius: 0.9 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 0.55, vy: (Math.random() - 0.5) * 0.55,
      alpha: 0.42 + Math.random() * 0.5,
      spriteIdx: Math.floor(Math.random() * sprites.length)
    });
    render(0);
  }

  function render(dtScale) {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      if (dtScale > 0) {
        p.x += p.vx * dtScale;
        p.y += p.vy * dtScale;
        if (p.x < -8) p.x = width + 8;
        if (p.x > width + 8) p.x = -8;
        if (p.y < -8) p.y = height + 8;
        if (p.y > height + 8) p.y = -8;
      }
      const size = p.radius * 4.4;
      ctx.globalAlpha = p.alpha;
      ctx.drawImage(sprites[p.spriteIdx], p.x - size * 0.5, p.y - size * 0.5, size, size);
    }
    ctx.globalAlpha = 1;
  }

  function animate(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min(48, timestamp - lastTime);
    lastTime = timestamp;
    render(dt / 16.667);
    rafId = window.requestAnimationFrame(animate);
  }

  function handleVisibility() {
    if (document.hidden) {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
    } else if (!rafId) {
      lastTime = 0;
      rafId = window.requestAnimationFrame(animate);
    }
  }

  let lastViewportWidth = window.innerWidth;
  window.addEventListener("resize", () => {
    if (Math.abs(window.innerWidth - lastViewportWidth) > 2) {
      lastViewportWidth = window.innerWidth;
      resize();
    }
  }, { passive: true });
  document.addEventListener("visibilitychange", handleVisibility);
  resize();
  if ("requestAnimationFrame" in window) {
    rafId = window.requestAnimationFrame(animate);
  }
})();

const translations={
en:{
navFeatures:"Features",navSecurity:"Security",navRoadmap:"Roadmap",contact:"Contact",menuOpen:"Open navigation",menuClose:"Close navigation",faqNav:"FAQ",metaDescription:"NYX Messenger — private conversations, protected with end-to-end encryption.",ogDescription:"Private conversations, protected with end-to-end encryption.",eyebrow:"A new way to stay private",
heroTitle:'Your conversations.<br><span class="gradient">Your privacy.</span>',heroLead:"NYX is a messenger in development, built around end-to-end encryption and thoughtful communication. Your private conversations should stay private.",
primaryCta:"Get in touch <span>↗</span>",secondaryCta:"How it works <span>↓</span>",availability:"Currently in development · Windows first · Android and Linux planned",mockChats:"CHATS",mockOnline:"● online",mockMsg1:"Hey! Did you get my message?",mockMsg2:"Yes. Private and secure.",mockCipher:"End-to-end encrypted",
featuresKicker:"Made for conversations",featuresTitle:'Everything you need.<br><span class="gradient">Nothing you don\'t.</span>',featuresLead:"A focused set of tools for everyday communication, with privacy built into the way messages are protected.",
f1t:"Private messaging",f1p:"Real-time conversations over WebSocket, with message history and end-to-end encryption.",f2t:"Accounts that are yours",f2p:"Sign up with email verification, choose a unique username, and make your profile your own.",f3t:"Friends, by choice",f3p:"Find people by username and connect through friend requests. Your chat list is built around your friends.",f4t:"Share files",f4p:"Send files up to 20 MB. Media is encrypted with a separate key carried inside the encrypted message.",f5t:"Stay in control",f5p:"Edit or delete your own messages. Keep your conversations the way you want them.",f6t:"Built with Rust",f6p:"NYX is being developed with Rust and a dedicated cryptographic implementation written in Dart.",
securityKicker:"Privacy is not an add-on",securityTitle:'Designed to keep<br><span class="gradient">messages yours.</span>',securityLead:"NYX uses the Signal Protocol building blocks X3DH and Double Ratchet to establish and update message encryption keys between participants.",s1:"End-to-end encryption for conversations",s2:"Server stores ciphertext and public keys",s3:"Files encrypted with a separate media key",s4:"Cryptographic implementation written from scratch in Dart",securityNote:"NYX is under active development. The security design has not yet been presented as independently audited or certified.",
sender:"Sender's device",encrypted:"encrypted payload",server:"NYX server",serverOnly:"Ciphertext + public keys",receiver:"Recipient's device",decrypt:"Decrypts locally",
roadmapKicker:"The journey ahead",roadmapTitle:"Built step by step.",roadmapLead:"NYX is actively being developed. Here's the current direction — timelines will be shared when they're ready.",r1status:"First platform",r1title:"Windows",r1text:"The first desktop version of NYX.",r2status:"Planned",r2title:"Linux",r2text:"A desktop version for Linux.",r3status:"Planned",r3title:"macOS",r3text:"A version for Mac computers.",
faqTitle:"A few things worth knowing.",q1:"Is NYX available to download?",a1:"NYX is currently in development. Public downloads and release dates have not been announced.",q2:"What encryption does NYX use?",a2:"The current implementation uses Signal Protocol components: X3DH for key agreement and Double Ratchet for ongoing message key updates.",q3:"Can the NYX server read my messages?",a3:"The intended design is end-to-end encryption: the server stores ciphertext and public keys rather than message plaintext. Independent security review has not yet been announced.",q4:"Which platforms are planned?",a4:"Windows is the first platform. Android and Linux are planned.",navSandbox:"Local test",
downloadKicker:"Choose a platform",downloadTitle:'Choose your <span class="gradient">platform.</span>',downloadLead:"Select your device. The first test build is being prepared for Windows; other platforms are planned.",platformFirst:"First build",platformPlanned:"Planned",platformSelected:"Selected platform",platformWindowsTitle:"NYX for Windows",platformWindowsDescription:"Windows 10/11 (64-bit). The first platform for the test release.",platformInstallerText:"Quick installation with shortcuts in the Start menu and on the desktop.",platformPortableText:"Unpack and run. No installation is required.",platformInstallerButton:"Download installer",platformPortableButton:"Download Portable",platformInstallerMeta:"NYX_Setup.exe",platformPortableMeta:"NYX_Portable.zip",platformComingTitle:"Not available yet",platformComingText:"A build for this platform has not been released. It is planned for a later stage.",platformComingButton:"Coming soon",
sandboxKicker:"Section 06 · Local test version",sandboxTitle:'Local NYX test build<br><span class="gradient">Windows only.</span>',sandboxWindowsOnly:"Windows only",sandboxLead:"A separate test build will be available to run locally on a Windows PC. The preview below shows six windows of the planned test environment.",sandboxNote:"This is a visual concept. The local package and setup instructions will be added with the actual test build.",sandboxW1Title:"Local launch",sandboxW2Title:"Account sign-in",sandboxW3Title:"Chat list",sandboxW4Title:"Private conversation",sandboxW5Title:"File transfer",sandboxW6Title:"Local settings",sandboxReady:"Waiting to launch",sandboxEmail:"Email address",sandboxPassword:"Password",sandboxSignIn:"Sign in to NYX",sandboxLast1:"See you tonight",sandboxLast2:"Sent a file",sandboxLast3:"Sounds good!",sandboxMessage1:"Hey! Are you there?",sandboxMessage2:"Yes, I'm here.",sandboxMessage3:"Great ✦",sandboxType:"Write a message…",sandboxDrop:"Drop a file here",sandboxOr:"or choose from your device",sandboxEncrypted:"Encrypted",sandboxStorage:"Data storage",sandboxOnDevice:"On this device",sandboxNetwork:"Server address",sandboxPrivacy:"Mode",sandboxPrivate:"Private",sandboxBuildStatus:"Test build is in preparation",sandboxButton:"Coming soon",
ctaTitle:"Privacy should feel simple.",ctaButton:"Contact us ↗",copyright:"© 2026 NYX Messenger. In development.",footerSecurity:"Security",footerRoadmap:"Roadmap"
},
ru:{
navFeatures:"Возможности",navSecurity:"Безопасность",navRoadmap:"Планы",contact:"Связаться",menuOpen:"Открыть меню",menuClose:"Закрыть меню",faqNav:"Вопросы",metaDescription:"NYX Messenger — приватный мессенджер со сквозным шифрованием сообщений.",ogDescription:"Приватное общение со сквозным шифрованием.",eyebrow:"Новый подход к приватному общению",
heroTitle:'Твои разговоры.<br><span class="gradient">Твоя приватность.</span>',heroLead:"NYX — разрабатываемый мессенджер, в основе которого лежат сквозное шифрование и продуманный подход к общению. Личные разговоры должны оставаться личными.",
primaryCta:"Связаться <span>↗</span>",secondaryCta:"Как это работает <span>↓</span>",availability:"В разработке · Сначала Windows · Android и Linux в планах",mockChats:"ЧАТЫ",mockOnline:"● в сети",mockMsg1:"Привет! Ты получил моё сообщение?",mockMsg2:"Да. Приватно и безопасно.",mockCipher:"Сквозное шифрование",
featuresKicker:"Для настоящего общения",featuresTitle:'Всё необходимое.<br><span class="gradient">Ничего лишнего.</span>',featuresLead:"Продуманный набор инструментов для повседневного общения, где приватность заложена в сам принцип защиты сообщений.",
f1t:"Личные сообщения",f1p:"Общение в реальном времени через WebSocket, история переписки и сквозное шифрование.",f2t:"Твой аккаунт",f2p:"Регистрация с подтверждением почты, уникальный юзернейм и персональный профиль.",f3t:"Друзья по выбору",f3p:"Поиск людей по юзернейму и добавление через заявки. Список чатов формируется из друзей.",f4t:"Обмен файлами",f4p:"Отправка файлов до 20 МБ. Медиа шифруется отдельным ключом, который передаётся внутри зашифрованного сообщения.",f5t:"Контроль над сообщениями",f5p:"Редактируй и удаляй собственные сообщения, управляя своей перепиской.",f6t:"Разработка на Rust",f6p:"NYX разрабатывается на Rust, а собственная реализация криптографических механизмов написана на Dart.",
securityKicker:"Приватность — не дополнение",securityTitle:'Сообщения остаются<br><span class="gradient">твоими.</span>',securityLead:"NYX использует компоненты Signal Protocol — X3DH и Double Ratchet — для согласования и обновления ключей шифрования между участниками.",s1:"Сквозное шифрование переписки",s2:"Сервер хранит шифротекст и публичные ключи",s3:"Файлы шифруются отдельным медиаключом",s4:"Криптографическая реализация написана с нуля на Dart",securityNote:"NYX находится в активной разработке. Независимый аудит или сертификация безопасности пока не заявлены.",
sender:"Устройство отправителя",encrypted:"зашифрованные данные",server:"Сервер NYX",serverOnly:"Шифротекст + публичные ключи",receiver:"Устройство получателя",decrypt:"Расшифровка на устройстве",
roadmapKicker:"Что впереди",roadmapTitle:"Развиваемся постепенно.",roadmapLead:"NYX активно разрабатывается. Вот текущее направление — сроки релизов объявим, когда они будут определены.",r1status:"Первая платформа",r1title:"Windows",r1text:"Первая настольная версия NYX с аккаунтами, чатами и обменом файлами.",r2status:"В планах",r2title:"Linux",r2text:"Настольная версия для Linux.",r3status:"В планах",r3title:"macOS",r3text:"Версия для компьютеров Mac.",
faqTitle:"Что стоит знать.",q1:"Можно ли уже скачать NYX?",a1:"Сейчас NYX находится в разработке. Публичная загрузка и даты релиза пока не объявлены.",q2:"Какое шифрование использует NYX?",a2:"Текущая реализация использует компоненты Signal Protocol: X3DH для согласования ключей и Double Ratchet для их последующего обновления.",q3:"Может ли сервер NYX прочитать мои сообщения?",a3:"Задуманный принцип — сквозное шифрование: сервер хранит шифротекст и публичные ключи, а не открытый текст сообщений. Независимый аудит безопасности пока не объявлен.",q4:"Какие платформы планируются?",a4:"Первой платформой является Windows. Также планируются Android и Linux.",navSandbox:"Тестовая версия",
downloadKicker:"Выбор платформы",downloadTitle:'Выбери свою <span class="gradient">платформу.</span>',downloadLead:"Выбери устройство. Первая тестовая сборка готовится для Windows, остальные платформы появятся позже.",platformFirst:"Первая сборка",platformPlanned:"В планах",platformSelected:"Выбрана платформа",platformWindowsTitle:"NYX для Windows",platformWindowsDescription:"Windows 10/11 (64-bit). Первая платформа для тестового релиза.",platformInstallerText:"Быстрая установка, ярлыки на рабочем столе и в меню Пуск.",platformPortableText:"Распакуй и запусти. Установка не требуется.",platformInstallerButton:"Скачать установщик",platformPortableButton:"Скачать Portable",platformInstallerMeta:"NYX_Setup.exe",platformPortableMeta:"NYX_Portable.zip",platformComingTitle:"Пока недоступно",platformComingText:"Сборка для этой платформы ещё не выпущена. Она запланирована на следующий этап.",platformComingButton:"Скоро",
sandboxKicker:"Раздел 06 · Локальная тестовая версия",sandboxTitle:'Локальная тестовая сборка<br><span class="gradient">только для Windows.</span>',sandboxWindowsOnly:"Только для Windows",sandboxLead:"Отдельную тестовую сборку можно будет запускать локально на ПК с Windows. Ниже показаны шесть окон будущей тестовой среды.",sandboxNote:"Это визуальный макет. Файл сборки и инструкция по локальному запуску будут добавлены вместе с готовой тестовой версией.",sandboxW1Title:"Локальный запуск",sandboxW2Title:"Вход в аккаунт",sandboxW3Title:"Список чатов",sandboxW4Title:"Личный диалог",sandboxW5Title:"Передача файлов",sandboxW6Title:"Локальные настройки",sandboxReady:"Ожидание запуска",sandboxEmail:"Электронная почта",sandboxPassword:"Пароль",sandboxSignIn:"Войти в NYX",sandboxLast1:"Увидимся вечером",sandboxLast2:"Отправил файл",sandboxLast3:"Хорошо!",sandboxMessage1:"Привет! Ты здесь?",sandboxMessage2:"Да, я на связи.",sandboxMessage3:"Отлично ✦",sandboxType:"Написать сообщение…",sandboxDrop:"Перетащи файл сюда",sandboxOr:"или выбери на устройстве",sandboxEncrypted:"Зашифрован",sandboxStorage:"Хранение данных",sandboxOnDevice:"На устройстве",sandboxNetwork:"Адрес сервера",sandboxPrivacy:"Режим",sandboxPrivate:"Приватный",sandboxBuildStatus:"Тестовая сборка готовится",sandboxButton:"Скоро",
ctaTitle:"Приватность может быть простой.",ctaButton:"Связаться с нами ↗",copyright:"© 2026 NYX Messenger. В разработке.",footerSecurity:"Безопасность",footerRoadmap:"Планы"
}};
let current="en";
let selectedPlatform="windows";
function renderPlatform(){
  const t=translations[current]||translations.ru;
  const title=document.getElementById("platformTitle");
  const description=document.getElementById("platformDescription");
  const actions=document.getElementById("platformActions");
  if(!title||!description||!actions)return;
  document.querySelectorAll(".platform-option").forEach(button=>{
    const active=button.dataset.platform===selectedPlatform;
    button.classList.toggle("active",active);
    button.setAttribute("aria-selected",String(active));
  });
  if(selectedPlatform==="windows"){
    title.textContent=t.platformWindowsTitle;
    description.textContent=t.platformWindowsDescription;
    actions.innerHTML=`
      <article class="card platform-download-card"><div class="icon">↓</div><h3>NYX Installer</h3><p>${t.platformInstallerText}</p><div class="meta">${t.platformInstallerMeta}</div><a class="btn" href="/downloads/NYX_Setup.exe" download>${t.platformInstallerButton}</a></article>
      <article class="card platform-download-card"><div class="icon">▤</div><h3>NYX Portable</h3><p>${t.platformPortableText}</p><div class="meta">${t.platformPortableMeta}</div><a class="btn ghost" href="/downloads/NYX_Portable.zip" download>${t.platformPortableButton}</a></article>`;
  }else{
    const platformName={linux:"Linux",macos:"macOS",android:"Android"}[selectedPlatform];
    title.textContent=(current==="en"?"NYX for ":"NYX для ")+platformName;
    description.textContent=t.platformComingText;
    actions.innerHTML=`<div class="platform-coming"><strong>${t.platformComingTitle}</strong><p>${t.platformComingText}</p><button class="btn" type="button" disabled>${t.platformComingButton}</button></div>`;
  }
}
function setLanguage(lang){
  const safeLang=translations[lang]?lang:"en";
  current=safeLang;
  document.documentElement.lang=safeLang;
  document.querySelectorAll("[data-i]").forEach(el=>{
    const value=translations[safeLang][el.dataset.i];
    if(value!==undefined) el.textContent=value;
  });
  document.querySelectorAll("[data-html]").forEach(el=>{
    const value=translations[safeLang][el.dataset.html];
    if(value!==undefined) el.innerHTML=value;
  });
  const langButton=document.getElementById("lang");
  if(langButton){langButton.textContent=safeLang==="en"?"RU":"EN";langButton.setAttribute("aria-label",safeLang==="en"?"Switch language to Russian":"Переключить язык на английский");}
  document.title=safeLang==="en"?"NYX Messenger — Private by design":"NYX Messenger — Приватность в основе";
  const description=document.getElementById("metaDescription");
  const ogTitle=document.getElementById("ogTitle");
  const ogDescription=document.getElementById("ogDescription");
  if(description) description.setAttribute("content",translations[safeLang].metaDescription);
  if(ogTitle) ogTitle.setAttribute("content",document.title);
  if(ogDescription) ogDescription.setAttribute("content",translations[safeLang].ogDescription);
  if(menuToggle){const opened=menuToggle.getAttribute("aria-expanded")==="true";menuToggle.setAttribute("aria-label",opened?translations[safeLang].menuClose:translations[safeLang].menuOpen);}
  renderPlatform();
  try{localStorage.setItem("nyx-language",safeLang);}catch(_e){}
}
const langButton=document.getElementById("lang");
if(langButton) langButton.addEventListener("click",()=>{const target=current==="en"?"ru":"en";location.href=location.pathname.replace(/^\/(ru|en)(?=\/|$)/,"/"+target);});
const menuToggle=document.getElementById("menuToggle");
const siteNav=document.getElementById("siteNav");
if(menuToggle && siteNav){
  menuToggle.addEventListener("click",()=>{const opened=siteNav.classList.toggle("open");document.body.classList.toggle("mobile-menu-open",opened);menuToggle.setAttribute("aria-expanded",String(opened));menuToggle.setAttribute("aria-label",opened?translations[current].menuClose:translations[current].menuOpen);menuToggle.textContent=opened?"✕":"☰";});
  siteNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{siteNav.classList.remove("open");document.body.classList.remove("mobile-menu-open");menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label",translations[current].menuOpen);menuToggle.textContent="☰";}));
  document.addEventListener("keydown",event=>{if(event.key==="Escape"){siteNav.classList.remove("open");document.body.classList.remove("mobile-menu-open");menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label",translations[current].menuOpen);menuToggle.textContent="☰";}});
  document.addEventListener("click",event=>{if(siteNav.classList.contains("open") && !siteNav.contains(event.target) && !menuToggle.contains(event.target)){siteNav.classList.remove("open");document.body.classList.remove("mobile-menu-open");menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label",translations[current].menuOpen);menuToggle.textContent="☰";}});
}
setLanguage(document.documentElement.lang === "en" ? "en" : "ru");
document.querySelectorAll(".platform-option").forEach(button=>button.addEventListener("click",()=>{
  selectedPlatform=button.dataset.platform||"windows";
  renderPlatform();
}));
(()=>{
 const pl=document.getElementById("player"); if(!pl)return;
 const audio=document.getElementById("localAudio"), picker=document.getElementById("musicFiles");
 const fill=document.getElementById("fill"), current=document.getElementById("tcur"), duration=document.getElementById("tdur"), scrub=document.getElementById("scrub");
 const title=document.getElementById("trackTitle"), islandTitle=document.getElementById("islandTrack"), meta=document.getElementById("trackMeta"), type=document.getElementById("audioType");
 const playButtons=[document.getElementById("pp")];
 const prev=document.getElementById("prevTrack"), next=document.getElementById("nextTrack"), cover=document.getElementById("audioCover"), list=document.getElementById("playlist");
 let tracks=[], index=-1, coverUrl=null;
 const fmt=v=>{if(!Number.isFinite(v))return "0:00";return Math.floor(v/60)+":"+String(Math.floor(v%60)).padStart(2,"0");};
 function paint(){const has=index>=0&&tracks[index];const playing=!audio.paused&&!audio.ended;pl.classList.toggle("playing",playing);
  playButtons.forEach(b=>{b.disabled=!has;b.innerHTML=playing?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z"/></svg>';});
  prev.disabled=!has;next.disabled=!has;
  title.textContent=has?tracks[index].name:"Выбери свою музыку"; islandTitle.textContent=has?tracks[index].name:"Трек не выбран";
  meta.textContent=has?"Локальный файл · NYX":"Локальное воспроизведение · NYX"; type.textContent=has?(tracks[index].file.name.split(".").pop()||"AUDIO").toUpperCase():"MP3";
  if(!has){cover.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/></svg>';}
  else if(tracks[index].cover){cover.innerHTML='';const img=document.createElement('img');img.alt='Обложка трека';img.src=tracks[index].cover;cover.appendChild(img);}
  else{cover.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/></svg>';}
  list.innerHTML="";
  if(!tracks.length){list.innerHTML='<div class="music-hint">Добавь один или несколько аудиофайлов, чтобы начать.</div>';return;}
  tracks.forEach((track,i)=>{const b=document.createElement("button");b.type="button";b.className=i===index?"active":"";b.textContent=(i===index?"♫  ":"")+track.name;b.addEventListener("click",()=>load(i,true));list.appendChild(b);});
 }
 async function readEmbeddedCover(file){
  try{
   const head=await file.slice(0,10).arrayBuffer(), h=new Uint8Array(head);
   if(h.length<10||String.fromCharCode(...h.slice(0,3))!=="ID3")return null;
   const tagSize=(h[6]<<21)|(h[7]<<14)|(h[8]<<7)|h[9];
   const data=new Uint8Array(await file.slice(10,Math.min(file.size,10+tagSize)).arrayBuffer());
   let pos=0;
   while(pos+10<=data.length){
    const id=String.fromCharCode(...data.slice(pos,pos+4));
    if(!/^[A-Z0-9]{4}$/.test(id))break;
    const size=(data[pos+4]<<24)|(data[pos+5]<<16)|(data[pos+6]<<8)|data[pos+7];
    if(size<=0||pos+10+size>data.length)break;
    if(id==="APIC"){
     const frame=data.slice(pos+10,pos+10+size);let k=1;
     while(k<frame.length&&frame[k]!==0)k++;
     const mime=new TextDecoder().decode(frame.slice(1,k))||"image/jpeg";k++;
     if(k>=frame.length)break;k++; // picture type
     const enc=frame[0];
     if(enc===1||enc===2){while(k+1<frame.length&&(frame[k]!==0||frame[k+1]!==0))k+=2;k+=2;}
     else{while(k<frame.length&&frame[k]!==0)k++;k++;}
     if(k<frame.length)return URL.createObjectURL(new Blob([frame.slice(k)],{type:mime}));
    }
    pos+=10+size;
   }
  }catch(_e){}
  return null;
 }
 function load(i,autoplay){if(!tracks.length)return;index=(i+tracks.length)%tracks.length;audio.src=tracks[index].url;audio.load();paint();if(autoplay)audio.play().catch(()=>paint());}
 function toggle(){if(index<0)return;if(audio.paused)audio.play().catch(()=>{});else audio.pause();}
 playButtons.forEach(b=>b.addEventListener("click",toggle));
 prev.addEventListener("click",()=>{if(index<0||!tracks.length)return;if(audio.currentTime>3){audio.currentTime=0;audio.play().catch(()=>paint());}else{load(index-1,true);}});
 next.addEventListener("click",()=>{if(index<0||!tracks.length)return;load(index+1,true);});
 picker.addEventListener("change",()=>{const chosen=Array.from(picker.files||[]).filter(f=>f.type.startsWith("audio/")||/\.(mp3|wav|flac|m4a|ogg|aac)$/i.test(f.name));if(!chosen.length)return;
  tracks.forEach(t=>{URL.revokeObjectURL(t.url);if(t.cover)URL.revokeObjectURL(t.cover);});tracks=chosen.map(file=>({name:file.name.replace(/\.[^.]+$/,""),file,url:URL.createObjectURL(file),cover:null}));
  tracks.forEach(async (track,i)=>{let art=await readEmbeddedCover(track.file);if(!art&&window.jsmediatags){await new Promise(resolve=>window.jsmediatags.read(track.file,{onSuccess:({tags})=>{const pic=tags.picture;if(pic&&pic.data&&pic.format){const bytes=new Uint8Array(pic.data);art=URL.createObjectURL(new Blob([bytes],{type:pic.format}));}},onError:()=>{}}));}if(art){track.cover=art;if(index===i)paint();}});
  load(0,true);});
 document.getElementById("musicVolume").addEventListener("input",e=>{audio.volume=Number(e.target.value);document.getElementById("volumeValue").textContent=Math.round(audio.volume*100)+"%";});audio.volume=.1;
 audio.addEventListener("play",paint);audio.addEventListener("pause",paint);audio.addEventListener("ended",()=>{if(index<tracks.length-1)load(index+1,true);else paint();});
 audio.addEventListener("loadedmetadata",()=>{duration.textContent=fmt(audio.duration);});
 audio.addEventListener("timeupdate",()=>{current.textContent=fmt(audio.currentTime);duration.textContent=fmt(audio.duration);fill.style.width=(audio.duration?audio.currentTime/audio.duration*100:0)+"%";if(scrub)scrub.style.left=(audio.duration?audio.currentTime/audio.duration*100:0)+"%";});
 document.getElementById("bar").addEventListener("click",e=>{if(!Number.isFinite(audio.duration)||!audio.duration)return;const r=e.currentTarget.getBoundingClientRect();audio.currentTime=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*audio.duration;});
 window.addEventListener("pagehide",()=>tracks.forEach(t=>{URL.revokeObjectURL(t.url);if(t.cover)URL.revokeObjectURL(t.cover);}));
 paint();
})();
/* Scroll reveals: animate smoothly in both directions with subtle card stagger. */
if("IntersectionObserver" in window){
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  document.querySelectorAll(".grid, .roadmap").forEach(group => {
    group.querySelectorAll(".reveal").forEach((el, idx) => {
      el.style.transitionDelay = Math.min(idx * 55, 250) + "ms";
    });
  });
  document.documentElement.classList.add("has-reveal");
  try {
    const syncVisible = () => {
      const vh = window.innerHeight;
      revealItems.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom > 10 && r.top < vh - 10) el.classList.add("visible");
      });
    };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
        else entry.target.classList.remove("visible");
      });
    }, {threshold: 0.02, rootMargin: "0px 0px -1% 0px"});
    revealItems.forEach(el => observer.observe(el));
    requestAnimationFrame(syncVisible);
    window.addEventListener("hashchange", () => setTimeout(syncVisible, 80), { passive: true });
  } catch (_e) {
    document.documentElement.classList.remove("has-reveal");
    revealItems.forEach(el => el.classList.add("visible"));
  }
}

(() => {
  const form=document.getElementById("demoChatForm");
  const input=document.getElementById("demoChatInput");
  const messages=document.getElementById("demoMessages");
  if(!form||!input||!messages)return;
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const value=input.value.trim();
    if(!value)return;
    const bubble=document.createElement("div");
    bubble.className="bubble mine demo-new";
    bubble.textContent=value;
    messages.appendChild(bubble);
    input.value="";
    input.focus();
    const bubbles=messages.querySelectorAll(".bubble.demo-new");
    if(bubbles.length>30)bubbles[0].remove();
    messages.scrollTop=messages.scrollHeight;
  });
})();

/* Yandex.Metrika download goal tracking */
(function(){
  document.addEventListener('click', function(e){
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || typeof window.ym !== 'function') return;
    var h = a.getAttribute('href') || '';
    if (h.indexOf('NYX_Setup.exe') !== -1) ym(114719978, 'reachGoal', 'download_setup');
    else if (h.indexOf('NYX_Portable.zip') !== -1) ym(114719978, 'reachGoal', 'download_portable');
  });
})();
