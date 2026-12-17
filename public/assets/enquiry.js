/* Shared enquiry helpers for the procedure pop-up and the "Book" form.
   - Country dial-code picker (flag + code), auto-chosen from the visitor's country
   - Photo picker (up to 5 photos), resized in the browser before upload
   - Sends the enquiry + photos to /api/enquiry, which forwards it to LEAD_WEBHOOK_URL
   No setup is needed in this file. */
(function(){
var RAW='AF|Afghanistan|93;AL|Albania|355;DZ|Algeria|213;AD|Andorra|376;AO|Angola|244;AG|Antigua and Barbuda|1;AR|Argentina|54;AM|Armenia|374;AU|Australia|61;AT|Austria|43;AZ|Azerbaijan|994;BS|Bahamas|1;BH|Bahrain|973;BD|Bangladesh|880;BB|Barbados|1;BY|Belarus|375;BE|Belgium|32;BZ|Belize|501;BJ|Benin|229;BT|Bhutan|975;BO|Bolivia|591;BA|Bosnia and Herzegovina|387;BW|Botswana|267;BR|Brazil|55;BN|Brunei|673;BG|Bulgaria|359;BF|Burkina Faso|226;BI|Burundi|257;KH|Cambodia|855;CM|Cameroon|237;CA|Canada|1;CV|Cape Verde|238;CF|Central African Republic|236;TD|Chad|235;CL|Chile|56;CN|China|86;CO|Colombia|57;KM|Comoros|269;CG|Congo|242;CD|Congo (DRC)|243;CR|Costa Rica|506;CI|Côte d\'Ivoire|225;HR|Croatia|385;CU|Cuba|53;CY|Cyprus|357;CZ|Czechia|420;DK|Denmark|45;DJ|Djibouti|253;DM|Dominica|1;DO|Dominican Republic|1;EC|Ecuador|593;EG|Egypt|20;SV|El Salvador|503;GQ|Equatorial Guinea|240;ER|Eritrea|291;EE|Estonia|372;SZ|Eswatini|268;ET|Ethiopia|251;FJ|Fiji|679;FI|Finland|358;FR|France|33;GA|Gabon|241;GM|Gambia|220;GE|Georgia|995;DE|Germany|49;GH|Ghana|233;GR|Greece|30;GD|Grenada|1;GT|Guatemala|502;GN|Guinea|224;GW|Guinea-Bissau|245;GY|Guyana|592;HT|Haiti|509;HN|Honduras|504;HK|Hong Kong|852;HU|Hungary|36;IS|Iceland|354;IN|India|91;ID|Indonesia|62;IR|Iran|98;IQ|Iraq|964;IE|Ireland|353;IL|Israel|972;IT|Italy|39;JM|Jamaica|1;JP|Japan|81;JO|Jordan|962;KZ|Kazakhstan|7;KE|Kenya|254;KI|Kiribati|686;XK|Kosovo|383;KW|Kuwait|965;KG|Kyrgyzstan|996;LA|Laos|856;LV|Latvia|371;LB|Lebanon|961;LS|Lesotho|266;LR|Liberia|231;LY|Libya|218;LI|Liechtenstein|423;LT|Lithuania|370;LU|Luxembourg|352;MO|Macau|853;MG|Madagascar|261;MW|Malawi|265;MY|Malaysia|60;MV|Maldives|960;ML|Mali|223;MT|Malta|356;MH|Marshall Islands|692;MR|Mauritania|222;MU|Mauritius|230;MX|Mexico|52;FM|Micronesia|691;MD|Moldova|373;MC|Monaco|377;MN|Mongolia|976;ME|Montenegro|382;MA|Morocco|212;MZ|Mozambique|258;MM|Myanmar|95;NA|Namibia|264;NR|Nauru|674;NP|Nepal|977;NL|Netherlands|31;NZ|New Zealand|64;NI|Nicaragua|505;NE|Niger|227;NG|Nigeria|234;KP|North Korea|850;MK|North Macedonia|389;NO|Norway|47;OM|Oman|968;PK|Pakistan|92;PW|Palau|680;PS|Palestine|970;PA|Panama|507;PG|Papua New Guinea|675;PY|Paraguay|595;PE|Peru|51;PH|Philippines|63;PL|Poland|48;PT|Portugal|351;PR|Puerto Rico|1;QA|Qatar|974;RO|Romania|40;RU|Russia|7;RW|Rwanda|250;KN|Saint Kitts and Nevis|1;LC|Saint Lucia|1;VC|Saint Vincent and the Grenadines|1;WS|Samoa|685;SM|San Marino|378;ST|São Tomé and Príncipe|239;SA|Saudi Arabia|966;SN|Senegal|221;RS|Serbia|381;SC|Seychelles|248;SL|Sierra Leone|232;SG|Singapore|65;SK|Slovakia|421;SI|Slovenia|386;SB|Solomon Islands|677;SO|Somalia|252;ZA|South Africa|27;KR|South Korea|82;SS|South Sudan|211;ES|Spain|34;LK|Sri Lanka|94;SD|Sudan|249;SR|Suriname|597;SE|Sweden|46;CH|Switzerland|41;SY|Syria|963;TW|Taiwan|886;TJ|Tajikistan|992;TZ|Tanzania|255;TH|Thailand|66;TL|Timor-Leste|670;TG|Togo|228;TO|Tonga|676;TT|Trinidad and Tobago|1;TN|Tunisia|216;TR|Turkey|90;TM|Turkmenistan|993;TV|Tuvalu|688;UG|Uganda|256;UA|Ukraine|380;AE|United Arab Emirates|971;GB|United Kingdom|44;US|United States|1;UY|Uruguay|598;UZ|Uzbekistan|998;VU|Vanuatu|678;VA|Vatican City|39;VE|Venezuela|58;VN|Vietnam|84;YE|Yemen|967;ZM|Zambia|260;ZW|Zimbabwe|263';
var DIAL=RAW.split(';').map(function(r){var p=r.split('|');return {iso:p[0],name:p[1],code:p[2]}});
var ALIAS={'uae':'AE','usa':'US','us':'US','uk':'GB','england':'GB','britain':'GB','great britain':'GB','ksa':'SA','russia federation':'RU','ivory coast':'CI','drc':'CD','burma':'MM','turkiye':'TR','türkiye':'TR','czech republic':'CZ','swaziland':'SZ','holland':'NL'};
/* Common countries first in the list */
var TOP=['AE','GB','US','SA','OM','QA','KW','BH','NG','KE','ET','TZ','UG','BD','NP','LK','MV','IQ','AU','CA'];
var MAX_PHOTOS=5,MAX_SIDE=1600;
function flag(iso){return iso.replace(/./g,function(c){return String.fromCodePoint(127397+c.charCodeAt(0))})}
function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function byIso(iso){for(var i=0;i<DIAL.length;i++)if(DIAL[i].iso===iso)return DIAL[i];return null}
function findCountry(name){var n=String(name||'').trim().toLowerCase();if(!n)return null;if(ALIAS[n])return byIso(ALIAS[n]);
  for(var i=0;i<DIAL.length;i++)if(DIAL[i].name.toLowerCase()===n)return DIAL[i];return null}
/* Best guess of the visitor's country from the browser (no tracking, no network call). */
function guessIso(){
  try{var tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';
    var TZ={'Asia/Dubai':'AE','Europe/London':'GB','Asia/Riyadh':'SA','Asia/Muscat':'OM','Asia/Qatar':'QA','Asia/Kuwait':'KW','Asia/Bahrain':'BH','Africa/Lagos':'NG','Africa/Nairobi':'KE','Africa/Addis_Ababa':'ET','Africa/Dar_es_Salaam':'TZ','Africa/Kampala':'UG','Asia/Dhaka':'BD','Asia/Kathmandu':'NP','Asia/Colombo':'LK','Indian/Maldives':'MV','Asia/Baghdad':'IQ','Asia/Kolkata':'IN','Asia/Calcutta':'IN','Asia/Tashkent':'UZ','Asia/Almaty':'KZ','Africa/Mogadishu':'SO','Africa/Accra':'GH','Africa/Cairo':'EG','Asia/Tehran':'IR','Asia/Kabul':'AF','Asia/Thimphu':'BT','Asia/Yangon':'MM','Africa/Johannesburg':'ZA','Asia/Singapore':'SG','Europe/Moscow':'RU','Europe/Dublin':'IE','Europe/Paris':'FR','Europe/Berlin':'DE','Europe/Madrid':'ES','Europe/Amsterdam':'NL'};
    if(TZ[tz])return TZ[tz];if(/^America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage)/.test(tz))return 'US';if(/^Australia\//.test(tz))return 'AU';if(/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax)/.test(tz))return 'CA'}catch(e){}
  try{var l=(navigator.language||'').split('-')[1];if(l&&byIso(l.toUpperCase()))return l.toUpperCase()}catch(e){}
  return 'AE'}
function dialOptions(sel){
  var top=TOP.map(byIso),rest=DIAL.slice().sort(function(a,b){return a.name.localeCompare(b.name)});
  function o(c){return '<option value="'+c.iso+'"'+(c.iso===sel?' selected':'')+'>'+flag(c.iso)+' '+esc(c.name)+' (+'+c.code+')</option>'}
  return '<optgroup label="Common">'+top.map(o).join('')+'</optgroup><optgroup label="All countries">'+rest.map(o).join('')+'</optgroup>'}

/* ---- HTML snippets ---- */
function phoneField(label){var g=guessIso();
  return '<div class="eq-ph"><span class="eq-lbl">'+esc(label||'Mobile / WhatsApp number')+'</span><div class="eq-phrow">'
   +'<label class="eq-dial" title="Country code"><span class="eq-dialshow">'+flag(g)+' +'+byIso(g).code+'</span><select name="dial" aria-label="Country code">'+dialOptions(g)+'</select></label>'
   +'<input name="p" type="tel" inputmode="tel" required autocomplete="tel-national" placeholder="Number without country code" aria-label="Mobile number"></div></div>'}
function reqField(label,ph){return '<label class="eq-req">'+esc(label||'Describe your requirements')+'<textarea name="r" rows="3" placeholder="'+esc(ph||'What would you like to change? Any earlier surgery, health conditions or medicines? Your preferred travel dates?')+'"></textarea></label>'}
function photoField(){return '<div class="eq-photos"><span class="eq-lbl">Photos of the area (optional, up to '+MAX_PHOTOS+')</span>'
  +'<label class="eq-drop"><input type="file" name="photos" accept="image/*" multiple><span><b>+ Add photos</b><small>Front and side views in good light help your surgeon. Shared only with our medical team.</small></span></label>'
  +'<div class="eq-thumbs"></div></div>'}
function css(){if(document.getElementById('eq-css'))return;var s=document.createElement('style');s.id='eq-css';s.textContent=
 '.eq-lbl{display:block;font:600 12px var(--sans,system-ui);color:#555;letter-spacing:.02em;margin-bottom:7px}'
+'.eq-phrow{display:flex;gap:8px}.eq-dial{position:relative;flex:0 0 auto;display:flex!important;align-items:center;margin:0!important;padding:0 14px;border:1.5px solid #e2dccf;border-radius:12px;background:#fff;color:#222;font:500 15px var(--sans,system-ui)!important;cursor:pointer;min-width:96px;white-space:nowrap}'
+'.eq-dial select{position:absolute!important;inset:0;opacity:0;width:100%!important;height:100%;margin:0!important;cursor:pointer}.eq-dial:after{content:"▾";margin-left:6px;color:#999;font-size:12px}'
+'.eq-phrow input{flex:1;min-width:0;margin-top:0!important}'
+'.eq-req{display:block;margin:0 0 18px}.eq-req textarea{display:block;width:100%;margin-top:7px;padding:13px 15px;border:1.5px solid #e2dccf;border-radius:12px;font:400 15px/1.5 var(--sans,system-ui);background:#fff;color:#222;min-height:86px;resize:vertical;box-sizing:border-box}'
+'.eq-req textarea:focus{outline:none;border-color:var(--gold,#c59d5f);box-shadow:0 0 0 3px rgba(197,157,95,.25)}'
+'.eq-photos{margin:0 0 20px}.eq-drop{display:flex!important;align-items:center;gap:12px;margin:0!important;padding:14px 16px;border:1.5px dashed #cdbb9a;border-radius:12px;background:#fbf8f2;cursor:pointer;color:#333!important}'
+'.eq-drop:hover{border-color:var(--gold,#c59d5f)}.eq-drop input{position:absolute;width:1px!important;height:1px;opacity:0;pointer-events:none}.eq-drop b{display:block;font:700 14px var(--sans,system-ui);color:var(--brown,#aa6d2b)}.eq-drop small{display:block;font:400 12px/1.45 var(--sans,system-ui);color:#777;margin-top:2px}'
+'.eq-thumbs{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.eq-thumbs:empty{display:none}.eq-th{position:relative;width:64px;height:64px;border-radius:10px;background:#eee center/cover;border:1px solid #ddd}'
+'.eq-th button{position:absolute;top:-7px;right:-7px;width:22px;height:22px;border-radius:50%;border:0;background:#222;color:#fff;font-size:13px;line-height:22px;padding:0;cursor:pointer}'
+'.eq-err{color:#b3261e;font-size:13px;margin:8px 0 0}.eq-status{font-size:13px;color:#666;text-align:center;margin-top:10px}'
+'.book .eq-lbl,.book .eq-drop small{color:#e8dfce}.book .eq-dial{border:0}.book .eq-drop{background:rgba(255,255,255,.08);border-color:rgba(255,255,255,.35);color:#fff!important}.book .eq-drop b{color:#f0d7a8}.book .eq-req{color:#e8dfce;font:600 12px var(--sans,system-ui)}.book .eq-req textarea{border:0}.book .eq-photos,.book .eq-req{margin:0}';
 document.head.appendChild(s)}

/* ---- behaviour ---- */
function bind(form,opts){opts=opts||{};css();
  var files=[],sel=form.querySelector('select[name=dial]'),show=form.querySelector('.eq-dialshow'),thumbs=form.querySelector('.eq-thumbs'),fi=form.querySelector('input[name=photos]');
  var touched=false;
  function upd(){var c=byIso(sel.value);if(c&&show)show.textContent=flag(c.iso)+' +'+c.code}
  if(sel){sel.addEventListener('change',function(){touched=true;upd()});upd()}
  /* when the visitor types/chooses their country, pre-select the dial code (until they pick one themselves) */
  var ct=opts.countryInput||form.querySelector('[name=c]');
  if(ct&&sel){var onC=function(){var c=findCountry(ct.value);if(c&&!touched){sel.value=c.iso;upd()}};ct.addEventListener('change',onC);ct.addEventListener('input',onC)}
  /* phone pasted with +code: move the code into the picker */
  var pi=form.querySelector('input[name=p]');
  if(pi&&sel)pi.addEventListener('blur',function(){var v=pi.value.trim();if(v.charAt(0)!=='+'&&v.slice(0,2)!=='00')return;var d=v.replace(/^00/,'').replace(/\D/g,'');
    var best=null;DIAL.forEach(function(c){if(d.indexOf(c.code)===0&&(!best||c.code.length>best.code.length))best=c});
    if(best){var cur=byIso(sel.value);if(!(cur&&cur.code===best.code))sel.value=best.iso;touched=true;upd();pi.value=d.slice(best.code.length)}});
  function draw(){if(!thumbs)return;thumbs.innerHTML='';files.forEach(function(f,i){var d=document.createElement('div');d.className='eq-th';d.style.backgroundImage='url('+f.url+')';
    var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Remove photo');b.textContent='×';b.onclick=function(){URL.revokeObjectURL(f.url);files.splice(i,1);draw()};d.appendChild(b);thumbs.appendChild(d)})}
  if(fi)fi.addEventListener('change',function(){[].slice.call(fi.files||[]).forEach(function(f){if(!/^image\//.test(f.type)||files.length>=MAX_PHOTOS)return;files.push({file:f,url:URL.createObjectURL(f)})});fi.value='';draw()});
  form._eq={files:files,phone:function(){var c=byIso(sel&&sel.value),n=(pi&&pi.value||'').replace(/[^\d]/g,'');return n?(c?'+'+c.code+' ':'')+n:''}};
  return form._eq}

function shrink(file){return new Promise(function(res){
  var img=new Image(),u=URL.createObjectURL(file);
  img.onload=function(){var w=img.naturalWidth,h=img.naturalHeight,k=Math.min(1,MAX_SIDE/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);var q=.82,d=c.toDataURL('image/jpeg',q);while(d.length>800000&&q>.45){q-=.12;d=c.toDataURL('image/jpeg',q)}
    res({name:(file.name||'photo').replace(/\.[^.]+$/,'')+'.jpg',data:d})};
  img.onerror=function(){URL.revokeObjectURL(u);res(null)};img.src=u})}

/* Sends the enquiry. Resolves {ok, photos} – ok:false means the site could not deliver it (use WhatsApp). */
function send(form,lead){var eq=form._eq||{files:[]};
  return Promise.all(eq.files.map(function(f){return shrink(f.file)})).then(function(ph){
    lead.photos=ph.filter(Boolean);lead.page=location.pathname+location.search;
    return fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(lead)})
     .then(function(r){return r.json().catch(function(){return {ok:false}})}).catch(function(){return {ok:false}})
     .then(function(j){return {ok:!!(j&&j.ok),photos:lead.photos.length}})})}

/* On phones, share the chosen photos straight into WhatsApp (or any app) – used when the upload did not go through. */
function canSharePhotos(form){var f=(form._eq&&form._eq.files||[]).map(function(x){return x.file});try{return f.length&&navigator.canShare&&navigator.canShare({files:f})}catch(e){return false}}
function sharePhotos(form,text){var f=form._eq.files.map(function(x){return x.file});return navigator.share({files:f,text:text}).catch(function(){})}

window.TAEnquiry={DIAL:DIAL,guessIso:guessIso,flag:flag,findCountry:findCountry,phoneField:phoneField,reqField:reqField,photoField:photoField,bind:bind,send:send,canSharePhotos:canSharePhotos,sharePhotos:sharePhotos,css:css};
})();
