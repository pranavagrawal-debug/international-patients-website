/* Language switcher. Translates any element whose text exactly matches an English key below.
   To add or fix a translation, edit the rows: [English, Hindi, French, Spanish, Arabic, Persian, Russian]. */
(function(){
var LANGS=[['en','English','EN'],['hi','हिन्दी','HI'],['fr','Français','FR'],['es','Español','ES'],['ar','العربية','AR'],['fa','فارسی','FA'],['ru','Русский','RU']];
var ROWS=[
['Treatments','उपचार','Traitements','Tratamientos','العلاجات','درمان‌ها','Процедуры'],
['Doctors','डॉक्टर','Médecins','Médicos','الأطباء','پزشکان','Врачи'],
['Price calculator','मूल्य कैलकुलेटर','Calculateur de prix','Calculadora de precios','حاسبة الأسعار','محاسبه‌گر قیمت','Калькулятор стоимости'],
['Plan your visit','अपनी यात्रा की योजना बनाएं','Planifier votre séjour','Planifique su visita','خطط لزيارتك','سفر خود را برنامه‌ریزی کنید','Планирование поездки'],
['FAQ','सामान्य प्रश्न','FAQ','Preguntas frecuentes','الأسئلة الشائعة','پرسش‌های متداول','Вопросы и ответы'],
['Contact','संपर्क','Contact','Contacto','اتصل بنا','تماس','Контакты'],
['WhatsApp / Send an enquiry','व्हाट्सएप / पूछताछ भेजें','WhatsApp / Envoyer une demande','WhatsApp / Enviar consulta','واتساب / أرسل استفسارًا','واتساپ / ارسال درخواست','WhatsApp / Отправить запрос'],
['International Patients','अंतरराष्ट्रीय रोगी','Patients internationaux','Pacientes internacionales','المرضى الدوليون','بیماران بین‌المللی','Иностранным пациентам'],
['International patient services','अंतरराष्ट्रीय रोगी सेवाएँ','Services aux patients internationaux','Servicios para pacientes internacionales','خدمات المرضى الدوليين','خدمات بیماران بین‌المللی','Услуги для иностранных пациентов'],
['Cosmetic surgery in India, with complete confidence.','भारत में कॉस्मेटिक सर्जरी, पूरे आत्मविश्वास के साथ।','Chirurgie esthétique en Inde, en toute confiance.','Cirugía estética en la India, con total confianza.','جراحة التجميل في الهند بكل ثقة.','جراحی زیبایی در هند، با اطمینان کامل.','Пластическая хирургия в Индии — с полной уверенностью.'],
['A state-of-the-art hospital, quick turnaround, highly qualified surgeons and warm, attentive care. One team supports you from consultation, visa and accommodation through surgery and recovery.','अत्याधुनिक अस्पताल, तेज़ प्रक्रिया, उच्च योग्यता प्राप्त सर्जन और आत्मीय देखभाल। परामर्श, वीज़ा और ठहरने से लेकर सर्जरी और रिकवरी तक, एक ही टीम आपके साथ रहती है।','Un hôpital à la pointe de la technologie, des délais rapides, des chirurgiens hautement qualifiés et un accueil attentionné. Une seule équipe vous accompagne de la consultation au visa, à l’hébergement, à l’opération et à la convalescence.','Un hospital de última generación, plazos rápidos, cirujanos altamente cualificados y una atención cálida. Un solo equipo le acompaña desde la consulta, el visado y el alojamiento hasta la cirugía y la recuperación.','مستشفى بأحدث التجهيزات، وسرعة في الإجراءات، وجرّاحون ذوو كفاءة عالية، ورعاية دافئة ومتابعة دقيقة. فريق واحد يرافقك من الاستشارة والتأشيرة والإقامة وحتى الجراحة والتعافي.','بیمارستانی مجهز به جدیدترین امکانات، انجام سریع امور، جراحان بسیار مجرب و مراقبت گرم و دقیق. یک تیم واحد از مشاوره، ویزا و اقامت تا جراحی و دوران نقاهت همراه شماست.','Современная клиника, быстрые сроки, высококвалифицированные хирурги и внимательный, тёплый уход. Одна команда сопровождает вас от консультации, визы и проживания до операции и восстановления.'],
['Request a private consultation','निजी परामर्श का अनुरोध करें','Demander une consultation privée','Solicitar una consulta privada','اطلب استشارة خاصة','درخواست مشاوره خصوصی','Запросить частную консультацию'],
['Try the price calculator','मूल्य कैलकुलेटर आज़माएँ','Essayer le calculateur de prix','Probar la calculadora de precios','جرّب حاسبة الأسعار','محاسبه‌گر قیمت را امتحان کنید','Попробовать калькулятор'],
['Happy clients across India and worldwide','भारत और दुनिया भर में खुश ग्राहक','Clients satisfaits en Inde et dans le monde','Clientes satisfechos en la India y en todo el mundo','عملاء سعداء في الهند وحول العالم','مشتریان راضی در هند و سراسر جهان','Довольных клиентов в Индии и по всему миру'],
['Years of experience','वर्षों का अनुभव','Années d’expérience','Años de experiencia','سنوات من الخبرة','سال تجربه','Лет опыта'],
['Know your doctors','अपने डॉक्टरों को जानें','Découvrez vos médecins','Conozca a sus médicos','تعرّف على أطبائك','با پزشکان خود آشنا شوید','Познакомьтесь с врачами'],
['See all doctors','सभी डॉक्टर देखें','Voir tous les médecins','Ver todos los médicos','عرض جميع الأطباء','مشاهده همه پزشکان','Все врачи'],
['View profile →','प्रोफ़ाइल देखें →','Voir le profil →','Ver perfil →','عرض الملف ←','مشاهده پروفایل ←','Профиль →'],
['Our services','हमारी सेवाएँ','Nos services','Nuestros servicios','خدماتنا','خدمات ما','Наши услуги'],
['Hover over or tap a category to see its procedures.','प्रक्रियाएँ देखने के लिए किसी श्रेणी पर माउस ले जाएँ या टैप करें।','Survolez ou touchez une catégorie pour voir ses interventions.','Pase el cursor o toque una categoría para ver sus procedimientos.','مرّر المؤشر أو اضغط على أي فئة لعرض الإجراءات.','برای دیدن اقدامات، روی هر دسته بروید یا ضربه بزنید.','Наведите курсор или нажмите на категорию, чтобы увидеть процедуры.'],
['View all','सभी देखें','Tout voir','Ver todo','عرض الكل','مشاهده همه','Смотреть все'],
['Face & Neck','चेहरा और गर्दन','Visage et cou','Rostro y cuello','الوجه والرقبة','صورت و گردن','Лицо и шея'],
['Face & neck','चेहरा और गर्दन','Visage et cou','Rostro y cuello','الوجه والرقبة','صورت و گردن','Лицо и шея'],
['Breast Surgeries','स्तन सर्जरी','Chirurgie mammaire','Cirugías de mama','جراحات الثدي','جراحی‌های سینه','Операции на груди'],
['Breast & chest','स्तन और छाती','Poitrine','Mamas y pecho','الثدي والصدر','سینه','Грудь'],
['Body Contouring','बॉडी कंटूरिंग','Remodelage corporel','Contorno corporal','نحت الجسم','فرم‌دهی بدن','Контурная пластика тела'],
['Body contouring','बॉडी कंटूरिंग','Remodelage corporel','Contorno corporal','نحت الجسم','فرم‌دهی بدن','Контурная пластика тела'],
['Non-Surgical','गैर-सर्जिकल','Non chirurgical','No quirúrgico','غير جراحي','غیرجراحی','Без операции'],
['Skin & non-surgical','त्वचा और गैर-सर्जिकल','Peau et non chirurgical','Piel y no quirúrgico','البشرة وغير الجراحي','پوست و غیرجراحی','Кожа и без операции'],
['Hair','बाल','Cheveux','Cabello','الشعر','مو','Волосы'],
['Eyes','आँखें','Yeux','Ojos','العيون','چشم','Глаза'],
['Nose','नाक','Nez','Nariz','الأنف','بینی','Нос'],
['Buttocks, hips & legs','नितंब, कूल्हे और पैर','Fessiers, hanches et jambes','Glúteos, caderas y piernas','الأرداف والوركان والساقان','باسن، لگن و پاها','Ягодицы, бёдра и ноги'],
['Where would you like to start?','आप कहाँ से शुरू करना चाहेंगे?','Par où souhaitez-vous commencer ?','¿Por dónde le gustaría empezar?','من أين تودّ أن تبدأ؟','از کجا می‌خواهید شروع کنید؟','С чего вы хотели бы начать?'],
['Tap the area of the body you are interested in. We will take you straight to the price calculator for that area, where you can pick your procedure, options, stay and more.','शरीर का वह हिस्सा चुनें जिसमें आपकी रुचि है। हम आपको सीधे उस हिस्से के मूल्य कैलकुलेटर पर ले जाएँगे, जहाँ आप प्रक्रिया, विकल्प, ठहराव और बहुत कुछ चुन सकते हैं।','Touchez la zone du corps qui vous intéresse. Nous vous menons directement au calculateur de prix correspondant, où vous choisissez votre intervention, vos options, votre séjour et plus encore.','Toque la zona del cuerpo que le interesa. Le llevaremos directamente a la calculadora de precios de esa zona, donde podrá elegir su procedimiento, opciones, estancia y más.','اضغط على منطقة الجسم التي تهمّك. سننقلك مباشرة إلى حاسبة الأسعار الخاصة بها، حيث يمكنك اختيار الإجراء والخيارات والإقامة وغير ذلك.','ناحیه‌ای از بدن را که برایتان مهم است انتخاب کنید. شما را مستقیم به محاسبه‌گر قیمت همان ناحیه می‌بریم تا عمل، گزینه‌ها، اقامت و موارد دیگر را انتخاب کنید.','Нажмите на интересующую вас область тела. Мы сразу откроем калькулятор стоимости для неё, где вы выберете процедуру, опции, проживание и многое другое.'],
['Your operation','आपकी सर्जरी','Votre intervention','Su operación','عمليتك','عمل جراحی شما','Ваша операция'],
['Options & add-ons','विकल्प और ऐड-ऑन','Options et suppléments','Opciones y extras','الخيارات والإضافات','گزینه‌ها و افزودنی‌ها','Опции и дополнения'],
['About you','आपके बारे में','À propos de vous','Sobre usted','عنك','درباره شما','О вас'],
['Choose your surgeon','अपना सर्जन चुनें','Choisissez votre chirurgien','Elija a su cirujano','اختر جرّاحك','جراح خود را انتخاب کنید','Выберите хирурга'],
['Stay & services','ठहराव और सेवाएँ','Séjour et services','Estancia y servicios','الإقامة والخدمات','اقامت و خدمات','Проживание и услуги'],
['Explore India with us','हमारे साथ भारत देखें','Explorez l’Inde avec nous','Explore la India con nosotros','استكشف الهند معنا','هند را با ما کشف کنید','Откройте Индию с нами'],
['Your date & estimate','आपकी तारीख और अनुमान','Votre date et votre estimation','Su fecha y presupuesto','موعدك والتقدير','تاریخ و برآورد شما','Дата и оценка стоимости'],
['Continue →','आगे बढ़ें →','Continuer →','Continuar →','متابعة ←','ادامه ←','Продолжить →'],
['← Back','← वापस','← Retour','← Atrás','→ رجوع','→ بازگشت','← Назад'],
['Estimated price','अनुमानित मूल्य','Prix estimé','Precio estimado','السعر التقديري','قیمت تخمینی','Ориентировочная стоимость'],
['Breast','स्तन','Seins','Mamas','الثدي','سینه','Грудь'],
['Body','शरीर','Corps','Cuerpo','الجسم','بدن','Тело'],
['Skin','त्वचा','Peau','Piel','البشرة','پوست','Кожа'],
['Plan your treatment','अपने उपचार की योजना बनाएं','Planifiez votre traitement','Planifique su tratamiento','خطط لعلاجك','درمان خود را برنامه‌ریزی کنید','Спланируйте лечение'],
['Begin my plan →','मेरी योजना शुरू करें →','Commencer mon plan →','Comenzar mi plan →','ابدأ خطتي ←','شروع برنامه من ←','Начать планирование →'],
['Send my estimate on WhatsApp','मेरा अनुमान व्हाट्सएप पर भेजें','Envoyer mon estimation sur WhatsApp','Enviar mi presupuesto por WhatsApp','أرسل تقديري عبر واتساب','ارسال برآورد من در واتساپ','Отправить расчёт в WhatsApp'],
["Cosmetic surgery in India.","भारत में कॉस्मेटिक सर्जरी।","La chirurgie esthétique en Inde.","Cirugía estética en la India.","الجراحة التجميلية في الهند.","جراحی زیبایی در هند.","Косметическая хирургия в Индии."],
["Expert care, every step of the way.","हर कदम पर विशेषज्ञ देखभाल।","Des soins experts, à chaque étape.","Atención experta en cada paso del camino.","رعاية متخصصة في كل خطوة.","مراقبت تخصصی در هر مرحله.","Экспертная забота на каждом этапе."],
["Senior MCh surgeons, hospital-grade operating theatres and a quick turnaround, with warm, attentive care throughout. One team looks after you from first enquiry and visa, through your stay and surgery, to recovery back home.","वरिष्ठ एमसीएच सर्जन, अस्पताल-स्तरीय ऑपरेशन थिएटर और त्वरित परिणाम, पूरे समय आत्मीय और ध्यानपूर्वक देखभाल के साथ। पहली पूछताछ और वीज़ा से लेकर आपके प्रवास, सर्जरी और घर लौटकर रिकवरी तक, एक ही टीम आपका ध्यान रखती है।","Chirurgiens seniors titulaires du MCh, blocs opératoires de niveau hospitalier et délais rapides, avec des soins chaleureux et attentifs à chaque étape. Une seule équipe vous accompagne, de la première demande et du visa jusqu’à votre séjour, l’opération et la convalescence chez vous.","Cirujanos senior con MCh, quirófanos de nivel hospitalario y rapidez de atención, con un trato cálido y atento en todo momento. Un solo equipo le acompaña desde la primera consulta y el visado, durante su estancia y la cirugía, hasta su recuperación en casa.","جرّاحون كبار حاصلون على الماجستير (MCh)، وغرف عمليات بمستوى المستشفيات، وسرعة في الإنجاز، مع رعاية دافئة ومتأنية في كل خطوة. فريق واحد يرافقك منذ الاستفسار الأول والتأشيرة، مرورًا بإقامتك والجراحة، وحتى التعافي في بلدك.","جراحان ارشد دارای MCh، اتاق‌های عمل در سطح بیمارستان و زمان‌بندی سریع، همراه با مراقبتی گرم و دقیق در تمام مراحل. یک تیم واحد از اولین درخواست و ویزا، در طول اقامت و جراحی، تا دوران نقاهت در کشور خودتان در کنار شماست.","Старшие хирурги с квалификацией MCh, операционные уровня больницы и быстрые сроки, с тёплым и внимательным уходом на каждом этапе. Одна команда сопровождает вас от первого обращения и визы до проживания, операции и восстановления дома."],
["See your journey →","अपनी यात्रा देखें →","Découvrez votre parcours →","Vea su recorrido →","اطّلع على رحلتك ←","سفر خود را ببینید ←","Ваш путь →"],
["How it works","यह कैसे काम करता है","Comment ça marche","Cómo funciona","كيف يعمل","نحوه کار","Как это работает"],
["From first message to flying home.","पहले संदेश से लेकर घर वापसी तक।","Du premier message au retour chez vous.","Del primer mensaje al regreso a casa.","من الرسالة الأولى حتى العودة إلى وطنك.","از اولین پیام تا بازگشت به خانه.","От первого сообщения до возвращения домой."],
["Heal, recover and experience India.","स्वस्थ हों, ठीक हों और भारत का अनुभव करें।","Soignez-vous, récupérez et vivez l’Inde.","Sane, recupérese y viva la India.","تعافَ واستجمّ واستمتع بتجربة الهند.","درمان شوید، بهبود یابید و هند را تجربه کنید.","Лечитесь, восстанавливайтесь и открывайте Индию."],
["Before you travel","यात्रा से पहले","Avant votre départ","Antes de viajar","قبل السفر","پیش از سفر","Перед поездкой"],
["Arrival","आगमन","Arrivée","Llegada","الوصول","ورود","Прибытие"],
["Treatment & stay","उपचार और प्रवास","Traitement et séjour","Tratamiento y estancia","العلاج والإقامة","درمان و اقامت","Лечение и проживание"],
["Back home","घर वापसी","De retour chez vous","De vuelta en casa","العودة إلى الوطن","بازگشت به خانه","Возвращение домой"],
["Arrival in India","भारत में आगमन","Arrivée en Inde","Llegada a la India","الوصول إلى الهند","ورود به هند","Прибытие в Индию"],
["Treatment, recovery & experiences in India","उपचार, रिकवरी और भारत के अनुभव","Traitement, convalescence et découvertes en Inde","Tratamiento, recuperación y experiencias en la India","العلاج والتعافي وتجارب الهند","درمان، نقاهت و تجربه‌های هند","Лечение, восстановление и впечатления от Индии"],
["Back home, still connected","घर पर भी हमारे संपर्क में","De retour chez vous, toujours en lien","De vuelta en casa, seguimos conectados","في وطنك، ونحن ما زلنا على تواصل","در خانه هم در ارتباط","Дома, но на связи"],
];
var T={};ROWS.forEach(function(r){T[r[0]]=r.slice(1)});
var cur=(new URLSearchParams(location.search).get('lang'))||localStorage.getItem('ta_lang')||'en';
if(!LANGS.some(function(l){return l[0]===cur}))cur='en';
var busy=false,obs;
function idx(){for(var i=0;i<LANGS.length;i++)if(LANGS[i][0]===cur)return i}
function walk(root){
  var i=idx(),els=root.querySelectorAll('*');
  for(var k=0;k<els.length;k++){var e=els[k];
    if(e.children.length||e.closest('.langbox,script,style'))continue;
    var en=e.getAttribute('data-en'),txt=e.textContent.trim();
    if(en!==null&&i===0){e.textContent=en;e.removeAttribute('data-en');continue}
    if(i===0)continue;
    var key=en!==null?en:txt,tr=T[key];
    if(tr&&tr[i-1]){if(en===null)e.setAttribute('data-en',txt);e.textContent=tr[i-1]}
  }
}
function apply(){
  busy=true;if(obs)obs.disconnect();
  document.documentElement.lang=cur;document.documentElement.dir=(cur==='ar'||cur==='fa')?'rtl':'ltr';
  walk(document.body);
  var b=document.getElementById('langCode');if(b)b.textContent=LANGS[idx()][2];
  if(obs)obs.observe(document.body,{childList:true,subtree:true,characterData:true});busy=false;
}
function build(){
  var nav=document.querySelector('nav');if(!nav||document.getElementById('langBox'))return;
  var d=document.createElement('div');d.id='langBox';d.className='langbox';
  d.innerHTML='<button type="button" id="langBtn" aria-haspopup="true">🌐 <span id="langCode">'+LANGS[idx()][2]+'</span> ▾</button><div id="langList" hidden>'+LANGS.map(function(l){return '<a href="#" data-l="'+l[0]+'"><b>'+l[1]+'</b><i>'+l[2]+'</i></a>'}).join('')+'</div>';
  nav.insertAdjacentElement('afterend',d);
  var st=document.createElement('style');
  st.textContent='.langbox{position:relative;font:600 13px system-ui,sans-serif}.langbox button{border:1.5px solid #c59d5f;background:#fff;border-radius:999px;padding:9px 14px;cursor:pointer;font:inherit;color:#1d1d1b}'+
   '#langList{position:absolute;top:44px;right:0;z-index:50;background:#fff;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:6px;min-width:190px}#langList[hidden]{display:none}'+
   '#langList a{display:flex;justify-content:space-between;gap:20px;padding:10px 14px;border-radius:10px;color:#1d1d1b;text-decoration:none}#langList a:hover{background:#f4ecdd}#langList i{font-style:normal;color:#999;font-weight:500}'+
   '[dir=rtl] #langList{right:auto;left:0}[dir=rtl] .bm-img,[dir=rtl] .imap{direction:ltr}';
  document.head.appendChild(st);
  document.getElementById('langBtn').onclick=function(e){e.stopPropagation();var l=document.getElementById('langList');l.hidden=!l.hidden};
  document.addEventListener('click',function(){document.getElementById('langList').hidden=true});
  [].forEach.call(d.querySelectorAll('[data-l]'),function(a){a.onclick=function(e){e.preventDefault();cur=a.getAttribute('data-l');localStorage.setItem('ta_lang',cur);apply()}});
}
function init(){build();obs=new MutationObserver(function(){if(!busy)apply()});apply()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* ---- Responsive layer: phones, tablets, split-screen. Injected on every page. ---- */
(function(){
var css=`
*{box-sizing:border-box}img,video,svg{max-width:100%}
.bar,.h,.img,.card,[style*="width:"]{max-width:100%}
html,body{max-width:100%;overflow-x:hidden}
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
 .hero{padding-bottom:340px!important}.hs-arrow{display:none!important}.hs-dots{bottom:300px!important}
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
 .hero{padding:56px 16px 340px!important;min-height:560px}.hero h1{font-size:32px!important}.hero .lead{font-size:15px!important}.hs-dots{right:16px!important;bottom:300px!important}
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
