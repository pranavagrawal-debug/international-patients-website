/* Language switcher. Translates the WHOLE page (including text added later by scripts)
   with Google's website translator, driven by our own gold dropdown.
   To add a language, add a row to LANGS: [Google code, name in that language, short code]. */
(function(){
var LANGS=[['en','English','EN'],['ar','العربية','AR'],['fr','Français','FR'],['ru','Русский','RU'],['es','Español','ES'],['pt','Português','PT'],
['de','Deutsch','DE'],['it','Italiano','IT'],['nl','Nederlands','NL'],['tr','Türkçe','TR'],['fa','فارسی','FA'],['ur','اردو','UR'],['ps','پښتو','PS'],
['uz','Oʻzbek','UZ'],['kk','Қазақ','KK'],['ky','Кыргызча','KY'],['tg','Тоҷикӣ','TG'],['az','Azərbaycan','AZ'],['mn','Монгол','MN'],
['bn','বাংলা','BN'],['ne','नेपाली','NE'],['si','සිංහල','SI'],['my','မြန်မာ','MY'],['hi','हिन्दी','HI'],['sw','Kiswahili','SW'],
['am','አማርኛ','AM'],['so','Soomaali','SO'],['ha','Hausa','HA'],['yo','Yorùbá','YO'],['id','Bahasa Indonesia','ID'],['ms','Bahasa Melayu','MS'],
['th','ไทย','TH'],['vi','Tiếng Việt','VI'],['zh-CN','中文','ZH'],['ja','日本語','JA'],['ko','한국어','KO'],['he','עברית','HE'],['el','Ελληνικά','EL'],['pl','Polski','PL'],['uk','Українська','UK']];
var RTL={ar:1,fa:1,ur:1,ps:1,he:1};
function ck(n){var m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));return m?decodeURIComponent(m[1]):''}
function fromCookie(){var v=ck('googtrans');var m=v&&v.match(/^\/en\/(.+)$/);return m?m[1]:'en'}
var q=new URLSearchParams(location.search).get('lang');
var cur=q||fromCookie()||'en';
if(!LANGS.some(function(l){return l[0]===cur}))cur='en';
function find(c){for(var i=0;i<LANGS.length;i++)if(LANGS[i][0]===c)return LANGS[i];return LANGS[0]}
function setCookie(c){
  var host=location.hostname,parts=host.split('.'),doms=['',host];if(parts.length>2)doms.push('.'+parts.slice(-2).join('.'));else doms.push('.'+host);
  doms.forEach(function(dm){var d=dm?';domain='+dm:'';
    if(c==='en')document.cookie='googtrans=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+d;
    else document.cookie='googtrans=/en/'+c+';path=/'+d});
}
function dirFor(c){document.documentElement.dir=RTL[c]?'rtl':'ltr';document.documentElement.classList.toggle('ta-tr',c!=='en')}
if(q)setCookie(q);
dirFor(cur);
/* Hide Google's own bar, tooltips and highlight; keep our layout where it was. */
var st=document.createElement('style');
st.textContent='.goog-te-banner-frame,.skiptranslate>iframe,iframe.skiptranslate,#goog-gt-tt,.goog-te-balloon-frame,.goog-tooltip,.goog-te-spinner-pos,#gt_hidden,.VIpgJd-ZVi9od-ORHb-OEVmcd,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf,.VIpgJd-yAWNEb-L7lbkb{display:none!important}'+
 'body{top:0!important;position:static!important}font{background:none!important;box-shadow:none!important}.goog-text-highlight{background:none!important;box-shadow:none!important}'+
 '.langbox{position:relative;font:600 13px system-ui,sans-serif}.langbox button{border:1.5px solid #c59d5f;background:#fff;border-radius:999px;padding:9px 14px;cursor:pointer;font:inherit;color:#1d1d1b;white-space:nowrap}'+
 '#langList{position:absolute;top:44px;right:0;z-index:500;background:#fff;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:6px;width:min(440px,92vw);max-height:min(70vh,520px);overflow:auto;display:grid;grid-template-columns:1fr 1fr;gap:2px}#langList[hidden]{display:none}'+
 '#langList a{display:flex;justify-content:space-between;gap:12px;padding:9px 12px;border-radius:10px;color:#1d1d1b;text-decoration:none}#langList a:hover,#langList a.on{background:#f4ecdd}#langList i{font-style:normal;color:#999;font-weight:500}'+
 '[dir=rtl] #langList{right:auto;left:0}[dir=rtl] .bm-img,[dir=rtl] .imap,[dir=rtl] .hs-arrow,[dir=rtl] .hs-dots{direction:ltr}'+
 /* Translated text is often longer: let things wrap instead of overlapping. */
 '.ta-tr .tq{white-space:normal!important;flex-wrap:wrap}.ta-tr .tq-opts{flex-wrap:wrap}.ta-tr .btn,.ta-tr .hlink{white-space:normal}'+
 '.ta-tr .ta-hdr nav{flex-wrap:wrap;row-gap:4px;column-gap:16px!important}.ta-tr .ta-hdr nav a{font-size:13px!important;text-align:center}'+
 '.ta-tr h1,.ta-tr h2,.ta-tr h3,.ta-tr p,.ta-tr li,.ta-tr a,.ta-tr span,.ta-tr b,.ta-tr button{overflow-wrap:break-word}'+
 '.ta-tr .hstats{flex-wrap:wrap}.ta-tr [style*="white-space:nowrap"]{white-space:normal!important}'+
 '[dir=rtl] .hero-copy,[dir=rtl] .sec{text-align:right}[dir=rtl] .eyebrow:before{order:2}';
document.head.appendChild(st);
function build(){
  var nav=document.querySelector('nav');if(!nav||document.getElementById('langBox'))return;
  var d=document.createElement('div');d.id='langBox';d.className='langbox notranslate';d.setAttribute('translate','no');
  d.innerHTML='<button type="button" id="langBtn" aria-haspopup="true"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-4px"><circle cx="12" cy="12" r="10.5" fill="#2f7fd1"/><path d="M5 7c2-2 4-2.5 6-1.5 1 .6.5 2-.8 2.6-1.600.7-1 2.500-2.500 3.200C6.500 11.800 5.500 11 4 11.500 3.800 9.800 4.200 8.300 5 7zM13.500 13c1.800-.8 3.500-.2 4.500 1 1 1.300.2 2.800-.8 4-1.200 1.400-2.600 2-3.700 1.500-1.200-.6-.5-2.200-1.200-3.200-.6-1 .2-2.600 1.200-3.300zM15 3.800c2 .6 3.600 1.800 4.600 3.600-1.200.6-2.800.8-3.600-.2-.8-1-1.600-2-1-3.400z" fill="#43a85b"/><circle cx="12" cy="12" r="10.5" fill="none" stroke="#1b5aa0" stroke-width="1.2"/></svg> <span id="langCode">'+find(cur)[2]+'</span> ▾</button><div id="langList" hidden>'+
    LANGS.map(function(l){return '<a href="#" data-l="'+l[0]+'"'+(l[0]===cur?' class="on"':'')+' lang="'+l[0]+'"><b>'+l[1]+'</b><i>'+l[2]+'</i></a>'}).join('')+'</div>';
  nav.insertAdjacentElement('afterend',d);
  document.getElementById('langBtn').onclick=function(e){e.stopPropagation();var l=document.getElementById('langList');l.hidden=!l.hidden};
  document.addEventListener('click',function(){var l=document.getElementById('langList');if(l)l.hidden=true});
  [].forEach.call(d.querySelectorAll('[data-l]'),function(a){a.onclick=function(e){e.preventDefault();choose(a.getAttribute('data-l'))}});
  [].forEach.call(document.querySelectorAll('.brand'),function(b){b.classList.add('notranslate')});
}
function choose(c){
  setCookie(c);
  if(c==='en'||!combo()){location.reload();return}
  cur=c;dirFor(c);document.getElementById('langCode').textContent=find(c)[2];
  [].forEach.call(document.querySelectorAll('#langList a'),function(a){a.classList.toggle('on',a.getAttribute('data-l')===c)});
  var s=combo();s.value=c;s.dispatchEvent(new Event('change'));
}
function combo(){return document.querySelector('select.goog-te-combo')}
window.taGT=function(){
  new google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false,includedLanguages:LANGS.map(function(l){return l[0]}).filter(function(c){return c!=='en'}).join(',')},'gt_hidden');
};
function load(){
  var h=document.createElement('div');h.id='gt_hidden';document.body.appendChild(h);
  var sc=document.createElement('script');sc.src='https://translate.googleapis.com/translate_a/element.js?cb=taGT';sc.async=true;document.body.appendChild(sc);
}
function init(){build();load()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* ---- Responsive layer: phones, tablets, split-screen. Injected on every page. ---- */
(function(){
var css=`
*{box-sizing:border-box}img,video,svg{max-width:100%}
.bar,.h,.img,.card,[style*="width:"]{max-width:100%}
html,body{max-width:100%;overflow-x:clip}
.ta-menu{display:none;background:#fff;border:1.5px solid #c59d5f;color:#222;border-radius:10px;font:600 13px Montserrat,system-ui,sans-serif;padding:9px 14px;cursor:pointer}
@media(max-width:1100px){
 .sec{padding-left:32px!important;padding-right:32px!important}
 div[style*="padding:0 64px"]{padding-left:28px!important;padding-right:28px!important}
 .hero{padding-left:32px!important;padding-right:32px!important}.hs-dots{right:32px!important}
 [style*="grid-template-columns:repeat(5"]{grid-template-columns:repeat(3,minmax(0,1fr))!important}
 [style*="grid-template-columns:repeat(4"]{grid-template-columns:repeat(2,minmax(0,1fr))!important}
}
@media(max-width:960px){
 [style*="bottom:36px"][style*="z-index:2"]{left:20px!important;right:20px!important;flex-wrap:wrap;max-width:none!important}
 [style*="bottom:36px"][style*="z-index:2"]>div{min-width:0!important}
 [style*="bottom:36px"][style*="z-index:2"] div[style*="display:flex;gap:8px"]{flex-wrap:wrap}
 [style*="bottom:36px"][style*="z-index:2"]>div:first-child{width:100%;flex-direction:row!important;justify-content:space-between;align-items:center}
 [style*="bottom:36px"][style*="z-index:2"]>a.btn{margin:0 14px 14px!important}
 .hero{padding-bottom:72px!important}.hs-arrow{display:none!important}.hs-dots{bottom:28px!important}
 .ta-hdr{height:auto!important;min-height:64px;flex-wrap:wrap;gap:10px;padding-top:10px!important;padding-bottom:10px!important;position:relative}
 .ta-hdr nav{display:none!important;order:5;width:100%;flex-direction:column;gap:0!important;background:#fff;border-top:1px solid #eee}
 .ta-hdr.open nav{display:flex!important}
 .ta-hdr nav a{padding:13px 4px;border-bottom:1px solid #f0ece3;font-size:15px}
 .ta-hdr .ta-menu{display:block;margin-left:auto}
 .ta-hdr>a.btn{display:none}
 .ta-hdr.open>a.btn{display:block;order:6;width:100%}
 .bm-grid{grid-template-columns:1fr!important}
 [style*="grid-template-columns:repeat(3"],[style*="grid-template-columns:1fr 1fr"],[style*="grid-template-columns:2fr"],[style*="grid-template-columns:1fr 2fr"],[style*="grid-template-columns:3fr"]{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:20px!important}
}
@media(max-width:640px){
 .sec{padding:44px 16px 40px!important}
 div[style*="padding:0 64px"]{padding-left:14px!important;padding-right:14px!important}
 .brand img{height:32px!important}.brand small{display:none}
 .hero{padding:56px 16px 72px!important;min-height:0!important}.hero h1{font-size:32px!important}.hero .lead{font-size:15px!important}.hs-dots{right:16px!important;bottom:28px!important}
 [style*="grid-template-columns:repeat("],[style*="grid-template-columns:1fr"],[style*="grid-template-columns:2fr"],[style*="grid-template-columns:3fr"],[style*="grid-template-columns:minmax"]{grid-template-columns:minmax(0,1fr)!important;gap:16px!important}
 .jr-steps{grid-template-columns:repeat(2,minmax(0,1fr))!important}
 h1{font-size:30px!important;line-height:1.15!important}h2{font-size:24px!important}
 .btn{padding:12px 16px}
 [style*="display:flex"][style*="gap"]:not(.ta-hdr):not(nav):not(.jr-top):not(.dr-track){flex-wrap:wrap}
 table{display:block;overflow-x:auto}
 input,select,textarea{max-width:100%;font-size:16px}
}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function hdr(){var n=document.querySelector('nav');if(!n)return;var h=n.parentElement;if(!h||h.classList.contains('ta-hdr'))return;h.classList.add('ta-hdr');
 var b=document.createElement('button');b.className='ta-menu';b.type='button';b.textContent='☰ Menu';b.setAttribute('aria-label','Menu');
 b.onclick=function(){h.classList.toggle('open')};h.insertBefore(b,n.nextSibling)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',hdr);else hdr();
})();

/* ---- Site chrome: ordered menu, sticky header, floating contact buttons, footer. Injected on every page. ---- */
(function(){
var WA='https://api.whatsapp.com/send/?phone=919220472227&text&type=phone_number&app_absent=0',
IG='https://www.instagram.com/trueartis.official',YT='https://www.youtube.com/@trueartis.official',EM='mailto:hello@trueartis.com';
var ic={
 wa:'<svg viewBox="0 0 24 24" width="24" height="24" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.1-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.200-.4.700-1.300.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.800 11.900 11.900 0 0 0 4.600 4.100c1.700.7 2.400.8 3.200.7a2.700 2.700 0 0 0 1.800-1.300 2.200 2.200 0 0 0 .2-1.300c-.1-.1-.2-.2-.4-.3z"/></svg>',
 ig:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.500" cy="6.500" r="1" fill="#fff"/></svg>',
 em:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
 yt:'<svg viewBox="0 0 24 24" width="22" height="22" fill="#fff"><path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.800 2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.800zM10 15V9l5.200 3z"/></svg>'};
var css=`
html{scroll-padding-top:96px;scroll-behavior:smooth}
.ta-hdr{position:sticky!important;top:0;z-index:200;background:#fff;box-shadow:0 2px 14px rgba(0,0,0,.08)}
.ta-hdr nav{display:flex;flex:1 1 auto;justify-content:space-evenly;gap:0!important;padding:0 12px;min-width:0}.ta-hdr nav a{padding:0 8px}.ta-hdr nav a,.ta-hdr>a.btn,.ta-hdr .brand small,.langbox button{white-space:nowrap}.ta-hdr .langbox{flex:none;margin-right:6px}
.ta-hdr{gap:18px!important}.ta-hdr>a.btn{margin-left:10px!important}.ta-hdr .langbox{margin-right:10px!important}
.ta-hdr nav a.cur{color:#aa6d2b;font-weight:700}
.tag{display:none!important}
body>div[style*="max-width:1280px"]{max-width:none!important}
@media(min-width:1101px){
.sec,.hero{padding-left:max(64px,calc((100% - 1280px)/2))!important;padding-right:max(64px,calc((100% - 1280px)/2))!important}
.hero{padding-left:max(112px,calc((100% - 1640px)/2))!important;padding-right:max(112px,calc((100% - 1640px)/2))!important}
.hero>div[style*="left:64px"]{left:max(112px,calc((100% - 1280px)/2))!important}
}
.ta-enq{position:fixed;left:0;top:50%;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl;z-index:290;background:#aa6d2b;color:#fff!important;font:600 13px Montserrat,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:20px 12px;border-radius:12px 0 0 12px;box-shadow:0 6px 18px rgba(0,0,0,.28);text-decoration:none!important;transition:background .2s,padding .2s}
.ta-enq:hover{background:#c59d5f;padding-left:16px;padding-right:16px}
.ta-hdr{padding-left:max(clamp(16px,2.4vw,40px),calc((100% - 1280px)/2 + 24px))!important;padding-right:max(clamp(16px,2.4vw,40px),calc((100% - 1280px)/2 + 24px))!important}
.ta-float{position:fixed;right:14px;top:50%;transform:translateY(-50%);z-index:300;display:flex;flex-direction:column;gap:10px}
.ta-float a{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,.28);transition:transform .2s;text-decoration:none!important;position:relative}
.ta-float a:hover{transform:scale(1.1)}.ta-float .t{display:none}
.ta-float .y{background:#e62117}.ta-float .w{background:#25d366}.ta-float .i{background:linear-gradient(45deg,#f09433,#dc2743 55%,#bc1888)}.ta-float .e{background:#aa6d2b}
.ta-float a:after{content:attr(data-t);position:absolute;right:58px;background:#222;color:#fff;font:600 12px Montserrat,system-ui,sans-serif;padding:6px 10px;border-radius:6px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s}
.ta-float a:hover:after{opacity:1}
.hs-prev{left:52px!important}
.hs-next{right:84px!important}
.ta-foot{background:#0d0a07;color:#d8cdbb;font:400 13px/1.7 Montserrat,system-ui,sans-serif}
.ta-foot a{color:#d8cdbb;text-decoration:none}.ta-foot a:hover{color:#c59d5f}
.ta-cta{background:#3a3126;padding:44px 64px;display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap}
.ta-cta small{display:block;color:#c59d5f;font:600 11px Montserrat,system-ui;letter-spacing:.2em;text-transform:uppercase}
.ta-cta h3{font:400 30px Marcellus,Georgia,serif;color:#fff;margin:8px 0 6px}.ta-cta h3 i{color:#c59d5f}
.ta-cta p{margin:0;color:#d8cdbb}
.ta-cta .bs{display:flex;gap:12px;flex-wrap:wrap}
.ta-b{display:inline-block;padding:13px 22px;border-radius:6px;font:600 13px Montserrat,system-ui!important;border:1.5px solid #c59d5f}
.ta-b.g{background:#c59d5f;color:#1a140c!important}.ta-b.o{color:#fff!important}
.ta-fg{display:grid;grid-template-columns:1.3fr 1fr 1fr 1.3fr;gap:40px;padding:56px 64px 36px;max-width:1280px;margin:0 auto}
.ta-foot h4{font:400 17px Marcellus,Georgia,serif;color:#c59d5f;margin:0 0 14px;padding-bottom:8px;border-bottom:2px solid #aa6d2b;display:inline-block}
.ta-foot ul{list-style:none;margin:0;padding:0}.ta-foot li{margin:0 0 9px}.ta-foot li a:before{content:"› ";color:#c59d5f}
.ta-foot img{height:46px;background:#fff;padding:6px 12px;border-radius:8px;margin-bottom:14px;display:block}
.ta-soc{display:flex;gap:10px;margin-top:16px}.ta-soc a{width:40px;height:40px;border-radius:50%;border:1px solid #5a4a33;display:flex;align-items:center;justify-content:center}.ta-soc a:hover{background:#aa6d2b}
.ta-ct div{margin:0 0 12px}.ta-ct b{color:#fff;display:block}
.ta-legal{border-top:1px solid #2a2218;text-align:center;padding:18px 20px;font-size:12px;color:#9a8f7e}
@media(max-width:1200px){.ta-hdr{height:auto!important;min-height:64px;flex-wrap:wrap;gap:10px;padding-top:10px!important;padding-bottom:10px!important}.ta-hdr nav{display:none!important;order:5;width:100%;flex:none;flex-direction:column;justify-content:flex-start;padding:0;background:#fff;border-top:1px solid #eee}.ta-hdr.open nav{display:flex!important}.ta-hdr nav a{padding:13px 4px;border-bottom:1px solid #f0ece3;font-size:15px!important}.ta-hdr .ta-menu{display:block;margin-left:auto}.ta-hdr>a.btn{display:none}.ta-hdr.open>a.btn{display:block;order:6;width:100%}}
@media(max-width:1280px){.ta-hdr nav{gap:0!important}.ta-hdr nav a{padding:0 6px}.ta-hdr nav a{font-size:13px!important}.ta-hdr>a.btn{padding:10px 12px!important;font-size:12px!important}}
@media(max-width:960px){.ta-fg{grid-template-columns:1fr 1fr;padding:40px 28px 24px}.ta-cta{padding:36px 28px}.hs-next{right:76px!important}}
@media(max-width:800px){.hero{padding-left:24px!important;padding-right:24px!important}.hero>div[style*="left:64px"]{left:20px!important}}
@media(min-width:761px) and (max-width:1200px){.ta-hdr>a.btn{display:block!important;padding:9px 14px!important;font-size:12px!important;margin-left:0!important}}
@media(max-width:640px){.ta-enq{top:auto;bottom:16px;left:12px;transform:none;writing-mode:horizontal-tb;border-radius:30px;padding:12px 18px;font-size:12px}.ta-enq:hover{padding:12px 18px}
.ta-fg{grid-template-columns:1fr;padding:34px 18px 20px}.ta-cta{padding:30px 18px}.ta-cta h3{font-size:23px}
 .ta-float{right:10px;gap:8px;top:auto;bottom:16px;transform:none}.ta-float a{width:40px;height:40px}.ta-float a svg{width:20px;height:20px}.ta-float a:after{display:none}.ta-float{gap:7px}.ta-float a{width:34px;height:34px}.ta-float a svg{width:17px;height:17px}.ta-float .t{display:flex;width:34px;height:22px;border-radius:11px;background:rgba(20,20,20,.72);border:0;color:#fff;align-items:center;justify-content:center;padding:0;box-shadow:0 4px 12px rgba(0,0,0,.25);cursor:pointer}.ta-float .t svg{width:14px;height:14px;transition:transform .2s}.ta-float.c .i,.ta-float.c .y,.ta-float.c .e{display:none}.ta-float.c .t svg{transform:rotate(180deg)}}

/* tidy header */
@media(min-width:1201px){.ta-hdr{gap:12px!important}.ta-hdr nav{flex:1 1 auto!important;justify-content:center!important;gap:26px!important;padding:0 8px!important}.ta-hdr nav a{padding:0!important;font-size:14px!important}.ta-hdr .langbox{margin:0!important}.ta-hdr>a.btn{margin:0 0 0 2px!important;padding:11px 20px!important}}
.ta-hdr .brand small{white-space:normal!important;width:min-content;align-self:center;text-align:center;line-height:1.55;letter-spacing:.2em!important;padding-left:0!important;margin-top:5px!important}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function chrome(){
 var n=document.querySelector('nav');
 if(n){var here=location.pathname.split('/').pop()||'index.html',tr=[['Doctors','index.html#doctors'],['Treatments','index.html#sv'],['Plan your visit','index.html#journey'],['Price calculator','price-calculator.html'],['Our space','index.html#space'],['Testimonials','index.html#testimonials'],['Partner with us','partner.html']];
  n.innerHTML=tr.map(function(t){var p=t[1].split('#')[0];return '<a href="'+t[1]+'"'+((p===here&&t[1].indexOf('#')<0)?' class="cur"':'')+'>'+t[0]+'</a>'}).join('');
  var hb=n.parentElement.querySelector('a.btn');if(hb){hb.href='enquiry.html';hb.removeAttribute('target');hb.textContent='Send an enquiry'}}
 /* remove placeholder footers */
 [].forEach.call(document.querySelectorAll('.tag'),function(t){if(/footer/i.test(t.textContent)&&t.parentElement&&t.parentElement!==document.body)t.parentElement.remove()});
 [].forEach.call(document.querySelectorAll('body>footer, body footer:not(.ta-foot)'),function(f){f.remove()});
 var f=document.createElement('footer');f.className='ta-foot';
 f.innerHTML='<div class="ta-cta"><div><small>Begin your journey</small><h3>Start your cosmetic surgery <i>journey in India</i> today</h3><p>Talk to our international patient team. No commitment, just clarity.</p></div><div class="bs"><a class="ta-b g" href="'+WA+'" target="_blank" rel="noopener">Chat on WhatsApp →</a><a class="ta-b o" href="enquiry.html">Send an enquiry</a></div></div>'
 +'<div class="ta-fg"><div><img src="/assets/logo.png" alt="TRUE ARTIS"><p>Hospital-grade plastic and cosmetic surgery across Gurgaon and Delhi, India. Senior MCh surgeons. Transparent care for international patients.</p><div class="ta-soc"><a href="'+IG+'" target="_blank" rel="noopener" aria-label="Instagram">'+ic.ig+'</a><a href="'+YT+'" target="_blank" rel="noopener" aria-label="YouTube">'+ic.yt+'</a><a href="'+WA+'" target="_blank" rel="noopener" aria-label="WhatsApp">'+ic.wa.replace('width="24" height="24"','width="20" height="20"')+'</a><a href="'+EM+'" aria-label="Email">'+ic.em+'</a></div></div>'
 +'<div><h4>Quick links</h4><ul><li><a href="index.html">Home</a></li><li><a href="index.html#doctors">Our doctors</a></li><li><a href="index.html#sv">Treatments</a></li><li><a href="index.html#journey">Plan your visit</a></li><li><a href="price-calculator.html">Price calculator</a></li><li><a href="index.html#space">Our space</a></li><li><a href="index.html#testimonials">Testimonials</a></li><li><a href="faq.html">FAQs</a></li><li><a href="enquiry.html">Send an enquiry</a></li></ul></div>'
 +'<div><h4>Our services</h4><ul><li><a href="index.html#sv">Face &amp; neck</a></li><li><a href="index.html#sv">Breast surgeries</a></li><li><a href="index.html#sv">Body contouring</a></li><li><a href="index.html#sv">Non-surgical</a></li><li><a href="index.html#sv">Hair restoration</a></li></ul></div>'
 +'<div class="ta-ct"><h4>Contact us</h4><div><b>WhatsApp / phone</b><a href="'+WA+'" target="_blank" rel="noopener">+91 92204 72227</a></div><div><b>Email</b><a href="'+EM+'">hello@trueartis.com</a></div><div><b>Gurgaon</b>Near 372, Artemis Hospital Rd, Wazirabad, Sector 52, Gurugram, Haryana 122003</div><div><b>Delhi</b>15 A, Ring Rd, Vikram Vihar, Lajpat Nagar 4, New Delhi, Delhi 110024</div></div></div>'
 +'<div class="ta-legal">© True Artis · International patient services · Cosmetic &amp; plastic surgery in Delhi, Gurgaon, India</div>';
 document.body.appendChild(f);
 var fl=document.createElement('div');fl.className='ta-float';
 fl.innerHTML='<a class="w" href="'+WA+'" target="_blank" rel="noopener" data-t="WhatsApp" aria-label="WhatsApp">'+ic.wa+'</a><a class="i" href="'+IG+'" target="_blank" rel="noopener" data-t="Instagram" aria-label="Instagram">'+ic.ig+'</a><a class="y" href="'+YT+'" target="_blank" rel="noopener" data-t="YouTube" aria-label="YouTube">'+ic.yt+'</a><a class="e" href="'+EM+'" data-t="Email us" aria-label="Email">'+ic.em+'</a>';
 var tg=document.createElement('button');tg.className='t';tg.type='button';tg.setAttribute('aria-label','Show or hide contact buttons');tg.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';fl.insertBefore(tg,fl.firstChild);function arb(){var c=fl.classList.contains('c');document.documentElement.style.setProperty('--ar-b',(c?100:214)+'px')}try{if(sessionStorage.getItem('ta-float-c')==='1')fl.classList.add('c')}catch(e){}arb();tg.onclick=function(){fl.classList.toggle('c');try{sessionStorage.setItem('ta-float-c',fl.classList.contains('c')?'1':'0')}catch(e){}arb()};
 document.body.appendChild(fl);
 if(!/enquiry\.html$/.test(location.pathname)){var eq=document.createElement('a');eq.className='ta-enq';eq.href='enquiry.html';eq.textContent='Send an enquiry';document.body.appendChild(eq)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',chrome);else chrome();
})();

/* ---- Back button returns to the exact spot the visitor left (all pages) ---- */
(function(){
 try{history.scrollRestoration='manual'}catch(e){}
 var K='ta_y:'+location.pathname+location.search;
 function save(){try{sessionStorage.setItem(K,String(Math.round(window.scrollY)))}catch(e){}}
 addEventListener('pagehide',save);
 document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('a[href]'))save()},true);
 var nv=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
 if(!nv||nv.type!=='back_forward')return;
 var y=0;try{y=parseInt(sessionStorage.getItem(K)||'0',10)||0}catch(e){}
 if(!y)return;
 var stop=false,de=document.documentElement,n=0;
 ['wheel','touchstart','keydown','mousedown'].forEach(function(t){addEventListener(t,function(){stop=true},{passive:true,once:true})});
 function go(){if(stop)return;de.style.scrollBehavior='auto';window.scrollTo(0,y);de.style.scrollBehavior='';
  if(n++<14&&Math.abs(window.scrollY-y)>3)setTimeout(go,180)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
 addEventListener('load',function(){setTimeout(go,60)});
})();

/* ---- Aria chatbot on every page (not on the price editor) ---- */
(function(){if(window.ARIA_DATA||/price-editor|aria-preview/.test(location.pathname))return;function go(){var s=document.createElement('script');s.src='/assets/aria.js';s.defer=true;document.body.appendChild(s)}if(document.body)go();else document.addEventListener('DOMContentLoaded',go)})();
