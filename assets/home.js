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
 const fill=document.getElementById("fill"), curEl=document.getElementById("tcur"), durEl=document.getElementById("tdur"), scrub=document.getElementById("scrub"), bar=document.getElementById("bar");
 const title=document.getElementById("trackTitle"), islandTitle=document.getElementById("islandTrack"), meta=document.getElementById("trackMeta"), type=document.getElementById("audioType");
 const playButtons=[document.getElementById("pp")].filter(Boolean);
 const prev=document.getElementById("prevTrack"), next=document.getElementById("nextTrack"), cover=document.getElementById("audioCover"), list=document.getElementById("playlist");
 const isEn=document.documentElement.lang==="en";
 const PLAY_SVG='<svg class="icon-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 5.4a1.2 1.2 0 0 1 1.83-1.02l10.6 6.6a1.2 1.2 0 0 1 0 2.04l-10.6 6.6A1.2 1.2 0 0 1 7.5 18.6Z"/></svg>';
 const PAUSE_SVG='<svg class="icon-pause" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="3.8" height="14" rx="1.4"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.4"/></svg>';
 const DISC_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3v2"/></svg>';
 let tracks=[], index=-1;
 const fmt=v=>{if(!Number.isFinite(v)||v<0)return "0:00";return Math.floor(v/60)+":"+String(Math.floor(v%60)).padStart(2,"0");};

 // --- Multi-format embedded cover art extractor (MP3 ID3v2.2/2.3/2.4, FLAC, M4A/MP4, OGG/Opus) ---
 function sniffImageMime(bytes){
  if(!bytes||bytes.length<12)return null;
  const maxScan=Math.min(bytes.length-12,64);
  for(let off=0;off<=maxScan;off++){
   if(bytes[off]===0xFF&&bytes[off+1]===0xD8&&bytes[off+2]===0xFF)return {mime:"image/jpeg",offset:off};
   if(bytes[off]===0x89&&bytes[off+1]===0x50&&bytes[off+2]===0x4E&&bytes[off+3]===0x47)return {mime:"image/png",offset:off};
   if(bytes[off]===0x47&&bytes[off+1]===0x49&&bytes[off+2]===0x46&&bytes[off+3]===0x38)return {mime:"image/gif",offset:off};
   if(bytes[off]===0x52&&bytes[off+1]===0x49&&bytes[off+2]===0x46&&bytes[off+3]===0x46&&bytes[off+8]===0x57&&bytes[off+9]===0x45&&bytes[off+10]===0x42&&bytes[off+11]===0x50)return {mime:"image/webp",offset:off};
  }
  return null;
 }
 function makeCoverUrl(rawBytes,hintMime){
  const sniff=sniffImageMime(rawBytes);
  if(!sniff)return null;
  const imgData=sniff.offset?rawBytes.subarray(sniff.offset):rawBytes;
  const mime=sniff.mime||(hintMime&&hintMime.includes("/")?hintMime:"image/jpeg");
  return URL.createObjectURL(new Blob([imgData],{type:mime}));
 }
 function deunsync(bytes){
  const out=new Uint8Array(bytes.length);let j=0;
  for(let i=0;i<bytes.length;i++){
   out[j++]=bytes[i];
   if(bytes[i]===0xFF&&i+1<bytes.length&&bytes[i+1]===0x00)i++;
  }
  return out.subarray(0,j);
 }
 function readU32(b,o){return ((b[o]<<24)|(b[o+1]<<16)|(b[o+2]<<8)|b[o+3])>>>0;}
 function readSynchsafe(b,o){return (((b[o]&0x7F)<<21)|((b[o+1]&0x7F)<<14)|((b[o+2]&0x7F)<<7)|(b[o+3]&0x7F))>>>0;}
 function ascii(b,s,e){let r="";for(let i=s;i<e;i++)r+=String.fromCharCode(b[i]);return r;}

 async function extractID3Cover(file){
  const h=new Uint8Array(await file.slice(0,10).arrayBuffer());
  if(h.length<10||ascii(h,0,3)!=="ID3")return null;
  const ver=h[3], flags=h[5];
  const tagSize=readSynchsafe(h,6);
  const readEnd=Math.min(file.size,10+Math.min(tagSize,24*1024*1024));
  let data=new Uint8Array(await file.slice(10,readEnd).arrayBuffer());
  if((flags&0x80)&&ver<4)data=deunsync(data);
  let pos=0;
  if(flags&0x40){
   if(pos+4>data.length)return null;
   const extSize=ver>=4?readSynchsafe(data,pos):readU32(data,pos)+4;
   pos+=extSize;
  }
  if(ver===2){
   while(pos+6<=data.length){
    const id=ascii(data,pos,pos+3);
    if(!/^[A-Z0-9]{3}$/.test(id))break;
    const size=(data[pos+3]<<16)|(data[pos+4]<<8)|data[pos+5];
    if(size<=0||pos+6+size>data.length)break;
    if(id==="PIC"){
     const f=data.subarray(pos+6,pos+6+size);
     const enc=f[0]; let k=5;
     if(enc===1||enc===2){while(k+1<f.length&&(f[k]!==0||f[k+1]!==0))k+=2;k+=2;}
     else{while(k<f.length&&f[k]!==0)k++;k++;}
     const url=makeCoverUrl(f.subarray(k),ascii(f,1,4)==="PNG"?"image/png":"image/jpeg");
     if(url)return url;
    }
    pos+=6+size;
   }
   return null;
  }
  while(pos+10<=data.length){
   const id=ascii(data,pos,pos+4);
   if(!/^[A-Z0-9]{4}$/.test(id))break;
   let size=ver>=4?readSynchsafe(data,pos+4):readU32(data,pos+4);
   if(ver>=4&&(size<=0||pos+10+size>data.length)){
    const alt=readU32(data,pos+4);
    if(alt>0&&pos+10+alt<=data.length)size=alt;
   }
   if(size<=0||pos+10+size>data.length)break;
   const fFlags=data[pos+9];
   if(id==="APIC"){
    let f=data.subarray(pos+10,pos+10+size);
    if(ver>=4&&((flags&0x80)||(fFlags&0x02)))f=deunsync(f);
    let k=(ver>=4&&(fFlags&0x01))?4:0;
    const enc=f[k++];
    const mimeStart=k;
    while(k<f.length&&f[k]!==0)k++;
    const mime=ascii(f,mimeStart,k)||"image/jpeg";
    k+=2; // null + picture type
    if(enc===1||enc===2){while(k+1<f.length&&(f[k]!==0||f[k+1]!==0))k+=2;k+=2;}
    else{while(k<f.length&&f[k]!==0)k++;k++;}
    const url=makeCoverUrl(f.subarray(k),mime);
    if(url)return url;
   }
   pos+=10+size;
  }
  return null;
 }

 function parseFlacPictureBlock(b){
  if(b.length<32)return null;
  let k=4; // skip picture type
  const mimeLen=readU32(b,k);k+=4;
  if(k+mimeLen+4>b.length)return null;
  const mime=ascii(b,k,k+mimeLen);k+=mimeLen;
  const descLen=readU32(b,k);k+=4+descLen+16; // desc + w/h/depth/colors
  if(k+4>b.length)return null;
  const dataLen=readU32(b,k);k+=4;
  if(dataLen<=0||k+dataLen>b.length)return null;
  return makeCoverUrl(b.subarray(k,k+dataLen),mime);
 }

 async function extractFlacCover(file){
  const head=new Uint8Array(await file.slice(0,4).arrayBuffer());
  if(ascii(head,0,4)!=="fLaC")return null;
  let pos=4;
  while(pos+4<=file.size){
   const bh=new Uint8Array(await file.slice(pos,pos+4).arrayBuffer());
   const isLast=(bh[0]&0x80)!==0, bType=bh[0]&0x7F;
   const len=(bh[1]<<16)|(bh[2]<<8)|bh[3];
   pos+=4;
   if(bType===6&&len>0&&len<24*1024*1024){
    const block=new Uint8Array(await file.slice(pos,pos+len).arrayBuffer());
    const url=parseFlacPictureBlock(block);
    if(url)return url;
   }
   pos+=len;
   if(isLast)break;
  }
  return null;
 }

 async function extractMp4Cover(file){
  const head=new Uint8Array(await file.slice(0,12).arrayBuffer());
  if(head.length<12||ascii(head,4,8)!=="ftyp")return null;
  async function findBox(start,end,target){
   let pos=start;
   while(pos+8<=end){
    const bh=new Uint8Array(await file.slice(pos,pos+16).arrayBuffer());
    let size=readU32(bh,0), hdr=8;
    const name=ascii(bh,4,8);
    if(size===1&&bh.length>=16){size=readU32(bh,8)*4294967296+readU32(bh,12);hdr=16;}
    else if(size===0)size=end-pos;
    if(size<hdr||pos+size>end)break;
    if(name===target)return {start:pos+hdr,end:pos+size};
    pos+=size;
   }
   return null;
  }
  const moov=await findBox(0,file.size,"moov"); if(!moov)return null;
  const udta=await findBox(moov.start,moov.end,"udta"); if(!udta)return null;
  const meta=await findBox(udta.start,udta.end,"meta"); if(!meta)return null;
  const ilst=await findBox(meta.start+4,meta.end,"ilst"); if(!ilst)return null;
  const covr=await findBox(ilst.start,ilst.end,"covr"); if(!covr)return null;
  const dataBox=await findBox(covr.start,covr.end,"data"); if(!dataBox||dataBox.end-dataBox.start<=8)return null;
  const raw=new Uint8Array(await file.slice(dataBox.start+8,Math.min(dataBox.end,dataBox.start+24*1024*1024)).arrayBuffer());
  return makeCoverUrl(raw,"image/jpeg");
 }

 async function extractOggCover(file){
  const chunk=new Uint8Array(await file.slice(0,Math.min(file.size,1024*1024)).arrayBuffer());
  if(chunk.length<32||ascii(chunk,0,4)!=="OggS")return null;
  const marker="METADATA_BLOCK_PICTURE=";
  const txt=new TextDecoder("latin1").decode(chunk);
  const idx=txt.indexOf(marker);
  if(idx===-1)return null;
  let end=idx+marker.length;
  while(end<txt.length&&/[A-Za-z0-9+/=]/.test(txt[end]))end++;
  const b64=txt.slice(idx+marker.length,end);
  if(b64.length<44)return null;
  try{
   const bin=atob(b64);
   const bytes=new Uint8Array(bin.length);
   for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
   return parseFlacPictureBlock(bytes);
  }catch(_e){return null;}
 }

 async function readEmbeddedCover(file){
  try{
   let url=await extractID3Cover(file);
   if(url)return url;
   url=await extractFlacCover(file);
   if(url)return url;
   url=await extractMp4Cover(file);
   if(url)return url;
   url=await extractOggCover(file);
   if(url)return url;
  }catch(_e){}
  if(window.jsmediatags){
   return await new Promise(resolve=>{
    try{
     window.jsmediatags.read(file,{
      onSuccess:({tags})=>{
       const pic=tags&&tags.picture;
       if(pic&&pic.data){
        resolve(makeCoverUrl(new Uint8Array(pic.data),pic.format||"image/jpeg"));
       }else resolve(null);
      },
      onError:()=>resolve(null)
     });
    }catch(_e){resolve(null);}
   });
  }
  return null;
 }

 function paint(){
  const has=index>=0&&Boolean(tracks[index]);
  const playing=has&&!audio.paused&&!audio.ended;
  pl.classList.toggle("playing",playing);
  playButtons.forEach(b=>{b.disabled=!has;b.innerHTML=playing?PAUSE_SVG:PLAY_SVG;});
  if(prev)prev.disabled=!has;
  if(next)next.disabled=!has;
  title.textContent=has?tracks[index].name:(isEn?"Choose your music":"Выбери свою музыку");
  if(islandTitle)islandTitle.textContent=has?tracks[index].name:(isEn?"No track selected":"Трек не выбран");
  meta.textContent=has?(isEn?"Local file · NYX":"Локальный файл · NYX"):(isEn?"Local playback · NYX":"Локальное воспроизведение · NYX");
  type.textContent=has?(tracks[index].file.name.split(".").pop()||"AUDIO").toUpperCase().slice(0,5):"MP3";
  if(has&&tracks[index].cover){
   cover.classList.add("has-cover");
   cover.innerHTML="";
   const img=document.createElement("img");
   img.alt=isEn?"Track cover":"Обложка трека";
   img.src=tracks[index].cover;
   cover.appendChild(img);
  }else{
   cover.classList.remove("has-cover");
   cover.innerHTML=DISC_SVG;
  }
  list.innerHTML="";
  if(!tracks.length){
   list.innerHTML='<div class="music-hint">'+(isEn?"Add one or more audio files to get started.":"Добавь один или несколько аудиофайлов, чтобы начать.")+"</div>";
   return;
  }
  tracks.forEach((track,i)=>{
   const b=document.createElement("button");
   b.type="button";
   b.className=i===index?"active":"";
   b.textContent=(i===index?"♫  ":"")+track.name;
   b.addEventListener("click",()=>load(i,true));
   list.appendChild(b);
  });
 }

 function revokeAll(){tracks.forEach(t=>{URL.revokeObjectURL(t.url);if(t.cover)URL.revokeObjectURL(t.cover);});}
 function addFiles(fileList){
  const chosen=Array.from(fileList||[]).filter(f=>(f.type&&f.type.startsWith("audio/"))||/\.(mp3|wav|flac|m4a|ogg|aac|opus)$/i.test(f.name));
  if(!chosen.length)return;
  revokeAll();
  tracks=chosen.map(file=>({name:file.name.replace(/\.[^.]+$/,""),file,url:URL.createObjectURL(file),cover:null}));
  tracks.forEach(async (track,i)=>{
   const art=await readEmbeddedCover(track.file);
   if(art&&tracks[i]===track){
    track.cover=art;
    if(index===i)paint();
   }
  });
  load(0,true);
 }
 function load(i,autoplay){if(!tracks.length)return;index=(i+tracks.length)%tracks.length;audio.src=tracks[index].url;audio.load();paint();if(autoplay)audio.play().catch(()=>paint());}
 function toggle(){if(index<0)return;if(audio.paused)audio.play().catch(()=>paint());else audio.pause();}
 playButtons.forEach(b=>b.addEventListener("click",toggle));
 if(prev)prev.addEventListener("click",()=>{if(index<0||!tracks.length)return;if(audio.currentTime>3){audio.currentTime=0;audio.play().catch(()=>paint());}else{load(index-1,true);}});
 if(next)next.addEventListener("click",()=>{if(index<0||!tracks.length)return;load(index+1,true);});
 if(picker)picker.addEventListener("change",()=>{addFiles(picker.files);picker.value="";});
 let dragDepth=0;
 pl.addEventListener("dragenter",e=>{e.preventDefault();dragDepth++;pl.classList.add("drag-over");});
 pl.addEventListener("dragover",e=>{e.preventDefault();if(e.dataTransfer)e.dataTransfer.dropEffect="copy";});
 pl.addEventListener("dragleave",e=>{e.preventDefault();dragDepth=Math.max(0,dragDepth-1);if(dragDepth===0)pl.classList.remove("drag-over");});
 pl.addEventListener("drop",e=>{e.preventDefault();dragDepth=0;pl.classList.remove("drag-over");if(e.dataTransfer&&e.dataTransfer.files)addFiles(e.dataTransfer.files);});
 const volInput=document.getElementById("musicVolume"), volVal=document.getElementById("volumeValue");
 if(volInput){volInput.addEventListener("input",e=>{audio.volume=Number(e.target.value);if(volVal)volVal.textContent=Math.round(audio.volume*100)+"%";});audio.volume=0.1;}
 audio.addEventListener("play",paint);audio.addEventListener("pause",paint);audio.addEventListener("ended",()=>{if(index<tracks.length-1)load(index+1,true);else paint();});
 audio.addEventListener("loadedmetadata",()=>{durEl.textContent=fmt(audio.duration);});
 audio.addEventListener("timeupdate",()=>{curEl.textContent=fmt(audio.currentTime);durEl.textContent=fmt(audio.duration);const pct=audio.duration?audio.currentTime/audio.duration*100:0;fill.style.width=pct+"%";if(scrub)scrub.style.left=pct+"%";});
 if(bar){
  let scrubbing=false;
  const seek=x=>{if(!Number.isFinite(audio.duration)||!audio.duration)return;const r=bar.getBoundingClientRect();audio.currentTime=Math.max(0,Math.min(1,(x-r.left)/r.width))*audio.duration;};
  bar.addEventListener("pointerdown",e=>{scrubbing=true;if(bar.setPointerCapture)bar.setPointerCapture(e.pointerId);seek(e.clientX);});
  bar.addEventListener("pointermove",e=>{if(scrubbing)seek(e.clientX);});
  bar.addEventListener("pointerup",()=>{scrubbing=false;});
  bar.addEventListener("pointercancel",()=>{scrubbing=false;});
 }
 window.addEventListener("pagehide",revokeAll);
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
