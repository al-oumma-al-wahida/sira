// Message pour les téléphones et tablettes : le site est fait pour l'ordinateur, l'appli pour le téléphone.
// Commun au site de la sîra et au site du Coran. Langue = <html lang>. Fermé une fois → retenu (localStorage).
(()=>{
const K='itqan_mobile_msg';
try{if(localStorage.getItem(K)==='1')return}catch(e){}
const small=Math.min(screen.width,innerWidth)<900||matchMedia('(pointer:coarse)').matches;
if(!small)return;
const PLAY='https://play.google.com/apps/testing/app.itqane.faraid';
const M={
fr:['Ce site est fait pour l\'ordinateur','Pour une meilleure consultation, ouvrez-le sur un ordinateur (grand écran). Sur téléphone, utilisez plutôt nos applications :','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân : bientôt','Continuer ici'],
ar:['هذا الموقع مُعَدٌّ للحاسوب','لتصفّحٍ أفضل افتحه على حاسوب (شاشة كبيرة). وعلى الهاتف استعمل تطبيقاتنا:','إتقان الفرائض (أندرويد)','إتقان القرآن: قريبًا','المتابعة هنا'],
en:['This site is made for computers','For the best experience, open it on a computer (large screen). On a phone, please use our apps instead:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: coming soon','Continue here'],
nl:['Deze site is gemaakt voor de computer','Open hem voor de beste ervaring op een computer (groot scherm). Gebruik op je telefoon liever onze apps:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: binnenkort','Hier doorgaan'],
es:['Este sitio está hecho para el ordenador','Para una mejor consulta, ábrelo en un ordenador (pantalla grande). En el teléfono, usa mejor nuestras aplicaciones:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: próximamente','Continuar aquí'],
pt:['Este site foi feito para o computador','Para uma melhor consulta, abra-o num computador (ecrã grande). No telemóvel, use antes as nossas aplicações:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: em breve','Continuar aqui'],
de:['Diese Website ist für den Computer gemacht','Am besten öffnest du sie auf einem Computer (großer Bildschirm). Auf dem Handy nutze lieber unsere Apps:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: bald verfügbar','Hier weiter'],
ru:['Этот сайт создан для компьютера','Для удобного просмотра откройте его на компьютере (большой экран). На телефоне лучше пользоваться нашими приложениями:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: скоро','Продолжить здесь'],
tr:['Bu site bilgisayar için hazırlandı','Daha iyi bir deneyim için bilgisayarda (büyük ekranda) açın. Telefonda ise uygulamalarımızı kullanın:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: yakında','Burada devam et'],
id:['Situs ini dibuat untuk komputer','Agar lebih nyaman, bukalah di komputer (layar besar). Di ponsel, gunakan aplikasi kami:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: segera hadir','Lanjutkan di sini'],
ms:['Laman ini dibuat untuk komputer','Untuk paparan yang lebih baik, bukalah di komputer (skrin besar). Di telefon, gunakan aplikasi kami:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: akan datang','Teruskan di sini'],
ur:['یہ ویب سائٹ کمپیوٹر کے لیے بنائی گئی ہے','بہتر مطالعے کے لیے اسے کمپیوٹر (بڑی اسکرین) پر کھولیں۔ موبائل پر ہماری ایپس استعمال کریں:','إتقان الفرائض (اینڈرائیڈ)','اتقان القرآن: جلد آ رہی ہے','یہیں جاری رکھیں'],
fa:['این وبگاه برای رایانه ساخته شده است','برای استفادهٔ بهتر، آن را روی رایانه (صفحهٔ بزرگ) باز کنید. روی تلفن همراه از برنامه‌های ما استفاده کنید:','إتقان الفرائض (اندروید)','اتقان القرآن: به‌زودی','ادامه در اینجا'],
bn:['এই সাইটটি কম্পিউটারের জন্য তৈরি','ভালোভাবে দেখতে কম্পিউটারে (বড় পর্দায়) খুলুন। ফোনে আমাদের অ্যাপগুলো ব্যবহার করুন:','ইতকান আল-ফারাইদ (অ্যান্ড্রয়েড)','ইতকান আল-কুরআন: শিগগিরই','এখানেই চালিয়ে যান'],
sw:['Tovuti hii imeundwa kwa ajili ya kompyuta','Ili usome vizuri zaidi, ifungue kwenye kompyuta (skrini kubwa). Kwenye simu, tumia programu zetu:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: inakuja hivi karibuni','Endelea hapa'],
ha:['An yi wannan shafin don kwamfuta','Don ka fi karantawa da kyau, ka buɗe shi a kwamfuta (babban allo). A waya, ka yi amfani da manhajojinmu:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: nan ba da jimawa ba','Ci gaba a nan'],
so:['Boggan waxaa loo sameeyay kombiyuutarka','Si aad si fiican u akhrido, ka fur kombiyuutar (shaashad weyn). Taleefanka, isticmaal barnaamijyadeena:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: dhawaan','Halkan ka sii wad'],
om:['Weebsaayitiin kun kompiitaraaf qophaa\'e','Akka gaariitti ilaaluuf, kompiitara (iskiriinii guddaa) irratti bani. Bilbila irratti appiiwwan keenya fayyadami:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: dhiyootti','As itti fufi'],
yo:['Kọ̀mpútà ni a ṣe ojú-òpó yìí fún','Kí o lè ka á dáradára, ṣí i lórí kọ̀mpútà (ojú-ìwé ńlá). Lórí fóònù, lo àwọn áàpù wa:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: ó ń bọ̀ láìpẹ́','Tẹ̀síwájú níbí'],
wo:['Bii dalu dafa ko defar ngir ordinatëer','Ngir gën a jàng bu baax, ubbil ko ci ordinatëer (ekraan bu mag). Ci telefon, jëfandikool sunu aplikasioŋ yi:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: dina ñëw','Wéy fii'],
ff:['Ndee lowre tagaa ko ngam ordinateer','Ngam ƴeewde ɗum no moƴƴi, uddit ɗum e ordinateer (yaynirde mawnde). E tokosel, huutoro jaaɓnirɗe amen:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: ko ɓooyataa','Jokku ɗoo'],
bm:['Nin siti in dilanna ordinatɛri kosɔn','Walasa a ka kalan kɛ ka ɲɛ, a da ordinatɛri kan (ekaran belebele). Telefɔni kan, an ka aplikasiyɔnw kɛ:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: a bɛ na sɔɔni','Taa a fɛ yan'],
ce:['ХӀара сайт компьютерна йина ю','Дика хьажа, иза компьютерехь (доккха экран) схьаелла. Телефонехь тхан приложенеш лелае:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: кеста','Кхузахь тӀехьа а дӀа'],
kk:['Бұл сайт компьютерге арналған','Ыңғайлы оқу үшін оны компьютерде (үлкен экранда) ашыңыз. Телефонда біздің қолданбаларымызды пайдаланыңыз:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: жақында','Осында жалғастыру'],
ja:['このサイトはパソコン向けです','より快適にご覧いただくには、パソコン（大きな画面）で開いてください。スマートフォンでは私たちのアプリをご利用ください：','Itqân al-Farâ\'id（Android）','Itqân al-Qur\'ân：近日公開','このまま続ける'],
zh:['本网站专为电脑设计','为了更好的浏览体验，请在电脑（大屏幕）上打开。在手机上，请使用我们的应用：','Itqân al-Farâ\'id（安卓）','Itqân al-Qur\'ân：即将推出','在此继续'],
mn:['Энэ сайт компьютерт зориулагдсан','Илүү сайн үзэхийн тулд компьютер (том дэлгэц) дээр нээнэ үү. Утсан дээр манай аппликейшнийг ашиглана уу:','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân: удахгүй','Энд үргэлжлүүлэх'],
my:['ဤဝက်ဘ်ဆိုက်ကို ကွန်ပျူတာအတွက် ပြုလုပ်ထားသည်','ပိုမိုကောင်းမွန်စွာ ကြည့်ရှုရန် ကွန်ပျူတာ (မျက်နှာပြင်ကြီး) တွင် ဖွင့်ပါ။ ဖုန်းတွင် ကျွန်ုပ်တို့၏ အက်ပ်များကို အသုံးပြုပါ -','Itqân al-Farâ\'id (Android)','Itqân al-Qur\'ân - မကြာမီ','ဤနေရာတွင် ဆက်လုပ်ရန်']};
const L=(document.documentElement.lang||'fr').slice(0,2),t=M[L]||M.en,rtl=['ar','ur','fa'].includes(L);
const st=document.createElement('style');
st.textContent='#mobmsg{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(8,5,2,.78)}#mobmsg .w{max-width:440px;width:100%;background:linear-gradient(#f6ecd2,#e9d6a8);color:#3b2412;border-radius:12px;padding:22px 22px 18px;box-shadow:0 20px 60px rgba(0,0,0,.6);font:17px/1.5 "Alegreya","Scheherazade New",Georgia,serif;text-align:center}#mobmsg h2{margin:0 0 8px;font:700 24px/1.2 "Almendra","Katibeh","Alegreya",serif;color:#5a2e0e}#mobmsg p{margin:0 0 14px}#mobmsg a,#mobmsg span,#mobmsg button{display:block;margin:8px 0;border-radius:22px;padding:11px 16px;font:600 16px "Alegreya",serif;text-decoration:none;border:0}#mobmsg a{background:#0e5a3a;color:#fff}#mobmsg span{background:rgba(138,90,20,.15);color:#8a5a14}#mobmsg button{width:100%;background:none;color:#5a2e0e;border:1px solid #8a5a24;cursor:pointer}';
document.head.appendChild(st);
const d=document.createElement('div');d.id='mobmsg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');if(rtl)d.dir='rtl';
d.innerHTML='<div class="w"><h2></h2><p></p><a target="_blank" rel="noopener"></a><span></span><button type="button"></button></div>';
const [h,p,a,s,b]=d.querySelectorAll('h2,p,a,span,button');h.textContent=t[0];p.textContent=t[1];a.textContent=t[2];a.href=PLAY;s.textContent=t[3];b.textContent=t[4];
b.onclick=()=>{d.remove();try{localStorage.setItem(K,'1')}catch(e){}};
const add=()=>document.body.appendChild(d);document.body?add():addEventListener('DOMContentLoaded',add);
})();
