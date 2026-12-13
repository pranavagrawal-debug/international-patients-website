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
  d.innerHTML='<button type="button" id="langBtn" aria-haspopup="true"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-4px"><circle cx="12" cy="12" r="10.5" fill="#2f7fd1"/><path d="M5 7c2-2 4-2.5 6-1.5 1 .6.5 2-.8 2.6-1.600.7-1 2.500-2.500 3.200C6.500 11.800 5.500 11 4 11.500 3.800 9.800 4.200 8.300 5 7zM13.500 13c1.800-.8 3.500-.2 4.500 1 1 1.300.2 2.800-.8 4-1.200 1.400-2.600 2-3.700 1.500-1.200-.6-.5-2.200-1.200-3.200-.6-1 .2-2.600 1.200-3.300zM15 3.800c2 .6 3.600 1.800 4.600 3.600-1.200.6-2.800.8-3.600-.2-.8-1-1.600-2-1-3.400z" fill="#43a85b"/><circle cx="12" cy="12" r="10.5" fill="none" stroke="#1b5aa0" stroke-width="1.2"/></svg> <span id="langCode">'+LANGS[idx()][2]+'</span> ▾</button><div id="langList" hidden>'+LANGS.map(function(l){return '<a href="#" data-l="'+l[0]+'"><b>'+l[1]+'</b><i>'+l[2]+'</i></a>'}).join('')+'</div>';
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
.sec,.hero{padding-left:max(64px,calc((100% - 1280px)/2))!important;padding-right:max(64px,calc((100% - 1280px)/2))!important}
.hero{padding-left:max(112px,calc((100% - 1280px)/2))!important;padding-right:max(168px,calc((100% - 1280px)/2))!important}
.hero>div[style*="left:64px"]{left:max(112px,calc((100% - 1280px)/2))!important}
.ta-enq{position:fixed;left:0;top:50%;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl;z-index:290;background:#aa6d2b;color:#fff!important;font:600 13px Montserrat,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:20px 12px;border-radius:12px 0 0 12px;box-shadow:0 6px 18px rgba(0,0,0,.28);text-decoration:none!important;transition:background .2s,padding .2s}
.ta-enq:hover{background:#c59d5f;padding-left:16px;padding-right:16px}
.ta-hdr{padding-left:max(clamp(16px,2.4vw,40px),calc((100% - 1280px)/2 + 24px))!important;padding-right:max(clamp(16px,2.4vw,40px),calc((100% - 1280px)/2 + 24px))!important}
.ta-float{position:fixed;right:14px;top:50%;transform:translateY(-50%);z-index:300;display:flex;flex-direction:column;gap:10px}
.ta-float a{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(0,0,0,.28);transition:transform .2s;text-decoration:none!important;position:relative}
.ta-float a:hover{transform:scale(1.1)}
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
 .ta-float{right:8px;gap:8px}.ta-float a{width:42px;height:42px}.ta-float a:after{display:none}}

/* tidy header */
@media(min-width:1201px){.ta-hdr{gap:12px!important}.ta-hdr nav{flex:1 1 auto!important;justify-content:center!important;gap:26px!important;padding:0 8px!important}.ta-hdr nav a{padding:0!important;font-size:14px!important}.ta-hdr .langbox{margin:0!important}.ta-hdr>a.btn{margin:0 0 0 2px!important;padding:11px 20px!important}}
.ta-hdr .brand small{white-space:normal!important;width:min-content;align-self:center;text-align:center;line-height:1.55;letter-spacing:.2em!important;padding-left:0!important;margin-top:5px!important}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function chrome(){
 var n=document.querySelector('nav');
 if(n){var here=location.pathname.split('/').pop()||'index.html',tr=[['Doctors','index.html#doctors'],['Treatments','index.html#sv'],['Plan your visit','index.html#journey'],['Price calculator','price-calculator.html'],['Our space','index.html#space'],['Testimonials','index.html#testimonials'],['Partner with us','index.html#partner']];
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
