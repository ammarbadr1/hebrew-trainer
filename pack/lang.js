/* pack/lang.js — everything about Hebrew that is not a lesson: its name, voice codes, app identity, grammar syllabus, topics,
   goals, sounds, signs. Loaded before the engine, which reads it as LANG.….
   The engine lives in ammarbadr1/deutsch-trainer (docs/engine.md there). «de» in a field name means «the language taught»: Hebrew.
   «ar» means «the learner's language»: here every such text is written three times, 'English‖Deutsch‖العربية', and LANG.two() keeps
   the part that goes with the interface language. The Arabic part addresses nobody (or uses the feminine source form js/gender.js converts). */
window.LANG={};(()=>{
'use strict';
const LANG=window.LANG;
LANG.PARTS='English‖Deutsch‖العربية';
/* the learner's choice (saved by the engine), before that the language of the device */
const ui=(()=>{try{const p=JSON.parse(localStorage.getItem('he_prefs_v1')||'{}');if(['en','de','ar'].includes(p.lang))return p.lang}catch{}
  try{return/^de/i.test(navigator.language)?'de':/^ar/i.test(navigator.language)?'ar':'en'}catch{return'en'}})();
const N={en:0,de:1,ar:2}[ui];
LANG.two=x=>typeof x==='string'?(x.includes('‖')?(x.split('‖')[N]??x.split('‖')[0]).trim():x):Array.isArray(x)?x.map(LANG.two):x&&x.constructor===Object||x&&Object.prototype.toString.call(x)==='[object Object]'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,LANG.two(v)])):x;
const T=LANG.two;

/* the interface is written for the German app (for Arabic speakers); this puts Hebrew in at display time */
const rules=xs=>xs.sort((a,b)=>b[0].length-a[0].length);
const UI={
 ar:[rules([['Ä وÖ وÜ وß',''],['، وتدريب على امتحان DTZ',''],['المهارات والامتحان','المهارات'],['لكن الأداة (der/die/das) خاطئة','لكن المطابقة في الجنس خاطئة'],['، أو تدريب على امتحان DTZ',''],['، أو امتحان DTZ',''],[' (مثل DTZ)',''],[' (مع der/die/das للأسماء)',''],['، ولونها يدلّ على جنسها: der أو die أو das',''],
   ['بالألمانية أو بالعربية أو بالإنجليزية','بالعبرية أو بلغتك'],['بالعربية أو الألمانية أو الإنجليزية','بلغتك'],['في ألمانيا','في الحياة اليومية'],['ألمانيا','بلد يتكلّم العبرية'],
   ['معجم DE-DE-AR','المعجم'],['الألمانيّة','العبريّة'],['الألمانية','العبرية'],['ألمانية','عبرية'],['ألمانياً','عبرياً'],['الألماني','العبري'],['الألمان','الناطقون بالعبرية'],['ألماني','عبري'],['Deutsch','עברית'],['Transkript','النص المكتوب'],['Feierabend','סוֹף יוֹם']])],
 en:[rules([['in your language, German or English','in your language or Hebrew'],['in Arabic or German','in your language or Hebrew'],['in German, Arabic or English','in Hebrew or your language'],['An Arabic or English word','A word in your language'],['Arabic translation','translation'],['Difference from Arabic','Difference from your language'],['think in Arabic','think in your language'],
   [' (like DTZ)',''],[', or DTZ exam practice',''],[', or the DTZ exam',''],[', and DTZ exam practice',''],['Skills and exam','Skills'],['but the article (der/die/das) is wrong','but the gender is wrong'],['DE‑DE‑AR dictionary','dictionary'],[' (with der/die/das for nouns)',''],['; its colour shows its gender: der, die or das',''],['the DE-DE-AR dictionary','the dictionary'],['Deutsch, then','Hebrew, then']]),
  rules([['in Germany','in everyday life'],['Germans','Hebrew speakers'],['A German','A Hebrew'],['a German','a Hebrew'],['German','Hebrew'],['Deutsch','Hebrew'],['Transkript','Transcript'],['Feierabend','סוֹף יוֹם']])],
 de:[rules([['auf Deutsch, Arabisch oder Englisch','auf Hebräisch oder in deiner Sprache'],['auf Arabisch oder Deutsch','in deiner Sprache oder auf Hebräisch'],['arabische Übersetzung','Übersetzung'],['arabischen Übersetzung','Übersetzung'],[' (wie DTZ)',''],['Textchat, Telefonat oder DTZ-Prüfungstraining','Textchat oder Telefonat'],['Textchat, Telefonat oder DTZ-Prüfung','Textchat oder Telefonat'],[' sowie Training für die DTZ-Prüfung',''],['Fertigkeiten und Prüfung','Fertigkeiten'],['aber der Artikel (der/die/das) ist falsch','aber das Geschlecht ist falsch'],['(Deutsch oder Arabisch)','(auch Hebräisch)'],['im DE-DE-AR-Wörterbuch','im Wörterbuch'],['Unterschied zum Arabischen','Unterschied zu deiner Sprache'],['Ein arabisches oder englisches Wort','Ein Wort in deiner Sprache'],[' (mit der/die/das bei Nomen)','']]),
  rules([['in Deutschland','im Alltag'],['Deutschlerner','Hebräischlerner'],['Deutschkurs','Hebräischkurs'],['Deutschen','Hebräischsprachigen'],['Deutsche ','Hebräische '],['deutsche','hebräische'],['Deutsche','Hebräische'],['deutsch','hebräisch'],['Deutsch','Hebräisch'],['Feierabend','סוֹף יוֹם']])]
};
Object.assign(LANG,{
  code:'he',bcp:'he-IL',voiceRe:/^(he|iw)/i,name:'Hebrew',greeting:'שָׁלוֹם! מַה שְּׁלוֹמְךָ הַיּוֹם?',
  /* store and col must never change once the app is published. version: raise it with every release of this pack */
  app:{id:'hebrew-trainer',title:T('Hebrew Coach‖Hebräisch-Coach‖مدرّبك للعبرية'),tagline:'Learn Hebrew',store:'he',col:'he_',shareFile:'hebrew-lesson.jpg',repo:'ammarbadr1/hebrew-trainer',site:'https://ammarbadr1.github.io/hebrew-trainer/',version:1,
    index:{title:'Hebrew Coach',description:'Learn Modern Hebrew from A1 to C2, with explanations in Arabic, German and English: lessons, conversation, review cards and pronunciation.',tag:'מְדַבְּרִים עִבְרִית',writePlaceholder:'כתבו כאן בעברית …',graphPlaceholder:'ספר, הלך, יפה …',wordPlaceholder:'פְּגִישָׁה',themeColor:'#1d4e89',fonts:'IBM+Plex+Sans+Hebrew:wght@400;600;700&family=Gveret+Levin'}},
  has:{exam:false,bridge:false,alphabet:true,pronlab:true,stories:true,dictionary:false},
  tf:['נָכוֹן','לֹא נָכוֹן'],
  uiLangs:{de:['de','en','ar'],ar:['ar','de','en'],en:['en','de','ar']}[ui],
  dictCdn:'',
  /* right to left, in a script of its own. gendered: Hebrew speaks differently to a man and to a woman */
  rtl:true,gendered:true,font:'"IBM Plex Sans Hebrew"',letters:'\u05D0-\u05EA\u05B0-\u05BC\u05C1\u05C2\u05C7\u05F3\u05F4',
  /* vowel signs do not count when two answers are compared; the maqaf joins words */
  norm:s=>s.normalize('NFC').replace(/[\u0591-\u05BD\u05BF\u05C1-\u05C7\u200c-\u200f]/g,'').replace(/\u05BE/g,' ').replace(/['’׳]/g,'׳').replace(/["”“״]/g,''),
  keyboard:{ask:T('Do you have a Hebrew keyboard on this device?‖Hast du auf diesem Gerät eine hebräische Tastatur?‖هل توجد لوحة مفاتيح عبرية على هذا الجهاز؟'),rows:[[...'קראטוןםפ'],[...'שדגכעיחלךף'],[...'זסבהנמצתץ'],[...'׳״־?,.']]},
  uiText:(s,l)=>{for(const part of UI[l]||UI.en)for(const[a,b]of part)if(s.includes(a))s=s.split(a).join(b);return s},
  nativeNames:{ar:'Arabic',en:'English',de:'German',other:'another language'},
  fromNative:{Arabic:'from Arabic',English:'from English',German:'from German',other:'from the first language'},
  genders:{},legend:null,
  needOf:{chat:'Speaking',listen:'Listening',read:'Reading',write:'Writing'},
  infinitiveGuesses:()=>[]
});

/* ---------- word forms in texts: the small words written onto a word, plural and possessive endings ---------- */
LANG.heur=function(lemma){
  const l=LANG.norm(lemma).replace(/^ה(?=.{3})/,''),f=new Set([l]);if(l.length<2)return f;
  const st=l.endsWith('ה')?l.slice(0,-1):l,fin={ך:'כ',ם:'מ',ן:'נ',ף:'פ',ץ:'צ'}[l.slice(-1)],b=fin?l.slice(0,-1)+fin:st;
  for(const x of['ים','ות','ת','י','ך','ו','ה','נו'])f.add(b+x);
  for(const x of[...f])for(const p of['ה','ו','ב','ל','כ','מ','ש','וה','שה','מה'])f.add(p+x);
  return f;
};
const NEVER=/^(?!)/;
LANG.ART=NEVER;
LANG.PRON=/^(אֲנִי|אַתָּה|אַתְּ|הוּא|הִיא|אֲנַחְנוּ|אַתֶּם|אַתֶּן|הֵם|הֵן)\s+([\u05B0-\u05EA]+)(.*)$/u;
LANG.WQ=/^(מִי|מָה|מַה|מֶה|אֵיפֹה|לְאָן|מֵאַיִן|מָתַי|לָמָּה|מַדּוּעַ|אֵיךְ|כַּמָּה|אֵיזֶה|אֵיזוֹ)(?=\s|$)/;
LANG.SEP_PARTS=new Set();
LANG.IRREGULAR={};
LANG.re={article:NEVER,articleSp:NEVER,clause:/[.!?;:,«»()\n]/g,articleI:NEVER,articleReflI:NEVER,articleReflZu:NEVER,articleOneI:/^()(?!)/,articleSpI:NEVER,determiners:/(?!)/g,vowelGroups:/[\u05B1-\u05BB\u05C7]/g};

/* ---------- the alphabet ---------- */
LANG.ABC_INTRO=T('Tap a letter to hear its name. Hebrew has 22 letters and is written from right to left. The letters are not joined. Five of them have a second shape for the end of a word.‖Tippe auf einen Buchstaben, um seinen Namen zu hören. Hebräisch hat 22 Buchstaben und wird von rechts nach links geschrieben. Die Buchstaben werden nicht verbunden. Fünf haben am Wortende eine eigene Form.‖الضغط على الحرف يُسمِع اسمه. في العبرية 22 حرفاً، وتُكتب من اليمين إلى اليسار مثل العربية، لكن حروفها لا تتّصل. ولخمسة منها شكل آخر في نهاية الكلمة.');
LANG.ABC_CAPS=T('There are no capital letters. Vowels are small signs around the letter; everyday texts leave them out: ‖Es gibt keine Großbuchstaben. Vokale sind kleine Zeichen um den Buchstaben; in Alltagstexten fehlen sie: ‖الحركات علامات صغيرة حول الحرف، والنصوص اليومية تُكتب بدونها: ');
const FINAL={כ:'ך',מ:'ם',נ:'ן',פ:'ף',צ:'ץ'};
LANG.ABC_FORMS=l=>FINAL[l]?`${l} … ${FINAL[l]}`:'';
const FIN='Only at the end of a word.‖Nur am Wortende.‖في نهاية الكلمة فقط.';
/* letter, name, what the voice says, sound, example, meaning, meaning, note */
LANG.ABC_ROWS=[
['א','אָלֶף','אָלֶף','–‖–‖ء / –','אַבָּא','dad‖Papa‖بابا','Silent: it only carries a vowel.‖Stumm: Es trägt nur einen Vokal.‖يقابل الألف والهمزة، ولا يُسمع غالباً إلا حركته.'],
['ב','בֵּית','בֵּית','b / v‖b / w‖ب / ڤ','בַּיִת','house‖Haus‖بيت','With a dot inside b, without it v.‖Mit Punkt b, ohne Punkt w.‖مع النقطة ب، وبدونها ڤ كما في «ڤيديو».'],
['ג','גִּימֶל','גִּימֶל','g‖g‖گ','גֶּשֶׁם','rain‖Regen‖مطر','Always as in “go”.‖Immer wie in „gut“.‖مثل الجيم المصرية.'],
['ד','דָּלֶת','דָּלֶת','d‖d‖د','דֶּלֶת','door‖Tür‖باب',''],
['ה','הֵא','הֵא','h‖h‖ه','הַר','mountain‖Berg‖جبل','At the end of a word it is silent and usually stands for a.‖Am Wortende stumm, meist nach a.‖في آخر الكلمة لا تُسمع، وتدلّ غالباً على ألف قبلها.'],
['ו','וָו','וָו','v / o / u‖w / o / u‖ڤ / ۆ / و','וֶרֶד','rose‖Rose‖وردة','As a consonant v. It also writes the vowels o (וֹ) and u (וּ).‖Als Konsonant w. Es schreibt auch die Vokale o (וֹ) und u (וּ).‖تُلفظ ڤ لا واواً، وتُكتب بها أيضاً الحركتان ۆ (וֹ) وو (וּ).'],
['ז','זַיִן','זַיִן','z‖s‖ز','זְמַן','time‖Zeit‖زمن','As in “zoo”.‖Stimmhaft wie in „Rose“.‖مثل الزاي.'],
['ח','חֵית','חֵית','ch‖ch‖خ','חָבֵר','friend‖Freund‖صديق','As in Scottish “loch”.‖Wie in „Bach“.‖تُلفظ اليوم خاءً عند أغلب الناس، وأصلها حاء.'],
['ט','טֵית','טֵית','t‖t‖ت','טוֹב','good‖gut‖جيّد','Sounds the same as ת.‖Klingt wie ת.‖تُلفظ تاءً، من غير تفخيم.'],
['י','יוֹד','יוֹד','y / i‖j / i‖ي','יֶלֶד','boy‖Junge‖ولد','As in “yes”, or the vowel i.‖Wie j in „ja“ oder der Vokal i.‖مثل الياء، أو علامة على الكسرة الطويلة.'],
['כ','כָּף','כָּף','k / ch‖k / ch‖ك / خ','כֶּלֶב','dog‖Hund‖كلب','With a dot k, without it like ח.‖Mit Punkt k, ohne Punkt wie ח.‖مع النقطة ك، وبدونها خ.'],
['ל','לָמֶד','לָמֶד','l‖l‖ل','לֶחֶם','bread‖Brot‖خبز',''],
['מ','מֵם','מֵם','m‖m‖م','מַיִם','water‖Wasser‖ماء',''],
['נ','נוּן','נוּן','n‖n‖ن','נֵר','candle‖Kerze‖شمعة',''],
['ס','סָמֶךְ','סָמֶךְ','s‖ss‖س','סֵפֶר','book‖Buch‖كتاب','Always sharp, as in “sun”.‖Immer scharf wie in „Bus“.‖مثل السين.'],
['ע','עַיִן','עַיִן','–‖–‖ء / ع','עִיר','city‖Stadt‖مدينة','Most people say it like א, so it is silent.‖Die meisten sprechen es wie א, also stumm.‖أغلب الناس يلفظونها كالهمزة، ومنهم من يلفظها عيناً.'],
['פ','פֵּא','פֵּא','p / f‖p / f‖پ / ف','פֶּה','mouth‖Mund‖فم','With a dot p, without it f.‖Mit Punkt p, ohne Punkt f.‖مع النقطة پ كما في «پيتزا»، وبدونها ف.'],
['צ','צָדִי','צָדִי','ts‖z‖تس','צֶבַע','colour‖Farbe‖لون','As in “cats”.‖Wie z in „Zeit“.‖تاء وسين معاً: «تس».'],
['ק','קוֹף','קוֹף','k‖k‖ك','קָפֶה','coffee‖Kaffee‖قهوة','Sounds the same as כּ.‖Klingt wie כּ.‖تُلفظ كافاً لا قافاً.'],
['ר','רֵישׁ','רֵישׁ','r‖r‖ر','רֹאשׁ','head‖Kopf‖رأس','In the throat, like a French r.‖Hinten im Rachen, wie das deutsche r.‖من الحلق، قريبة من الغين.'],
['שׁ','שִׁין','שִׁין','sh‖sch‖ش','שֶׁמֶשׁ','sun‖Sonne‖شمس','Dot on the right: sh.‖Punkt rechts: sch.‖النقطة على اليمين: ش.'],
['שׂ','שִׂין','שִׂין','s‖ss‖س','שָׂדֶה','field‖Feld‖حقل','The same letter with the dot on the left: s.‖Derselbe Buchstabe mit Punkt links: s.‖الحرف نفسه والنقطة على اليسار: س.'],
['ת','תָּו','תָּו','t‖t‖ت','תַּפּוּז','orange‖Orange‖برتقالة',''],
['ך','כָּף סוֹפִית','כָּף סוֹפִית','ch‖ch‖خ','מֶלֶךְ','king‖König‖ملك',FIN],
['ם','מֵם סוֹפִית','מֵם סוֹפִית','m‖m‖م','יוֹם','day‖Tag‖يوم',FIN],
['ן','נוּן סוֹפִית','נוּן סוֹפִית','n‖n‖ن','גַּן','garden‖Garten‖حديقة',FIN],
['ף','פֵּא סוֹפִית','פֵּא סוֹפִית','f‖f‖ف','כַּף','spoon‖Löffel‖ملعقة',FIN],
['ץ','צָדִי סוֹפִית','צָדִי סוֹפִית','ts‖z‖تس','עֵץ','tree‖Baum‖شجرة',FIN],
].map(([l,n,say,snd,ex,m,note])=>[l,n,say,T(snd),ex,T(m),T(m),T(note)]);
LANG.CODE=Object.fromEntries([['א','alef'],['ב','bet'],['ג','gimel'],['ד','dalet'],['ה','he'],['ו','vav'],['ז','zayin'],['ח','het'],['ט','tet'],['י','yod'],['כ','kaf'],['ל','lamed'],['מ','mem'],['נ','nun'],['ס','samekh'],['ע','ayin'],['פ','pe'],['צ','tsadi'],['ק','qof'],['ר','resh'],['שׁ','shin'],['שׂ','sin'],['ת','tav'],['ך','kaf-sofit'],['ם','mem-sofit'],['ן','nun-sofit'],['ף','pe-sofit'],['ץ','tsadi-sofit']]);
LANG.SAY=Object.fromEntries(LANG.ABC_ROWS.map(r=>[r[0],r[2]]));
LANG.IPA={'א':'ˈalef','ב':'bet','ג':'ˈɡimel','ד':'ˈdalet','ה':'he','ו':'vav','ז':'ˈzajin','ח':'χet','ט':'tet','י':'jud','כ':'kaf','ל':'ˈlamed','מ':'mem','נ':'nun','ס':'ˈsameχ','ע':'ˈʔajin','פ':'pe','צ':'ˈtsadi','ק':'kuf','ר':'ʁeʃ','שׁ':'ʃin','שׂ':'sin','ת':'tav','ך':'kaf soˈfit','ם':'mem soˈfit','ן':'nun soˈfit','ף':'pe soˈfit','ץ':'ˈtsadi soˈfit'};
LANG.CONFUSE=[['ב','כ','פ'],['ג','נ','ז'],['ד','ר','ך'],['ה','ח','ת'],['ו','ז','ן','י'],['ט','מ','ס','ם'],['ע','צ','ץ'],['שׁ','שׂ'],['ק','ר','ה'],['א','ע'],['ף','ך','ן'],['ל','ך']];
/* letter dictation: short words, spelled letter by letter */
LANG.ABBR=[['גן','garden‖Garten‖حديقة'],['דג','fish‖Fisch‖سمكة'],['יד','hand‖Hand‖يد'],['לב','heart‖Herz‖قلب'],['בית','house‖Haus‖بيت'],['ילד','boy‖Junge‖ولد'],['מים','water‖Wasser‖ماء'],['לחם','bread‖Brot‖خبز'],['ספר','book‖Buch‖كتاب'],['טוב','good‖gut‖جيّد'],['חלון','window‖Fenster‖نافذة'],['קפה','coffee‖Kaffee‖قهوة']].map(([w,m])=>[w,T(m),T(m)]);
LANG.SURNAMES=['לוי','כהן','מזרחי','פרץ','ביטון','דהן','אברהם','חדד','גבאי','כץ','נועם','תמר','יעל','דניאל','סמיר'];
/* the vowel signs: [sign, name, explanation, [[word, meaning], …]] */
LANG.ABC_SIGNS=T({title:'The vowel signs (nikud)‖Die Vokalzeichen (Nikud)‖الحركات (النيقود)',
  intro:'They tell you which vowel follows the letter. Several signs have the same sound. The first lessons always show them; later texts mostly leave them out.‖Sie zeigen, welcher Vokal auf den Buchstaben folgt. Mehrere Zeichen klingen gleich. In den ersten Lektionen stehen sie immer da, spätere Texte lassen sie meist weg.‖تدلّ على الصوت الذي يلي الحرف، ولبعضها صوت واحد. تظهر دائماً في الدروس الأولى، ثم تقلّ في النصوص اللاحقة.',
  rows:[
    ['בָּ בַּ','קָמָץ, פַּתָּח','Both are a.‖Beide sind a.‖كلاهما مثل الفتحة.',[['אַבָּא','dad‖Papa‖بابا'],['יָד','hand‖Hand‖يد']]],
    ['בֵּ בֶּ','צֵירֵי, סֶגּוֹל','Both are e, as in “bed”.‖Beide sind e wie in „Bett“.‖كلاهما ێ: صوت بين الفتحة والكسرة كما في «بيت» العاميّة.',[['סֵפֶר','book‖Buch‖كتاب'],['לֶחֶם','bread‖Brot‖خبز']]],
    ['בִּ','חִירִיק','i, often followed by י.‖i, oft folgt ein י.‖مثل الكسرة، وكثيراً ما تتبعه י.',[['שִׁיר','song‖Lied‖أغنية']]],
    ['בֹּ בּוֹ','חוֹלָם','o: a dot above, mostly on a ו.‖o: ein Punkt oben, meist auf einem ו.‖ۆ كما في «يوم» العاميّة: نقطة في الأعلى، غالباً فوق ו.',[['יוֹם','day‖Tag‖يوم'],['טוֹב','good‖gut‖جيّد']]],
    ['בֻּ בּוּ','קֻבּוּץ, שׁוּרוּק','u: three dots below, or a ו with a dot inside.‖u: drei Punkte unten oder ein ו mit Punkt darin.‖مثل الضمّة: ثلاث نقاط تحت الحرف، أو ו بداخلها نقطة.',[['סֻכָּר','sugar‖Zucker‖سكّر'],['תַּפּוּחַ','apple‖Apfel‖تفّاحة']]],
    ['בְּ','שְׁוָא','No vowel, or a very short e.‖Kein Vokal oder ein sehr kurzes e.‖بلا حركة مثل السكون، أو ێ قصيرة جداً.',[['יַלְדָּה','girl‖Mädchen‖بنت'],['יְלָדִים','children‖Kinder‖أولاد']]],
    ['בּ כּ פּ','דָּגֵשׁ','The dot inside changes three letters: b, k, p. Without it: v, ch, f.‖Der Punkt im Buchstaben verändert drei Laute: b, k, p. Ohne ihn: w, ch, f.‖النقطة داخل الحرف تغيّر صوت ثلاثة حروف: ب وك وپ، وبدونها ڤ وخ وف.',[['כֶּלֶב','dog‖Hund‖كلب'],['פִּיל','elephant‖Elefant‖فيل'],['אוֹכֶל','food‖Essen‖طعام']]]]});
LANG.COMBO_GAP=500;
LANG.ABC_STYLE={
  letters:'Clear, calm teacher of Modern Hebrew. Slow and distinct: names of single letters, as when spelling a word. Same pitch, volume and falling tone for each one.',
  sounds:'Clear, calm teacher of Modern Hebrew. Slow and distinct: tiny syllables exactly as pointed, never spelled out. Same volume for each one.',
  words:'Clear, calm teacher of Modern Hebrew reading a word list to beginners: slow and distinct, correct word stress, same volume and falling tone for each word.',
  phrases:'Clear, friendly teacher of Modern Hebrew reading single example sentences to beginners: a little slow, natural intonation, no long pause inside a sentence.'};

/* ---------- how pointed Hebrew sounds today, in the letters and spelling habits of the learner's language (Ammar, 2026-12-22):
   שֶׁמֶשׁ is shemesh in English, schemesch in German, شێمێش in Arabic. latWord() writes one sign per sound, SPELL turns the signs into that spelling ---------- */
LANG.LATIN_NOTE=T('The small letters show the sound: ch as in Scottish “loch”, ts as in “cats”, tch as in “match”, a as in “father”, e as in “bed”, i as in “ski”, u as in “blue”.‖Die kleine Schrift zeigt den Klang, geschrieben wie im Deutschen: ch immer wie in „Bach“, z wie in „Zeit“, w wie in „Wein“, s weich wie in „Rose“, ss scharf wie in „Wasser“.‖الكتابة الصغيرة تبيّن اللفظ بحروف عربية، وفيها حروف لأصوات لا توجد في الفصحى: ێ صوت e كما في «بيت» العاميّة، وۆ صوت o كما في «يوم» العاميّة، وڤ صوت v كما في «ڤيديو»، وپ صوت p كما في «پيتزا»، وگ هي الجيم المصرية.');
LANG.latinDir=ui==='ar'?'rtl':'ltr';
const CON={א:'',ב:'v',ג:'g',ד:'d',ה:'h',ו:'v',ז:'z',ח:'X',ט:'t',י:'y',כ:'X',ך:'X',ל:'l',מ:'m',ם:'m',נ:'n',ן:'n',ס:'s',ע:'',פ:'f',ף:'f',צ:'C',ץ:'C',ק:'k',ר:'r',ש:'S',ת:'t'},HARD={ב:'b',כ:'k',ך:'k',פ:'p'},
  VOW={'\u05B1':'e','\u05B2':'a','\u05B3':'o','\u05B4':'i','\u05B5':'e','\u05B6':'e','\u05B7':'a','\u05B8':'a','\u05B9':'o','\u05BA':'o','\u05BB':'u','\u05C7':'o'};
const O_WORDS=new Set(['כל','בכל','לכל','מכל','הכל','תכנית','חכמה','צהרים','הצהרים','בצהרים','אזנים','צהריים','הצהריים','בצהריים','קדם','מחרתים'].filter(w=>w!=='קדם'&&w!=='מחרתים'));
const latWord=w=>{
  const bareW=LANG.norm(w);
  const us=[...w.normalize('NFC').matchAll(/([\u05D0-\u05EA])([\u05B0-\u05BC\u05C1\u05C2\u05C7]*)([׳']?)/g)].map(m=>({l:m[1],s:m[2],g:m[3],d:m[2].includes('\u05BC'),sh:m[2].includes('\u05B0'),v:[...m[2]].map(c=>VOW[c]||'').join('')}));
  let out='';
  us.forEach((u,i)=>{const p=us[i-1],n=us[i+1],last=i===us.length-1;
    if(u.l==='ו'){if(u.d&&!u.v&&!u.sh&&(!p||!p.v&&!p.sh)){out+='u';return}if(u.v==='o'&&(!p||!p.v&&!p.sh)){out+='o';return}}
    if(u.l==='י'&&!u.v&&!u.sh&&p&&p.g&&!p.v){out+='i';return}
    if(u.l==='י'&&!u.v&&!u.sh&&!u.d&&p&&/[ie]$/.test(p.v))return;
    if(u.l==='י'&&last&&!u.v&&p&&p.l==='י')return; // יי is one sound
    if(u.l==='י'&&!u.v&&!u.sh&&!u.d&&n&&n.l==='ו'&&!n.v&&!n.d&&i===us.length-2&&p&&p.v==='a')return; // ־ָיו is said -av
    if(u.l==='ה'&&last&&!u.d&&!u.v)return;
    let c=u.d&&HARD[u.l]||CON[u.l];if(u.l==='ש'&&u.s.includes('\u05C2'))c='s';
    if(u.g)c={ג:'J',צ:'T',ץ:'T',ז:'Z',ת:'Q'}[u.l]||c;
    let v=u.v;if(v==='a'&&/\u05B8/.test(u.s)&&O_WORDS.has(bareW)&&(i<=1||/^[בלמה]?כל$/.test(bareW)))v='o';
    if(last&&/[חע]/.test(u.l)&&u.s.includes('\u05B7')){out+='a'+c;return}
    if(/[אע]/.test(u.l)&&out&&/[aeiou]$/.test(out)&&v&&v===out.slice(-1))c='’';
    out+=c+v;
    if(u.sh&&!last){const first=i===0;if(first?(/[ילמנרוב כ]/.test(u.l)||n&&/[אהע]/.test(n.l)):p&&p.sh||n&&CON[n.l]===CON[u.l]&&!n.d)out+='e'}
  });
  return SPELL[ui](out)};
/* X = ch in loch, C = ts, S = sh, T = tch, J = j in jeans, Z = s in pleasure, Q = th; the rest is what it looks like (y as in yes, z as in zoo) */
const put=(m,x)=>[...x].map(c=>m[c]??c).join('');
const AR_CON={b:'ب',v:'ڤ',g:'گ',d:'د',h:'ه',z:'ز',X:'خ',t:'ت',y:'ي',k:'ك',l:'ل',m:'م',n:'ن',s:'س',p:'پ',f:'ف',C:'تس',r:'ر',S:'ش',T:'تش',J:'ج',Z:'ج',Q:'ث','’':''};
const SPELL={
  en:x=>put({X:'ch',C:'ts',S:'sh',T:'tch',J:'j',Z:'zh',Q:'th'},x),
  de:x=>put({X:'ch',C:'z',S:'sch',T:'tsch',J:'dsch',Z:'sch',Q:'th',v:'w',y:'j',z:'s'},x.replace(/(^|[aeiou’])s(?=[aeiou])/g,'$1ß')).replace(/ß/g,'ss'),
  ar:x=>[...x].map((c,i)=>{const p=x[i-1],free=!p||/[aeiou’]/.test(p); // free: no consonant carries the vowel, so a hamza does
    return c==='a'?(!p?'أ':free?'ئا':'ا'):c==='i'?(!p?'إي':free?'ئي':p==='y'?'ِي':'ي'):c==='u'?(!p?'أو':free?'ئو':'و'):c==='o'?(!p?'أۆ':free?'ئۆ':'ۆ'):c==='e'?(!p?'إێ':free?'ئێ':'ێ'):AR_CON[c]??c}).join('')};
LANG.latin=t=>{const o=String(t||'').replace(/\[\[|\]\]/g,'').normalize('NFC').replace(/[\u05B0-\u05BC\u05C1\u05C2\u05C7\u05D0-\u05EA׳']+/g,w=>/[\u05D0-\u05EA]/.test(w)?latWord(w):w).replace(/\u05BE/g,'-');return ui==='ar'?o.replace(/,/g,'،').replace(/\?/g,'؟').replace(/;/g,'؛'):o};

/* what is written, sound (the signs of latWord), clip code, what the voice says, IPA, wrong choices, words (Hebrew|meaning; no comma inside a meaning) */
LANG.COMBO_ROWS=[
['שָׁ','Sa','sha','שָׁ','ʃa','שֶׁ שׁוּ שׁוֹ','שָׁלוֹם|hello / peace‖hallo / Frieden‖مرحباً / سلام;שָׁנָה|year‖Jahr‖سنة;שָׁעוֹן|watch‖Uhr‖ساعة'],
['שֶׁ','Se','she','שֶׁ','ʃe','שָׁ שׁוּ שׁוֹ','שֶׁמֶשׁ|sun‖Sonne‖شمس;שֶׁלִּי|mine‖mein‖لي;שֶׁקֶט|quiet‖Ruhe‖هدوء'],
['שׁוּ','Su','shu','שׁוּ','ʃu','שָׁ שֶׁ שׁוֹ','שׁוּק|market‖Markt‖سوق;שׁוּב|again‖wieder‖مرة أخرى;שׁוּם|garlic‖Knoblauch‖ثوم'],
['לוֹ','lo','lo','לוֹ','lo','לִי לוּ לָ','שָׁלוֹם|hello / peace‖hallo / Frieden‖مرحباً / سلام;מָלוֹן|hotel‖Hotel‖فندق;חָלוֹם|dream‖Traum‖حلم'],
['לִי','li','li','לִי','li','לוֹ לוּ לָ','לִימוֹן|lemon‖Zitrone‖ليمون;אוּלִי|maybe‖vielleicht‖ربما;לִירָה|lira‖Lira‖ليرة'],
['ִים','im','im','אִים','im','וֹת ִית ָה','יְלָדִים|children‖Kinder‖أولاد;סְפָרִים|books‖Bücher‖كتب;שִׁירִים|songs‖Lieder‖أغانٍ'],
['וֹת','ot','ot','אוֹת','ot','ִים ִית ָה','בָּנוֹת|girls‖Mädchen‖بنات;חֲנוּיּוֹת|shops‖Läden‖دكاكين;שָׁנוֹת|years of‖Jahre von‖سنوات'],
['ָה','a','ah','אָה','a','ִים וֹת ִית','מוֹרָה|teacher (f.)‖Lehrerin‖معلّمة;שָׁנָה|year‖Jahr‖سنة;תּוֹדָה|thank you‖danke‖شكراً'],
['ִית','it','it','אִית','it','ִים וֹת ָה','עִבְרִית|Hebrew‖Hebräisch‖العبرية;עֲרָבִית|Arabic‖Arabisch‖العربية;כּוֹסִית|small glass‖Gläschen‖كأس صغيرة'],
['ַיִ','ayi','ayi','אַיִ','aji','ֶה וֹת ִים','מַיִם|water‖Wasser‖ماء;זַיִת|olive‖Olive‖زيتونة;עַיִן|eye‖Auge‖عين'],
['חַ','aX','ach','אַח','aχ','הָ עַ רַ','תַּפּוּחַ|apple‖Apfel‖تفّاحة;פָּתוּחַ|open‖offen‖مفتوح;יָרֵחַ|moon‖Mond‖قمر'],
['צ׳','T','tsh','צִ׳י','tʃi','ג׳ ז׳ צ','צ׳יפְּס|chips‖Pommes‖بطاطا مقلية;צ׳ילִי|chilli‖Chili‖فلفل حار;פּוֹנְצ׳וֹ|poncho‖Poncho‖بونشو'],
['ג׳','J','dzh','גִ׳י','dʒi','צ׳ ז׳ ג','ג׳ירָפָה|giraffe‖Giraffe‖زرافة;ג׳ינְס|jeans‖Jeans‖جينز;קוֹטֵג׳|cottage cheese‖Hüttenkäse‖جبن قريش'],
['הַ','ha','ha','הַ','ha','לָ שֶׁ בָּ','הַבַּיִת|the house‖das Haus‖البيت;הַיּוֹם|today‖heute‖اليوم;הַשּׁוּק|the market‖der Markt‖السوق'],
].map(([c,ar,code,say,ipa,no,ws])=>[c,SPELL[ui](ar),code,say,ipa,no,ws.split(';').filter(w=>w.split('|')[0].includes(c)).map(w=>{const[a,m]=w.split('|'),t=T(m);return`${a}|${t}|${t}`}).join(',')]);

/* ---------- the lesson on letter shapes, after the alphabet: end forms and handwriting ---------- */
LANG.FORMS={hand:'"Gveret Levin"',nojoin:'',
  intro:T('Two things look different from the printed alphabet: five letters change at the end of a word, and people write by hand with other shapes than the printed ones. You read print in books and on screens, and handwriting on notes, whiteboards and cards.‖Zwei Dinge sehen anders aus als im gedruckten Alphabet: Fünf Buchstaben ändern sich am Wortende, und mit der Hand schreibt man andere Formen als im Druck. Druckschrift steht in Büchern und auf Bildschirmen, Handschrift auf Zetteln, Tafeln und Karten.‖شيئان يختلفان عن الأبجدية المطبوعة: خمسة حروف يتغيّر شكلها في آخر الكلمة، والناس يكتبون باليد أشكالاً غير المطبوعة. حروف الطباعة في الكتب والشاشات، وحروف اليد في الملاحظات والبطاقات وعلى السبورة.'),
  t:T({finals:'Five letters at the end of a word‖Fünf Buchstaben am Wortende‖خمسة حروف في آخر الكلمة',hand:'The letters by hand‖Die Buchstaben in Handschrift‖الحروف بخطّ اليد',print:'Print‖Druck‖مطبوع',write:'Handwriting‖Handschrift‖بخطّ اليد',tap:'Tap a letter to hear it.‖Tippe auf einen Buchstaben, um ihn zu hören.‖الضغط على الحرف يُسمِع اسمه.',words:'Words in both scripts‖Wörter in beiden Schriften‖كلمات بالخطّين',special:'Good to know‖Gut zu wissen‖معلومات مفيدة',
    whichLetter:'Which letter is this in print?‖Welcher Buchstabe ist das im Druck?‖ما هذا الحرف في الطباعة؟',whichWord:'Which word is this?‖Welches Wort ist das?‖ما هذه الكلمة؟',whichEnd:'Which letter is missing at the end?‖Welcher Buchstabe fehlt am Ende?‖ما الحرف الناقص في الآخر؟',typeIt:'Read the handwriting and type the word.‖Lies die Handschrift und tippe das Wort.‖المطلوب قراءة خطّ اليد وكتابة الكلمة.',
    ex1:'Handwritten letters‖Buchstaben in Handschrift‖حروف بخطّ اليد',ex2:'Handwritten words‖Wörter in Handschrift‖كلمات بخطّ اليد',ex3:'The right ending‖Das richtige Ende‖الحرف الأخير الصحيح',ex4:'Read and type‖Lesen und tippen‖قراءة وكتابة'}),
  letters:[...'אבגדהוזחטיכלמנסעפצקרשת','ך','ם','ן','ף','ץ'],
  finals:T([['כ','ך','מֶלֶךְ','king‖König‖ملك'],['מ','ם','שָׁלוֹם','hello, peace‖hallo, Frieden‖مرحباً، سلام'],['נ','ן','חַלּוֹן','window‖Fenster‖نافذة'],['פ','ף','סוֹף','end‖Ende‖نهاية'],['צ','ץ','עֵץ','tree‖Baum‖شجرة']]),
  words:T([['שָׁלוֹם','hello, peace‖hallo, Frieden‖مرحباً، سلام'],['תּוֹדָה','thank you‖danke‖شكراً'],['בַּיִת','house‖Haus‖بيت'],['סֵפֶר','book‖Buch‖كتاب'],['אֶרֶץ','country, land‖Land‖أرض، بلد'],['לֶחֶם','bread‖Brot‖خبز'],['חָבֵר','friend‖Freund‖صديق'],['מַיִם','water‖Wasser‖ماء'],['עִיר','city‖Stadt‖مدينة'],['קָפֶה','coffee‖Kaffee‖قهوة'],['גַּן','garden‖Garten‖حديقة'],['טוֹב','good‖gut‖جيّد']]),
  ends:T([['שלו','ם','hello‖hallo‖مرحباً'],['חלו','ן','window‖Fenster‖نافذة'],['מל','ך','king‖König‖ملك'],['ע','ץ','tree‖Baum‖شجرة'],['סו','ף','end‖Ende‖نهاية'],['יו','ם','day‖Tag‖يوم'],['דר','ך','way‖Weg‖طريق'],['ג','ן','garden‖Garten‖حديقة'],['אר','ץ','land‖Land‖أرض'],['כס','ף','money‖Geld‖نقود']]),
  special:T(['Handwritten letters are not joined either.‖Auch die Buchstaben der Handschrift werden nicht verbunden.‖حروف اليد أيضاً لا تتّصل ببعضها.','Handwritten notes have no vowel signs.‖In handschriftlichen Notizen stehen keine Vokalzeichen.‖الملاحظات المكتوبة باليد تخلو من الحركات.','On a keyboard the end forms have keys of their own: ך ם ן ף ץ.‖Auf der Tastatur haben die Endformen eigene Tasten: ך ם ן ף ץ.‖للأشكال النهائية مفاتيح خاصة على لوحة المفاتيح: ך ם ן ף ץ.'])};

/* ---------- onboarding, topics, goals ---------- */
LANG.NEEDS=T([['Speaking','Speaking with confidence‖Sicher sprechen‖التحدّث بثقة'],['Listening','Understanding what I hear‖Verstehen, was ich höre‖فهم المسموع'],['Reading','Reading Hebrew script and texts‖Hebräische Schrift und Texte lesen‖قراءة الخط العبري والنصوص'],['Writing','Writing messages‖Nachrichten schreiben‖كتابة الرسائل'],['Grammar','Grammar‖Grammatik‖القواعد'],['Vocabulary','Vocabulary‖Wortschatz‖المفردات'],['Pronunciation','Pronunciation‖Aussprache‖النطق']]);
LANG.BRIDGE_CHIPS=[];
LANG.MONO=T([['A1','מָה יֵשׁ בַּחֶדֶר?','What is in the room?‖Was ist im Zimmer?‖ماذا يوجد في الغرفة؟'],['A2','מָה עָשִׂיתָ אֶתְמוֹל?','What did you do yesterday?‖Was hast du gestern gemacht?‖ماذا حدث أمس؟'],['B1','מה היה קשה היום?','What was difficult today?‖Was war heute schwierig?‖ما الصعب اليوم؟'],['C1','איזה הרגל היית רוצה לשנות?','Which habit would you like to change?‖Welche Gewohnheit möchtest du ändern?‖ما العادة التي تستحق التغيير؟']]);
LANG.LEVELS={A1:[T('A1 — Beginner‖A1 — Anfänger‖A1 — مبتدئ'),'very simple, short sentences, sentences without a verb and the present tense, common everyday words, fully pointed (nikud)'],A2:[T('A2 — Elementary‖A2 — Grundstufe‖A2 — أساسي'),'simple sentences, past, present and future, infinitive, everyday vocabulary, fully pointed (nikud)'],B1:[T('B1 — Intermediate‖B1 — Mittelstufe‖B1 — متوسط'),'normal everyday Hebrew, also clauses with ש, כי, אם, full spelling without nikud except where a word could be misread'],B2:[T('B2 — Upper intermediate‖B2 — Obere Mittelstufe‖B2 — فوق المتوسط'),'natural Hebrew with complex sentences, as in newspapers and at work, no nikud'],C1:[T('C1 — Advanced‖C1 — Fortgeschritten‖C1 — متقدّم'),'complex, precise Hebrew, idiomatic expressions, demanding topics, no nikud'],C2:[T('C2 — Proficient‖C2 — Annähernd muttersprachlich‖C2 — قريب من لغة أهلها'),'near-native, nuanced Hebrew with fine differences of style and register, also literary and biblical expressions, no nikud']};
LANG.TOPICS={
 alltag:['Everyday life and family‖Alltag und Familie‖الحياة اليومية والعائلة','Everyday life and family'],
 einkaufen:['Shopping and the market‖Einkaufen und Markt‖التسوّق والسوق','Shopping at the market or in a clothes shop (you play the seller)'],
 nachbarn:['Neighbours and visits‖Nachbarn und Besuche‖الجيران والزيارات','A visit or a chat with a neighbour (you play the neighbour)'],
 freizeit:['Hobbies and free time‖Hobbys und Freizeit‖الهوايات ووقت الفراغ','A chat about hobbies, weekends and free time'],
 essen:['Restaurant and café‖Restaurant und Café‖المطعم والمقهى','Ordering in a restaurant or café (you play the waiter)'],
 verkehr:['Getting around‖Unterwegs in der Stadt‖التنقّل في المدينة','Taking a taxi, bus or train, asking for directions (you play a helpful local)'],
 reise:['Airport and hotel‖Flughafen und Hotel‖المطار والفندق','Travel: check-in at the airport or hotel (you play the member of staff)'],
 arzt:['At the doctor‖Beim Arzt‖عند الطبيب','At the doctor: describing symptoms (you play the doctor)'],
 termin:['Appointments‖Termine‖المواعيد','Making, moving or cancelling an appointment on the phone (you play the receptionist)'],
 wohnung:['Home and landlord‖Wohnung und Vermieter‖السكن وصاحب البيت','Looking for a flat or solving a problem with the landlord (you play the landlord)'],
 schule:['School and children‖Schule und Kinder‖المدرسة والأولاد','A talk with a child’s teacher (you play the teacher)'],
 bewerbung:['Job interview‖Vorstellungsgespräch‖مقابلة العمل','A job interview (you play the interviewer)'],
 arbeit:['At work‖Bei der Arbeit‖في العمل','Conversations at work with colleagues and the manager'],
 beruf:['My profession‖Mein Beruf‖مهنتي','A professional conversation in the learner’s field ({prof}): typical situations and vocabulary'],
 medien:['News and media‖Nachrichten und Medien‖الأخبار والإعلام','Talking about a piece of news'],
 kultur:['Culture and traditions‖Kultur und Traditionen‖الثقافة والتقاليد','A conversation about food, music, books, festivals and customs'],
 meinung:['Opinions and discussion‖Meinung und Diskussion‖الرأي والنقاش','A discussion: exchanging opinions, giving reasons, agreeing and disagreeing'],
 uni:['Studies and university‖Studium und Universität‖الدراسة والجامعة','A talk with a student adviser about a course (you play the adviser)'],
 frei:['Free conversation‖Freies Gespräch‖محادثة حرّة','A free conversation about the learner’s interests']
};
LANG.TOPICS=T(LANG.TOPICS);
LANG.GOALS=T([
 {id:'daily',t:'Everyday life‖Alltag‖الحياة اليومية',d:'Shopping, neighbours and appointments‖Einkaufen, Nachbarn und Termine‖التسوّق والجيران والمواعيد',topics:['einkaufen','nachbarn','termin'],rel:['work'],de:'manage everyday life in Hebrew'},
 {id:'work',t:'Work‖Arbeit‖العمل',d:'Colleagues, customers, projects‖Kollegen, Kunden, Projekte‖الزملاء والزبائن والمشاريع',topics:['arbeit','bewerbung','termin'],rel:['prof','news'],de:'communicate in Hebrew at work'},
 {id:'study',t:'Studies‖Studium‖الدراسة',d:'University, exams and academic texts‖Universität, Prüfungen und Fachtexte‖الجامعة والامتحانات والنصوص الأكاديمية',topics:['uni','meinung','medien'],rel:['news','read'],de:'study in Hebrew'},
 {id:'prof',t:'My profession‖Mein Fachgebiet‖مجال عملي',d:'The language of my job‖Die Sprache meines Berufs‖لغة المهنة',topics:['beruf','arbeit'],rel:['work'],de:'work in the learner’s own profession in Hebrew'},
 {id:'travel',t:'Travel‖Reisen‖السفر',d:'Airport, hotel, market and finding your way‖Flughafen, Hotel, Markt und Orientierung‖المطار والفندق والسوق ومعرفة الطريق',topics:['reise','essen','verkehr'],rel:['daily','culture'],de:'travel with confidence in Hebrew'},
 {id:'family',t:'Family and friends‖Familie und Freunde‖العائلة والأصدقاء',d:'Talk to relatives, friends and in-laws‖Mit Verwandten, Freunden und Schwiegereltern sprechen‖الحديث مع الأقارب والأصدقاء',topics:['alltag','nachbarn','essen'],rel:['daily','culture'],de:'talk to Hebrew-speaking family and friends'},
 {id:'read',t:'Read books‖Bücher lesen‖قراءة الكتب',d:'From signs and messages to literature‖Von Schildern und Nachrichten bis zur Literatur‖من اللافتات والرسائل إلى الأدب',topics:['kultur','medien'],rel:['news','culture'],de:'read Hebrew texts and literature'},
 {id:'news',t:'News‖Nachrichten‖الأخبار',d:'Understand newspapers and broadcasts‖Zeitungen und Sendungen verstehen‖فهم الصحف والبرامج',topics:['medien','meinung'],rel:['study'],de:'understand Hebrew news'},
 {id:'culture',t:'Languages and culture‖Sprachen und Kultur‖اللغات والثقافة',d:'Music, food, history and the family of Semitic languages‖Musik, Essen, Geschichte und die semitischen Sprachen‖الموسيقى والطعام والتاريخ واللغات السامية',topics:['kultur','essen','freizeit'],rel:['travel','read'],de:'get to know the culture and the history of the language'}
]);
LANG.CATS=T({artikel:'The article ה, gender and את‖Der Artikel ה, Geschlecht und את‖أداة التعريف ה والجنس وאת',verb:'Verbs and tenses‖Verben und Zeiten‖الأفعال والأزمنة',wortstellung:'Word order and agreement‖Wortstellung und Übereinstimmung‖ترتيب الكلمات والمطابقة',praeposition:'Prepositions‖Präpositionen‖حروف الجر',wortschatz:'Vocabulary‖Wortschatz‖المفردات',rechtschreibung:'Spelling‖Rechtschreibung‖الإملاء',woertlich:'Word-for-word translation‖Wörtliche Übersetzung‖ترجمة حرفية',andere:'Other mistakes‖Andere Fehler‖أخطاء أخرى'});
LANG.CATDE={artikel:'the article ה, definite and indefinite, את before a definite object, masculine and feminine',verb:'verb forms (binyan, person, tense, infinitive)',wortstellung:'word order and agreement (adjective after noun, same gender, number and definiteness; construct state)',praeposition:'prepositions, also with endings (לי, איתך, בשבילו)',wortschatz:'suitable words and expressions',rechtschreibung:'spelling (letters that sound alike: א/ע, ט/ת, כ/ח/ק, ב/ו; final letters)',woertlich:'thinking in Hebrew instead of translating word for word',andere:'common mistakes'};
LANG.EXAM=[
 {id:'place',n:0,ar:T('Placement by conversation‖Einstufung im Gespräch‖تحديد المستوى بالمحادثة'),d:T('A short talk with questions of rising difficulty that completes the placement test.‖Ein kurzes Gespräch mit immer schwierigeren Fragen, das den Einstufungstest ergänzt.‖حديث قصير بأسئلة تزداد صعوبة، يكمّل اختبار تحديد المستوى.'),mins:4,
  make:()=>({task_ar:T('Answer the coach’s questions as well as you can. They get harder step by step.‖Beantworte die Fragen des Coachs, so gut du kannst. Sie werden nach und nach schwieriger.‖المطلوب الإجابة عن أسئلة المدرّب قدر الإمكان. تزداد صعوبتها شيئاً فشيئاً.'),points:[],
   de:'Placement talk in Modern Hebrew: ask 6 questions one after another with rising difficulty (A1 → B2), one question per turn. Do not make them easier.'})}
];
LANG.NO_DE_VOICE=T('Your device has no Hebrew voice, so it reads Hebrew with the voice of another language. Install Hebrew in the device settings under text-to-speech, then open the app again.‖Dein Gerät hat keine hebräische Stimme und liest Hebräisch mit der Stimme einer anderen Sprache vor. Installiere Hebräisch in den Geräteeinstellungen unter „Sprachausgabe“ und öffne die App dann neu.‖لا يوجد صوت عبري على هذا الجهاز، فيقرأ العبرية بصوت لغة أخرى. الحل: تثبيت العبرية من إعدادات الجهاز ضمن «تحويل النص إلى كلام»، ثم فتح التطبيق من جديد.');
LANG.MALE_V=/\bmale|\bman\b|avri|asaf|hed|-c-|-d-/i;
LANG.FEMALE_V=/female|hila|carmit|google/i;
LANG.FAIL_RE=/(לא\s+(ניתן|יכול|יכולה|הצלחתי)\s+(לגשת|לפתוח|לטעון)|cannot\s+access|can't\s+access|unable\s+to\s+(access|retrieve)|access\s+denied|not\s+(available|accessible))/i;

/* ---------- grammar syllabus: the units of the learning path ---------- */
LANG.GRAMMAR={
 A1:[['מִשְׁפָּט בְּלִי פֹּעַל','Sentences without a verb: I am, you are‖Sätze ohne Verb: ich bin, du bist‖جملة بلا فعل: أنا، أنتَ، أنتِ'],['זָכָר וּנְקֵבָה','Masculine and feminine, this is‖Männlich und weiblich, das ist‖المذكر والمؤنث، هذا وهذه'],['הֵא הַיְּדִיעָה','The article ה, and in, to, from‖Der Artikel ה und in, nach, aus‖أداة التعريف ה مع في وإلى ومِن'],['שֶׁלִּי, שֶׁלְּךָ','My, your, his, her‖Mein, dein, sein, ihr‖الملكية: لي، لك، له، لها'],['יֵשׁ וְאֵין','There is, to have, and numbers‖Es gibt, haben und Zahlen‖يوجد، عندي، والأعداد'],['שֵׁם הַתֹּאַר','Adjectives and agreement‖Adjektive und ihre Angleichung‖الصفة ومطابقتها'],['זְמַן הוֹוֶה','The present tense‖Die Gegenwart‖الزمن الحاضر'],['שְׁאֵלָה וּשְׁלִילָה','Questions, negation and את‖Fragen, Verneinung und את‖السؤال والنفي وאת']],
 A2:[['זְמַן עָבָר','The past tense‖Die Vergangenheit‖الزمن الماضي'],['שֵׁם הַפֹּעַל','The infinitive: want to, can, have to‖Der Infinitiv: wollen, können, müssen‖المصدر المؤوّل: أريد أن، أستطيع أن، يجب أن'],['זְמַן עָתִיד','The future tense‖Die Zukunft‖زمن المستقبل'],['לִי, אוֹתִי, אִיתִּי','Prepositions with endings: to me, me, with me‖Präpositionen mit Endungen: mir, mich, mit mir‖حروف الجر مع الضمائر: لي، إياي، معي'],['סְמִיכוּת','Two nouns together: the construct state‖Zwei Nomen zusammen: die Smichut‖الإضافة (السميخوت)'],['הַשְׁוָאָה','Comparing: bigger, the biggest‖Vergleichen: größer, am größten‖المقارنة: أكبر، الأكبر'],['בִּנְיַן פִּיעֵל וְהִפְעִיל','Verb patterns: pi’el and hif’il‖Verbmuster: Piel und Hifil‖وزنا «بيعيل» و«هفعيل»'],['צִיוּוּי וּבַקָּשָׁה','Commands and requests‖Aufforderungen und Bitten‖الأمر والطلب']],
 B1:[['מִשְׁפְּטֵי זִיקָה','Relative clauses with ש‖Relativsätze mit ש‖الجمل الموصولة مع ש'],['בִּנְיַן הִתְפַּעֵל','The pattern hitpa’el‖Das Verbmuster Hitpael‖وزن «هتبعيل»'],['סִבָּה וְתוֹצָאָה','Because and therefore‖Weil und deshalb‖السبب والنتيجة'],['תְּנַאי קַיָּם','Real conditions with אם‖Reale Bedingungen mit אם‖الشرط الممكن مع אם'],['הָיָה + הוֹוֶה','Used to, and would like‖Früher immer, und würde gern‖كان يفعل، وأودّ أن'],['בִּנְיַן נִפְעַל','The pattern nif’al‖Das Verbmuster Nifal‖وزن «نفعل»'],['מִשְׁפְּטֵי זְמַן','When, before, after, until‖Als, bevor, nachdem, bis‖عندما، قبل، بعد، حتى'],['שֵׁם הַפְּעוּלָּה','The verbal noun‖Das Verbalnomen‖المصدر']],
 B2:[['סָבִיל: פּוּעַל וְהוּפְעַל','The passive: pu’al and huf’al‖Das Passiv: Pual und Hufal‖المبني للمجهول: «بوعَل» و«هوفعَل»'],['תְּנַאי בָּטֵל','Unreal conditions with אילו and אם היה‖Irreale Bedingungen mit אילו und אם היה‖الشرط غير الممكن مع אילו وאם היה'],['דִּיבּוּר עָקִיף','Reported speech‖Die indirekte Rede‖الكلام المنقول'],['וִיתּוּר וְנִיגּוּד','Although, despite, whereas‖Obwohl, trotz, während‖مع أنّ، رغم، بينما'],['תַּכְלִית','Purpose: in order to, so that‖Zweck: um zu, damit‖الغاية: لكي، حتى'],['פְּעָלִים חֲלָשִׁים','Weak verbs‖Schwache Verben‖الأفعال المعتلّة'],['סְתָמִי','Impersonal sentences: one says, it is worth‖Unpersönliche Sätze: man sagt, es lohnt sich‖الجمل العامة: يُقال، من الأفضل'],['מִילּוֹת קִישּׁוּר','Linking words in a text‖Verknüpfungen im Text‖أدوات الربط في النص']],
 C1:[['כִּינּוּיֵי קִנְיָן חֲבוּרִים','Possessive endings: his home, in my opinion‖Besitzendungen: sein Haus, meiner Meinung nach‖ضمائر الملكية المتّصلة'],['סְמִיכוּת מוּרְכֶּבֶת','Chains and doubled construct‖Ketten und doppelte Smichut‖الإضافة المركّبة والمزدوجة'],['לְשׁוֹן הָעִיתּוֹנוּת','The language of the press‖Die Sprache der Presse‖لغة الصحافة'],['מִבְנֵה הַמִּשְׁפָּט וְהַדְגָּשָׁה','Word order for emphasis‖Wortstellung zur Hervorhebung‖ترتيب الجملة للتوكيد'],['מִלִּים יוֹצְרוֹת מִלִּים','How words are built: roots and patterns‖Wortbildung: Wurzeln und Muster‖بناء الكلمات: الجذور والأوزان'],['צֵירוּפֵי יַחַס וּפֹעַל','Verbs and their prepositions‖Verben und ihre Präpositionen‖الأفعال وحروف جرّها'],['הֶסְתַּיְּגוּת וְדַרְגוֹת וַדָּאוּת','Hedging and degrees of certainty‖Abschwächen und Grade der Gewissheit‖التحفّظ ودرجات اليقين'],['לְשׁוֹן אֲקָדֶמִית','Academic language‖Wissenschaftssprache‖اللغة الأكاديمية']],
 C2:[['דִּימּוּי וּמֶטָפוֹרָה','Simile and metaphor‖Vergleich und Metapher‖التشبيه والاستعارة'],['אִירוֹנְיָה וְרֶמֶז','Irony and implied meaning‖Ironie und Andeutung‖السخرية والتلميح'],['מִשְׁלָבִים','Registers: from slang to high style‖Sprachebenen: vom Slang zum hohen Stil‖مستويات اللغة: من العاميّة إلى الفصيح'],['פִּתְגָּמִים וְנִיבִים','Proverbs and idioms‖Sprichwörter und Redewendungen‖الأمثال والتعابير'],['לְשׁוֹן הַמִּקְרָא','Biblical Hebrew in today’s language‖Biblisches Hebräisch in der heutigen Sprache‖لغة التوراة في عبرية اليوم'],['אֲרָמִית וְלַעַז','Aramaic and loanwords‖Aramäisch und Lehnwörter‖الآرامية والكلمات الدخيلة'],['רֶטוֹרִיקָה וְשִׁכְנוּעַ','Argument and public speaking‖Argumentation und Rede‖الحجاج والخطابة'],['לְשׁוֹן הַסִּפְרוּת','The language of literature‖Die Sprache der Literatur‖لغة الأدب']]
};
LANG.GRAMMAR=T(LANG.GRAMMAR);

/* ---------- pronunciation: what speakers of Arabic, German and English find hard ---------- */
LANG.SOUNDS=T([
 {id:'chet',t:'ח / כ',ipa:'χ',tip:'As in Scottish “loch”, never k or h.‖Wie in „Bach“, auch nach e und i, nie wie in „ich“.‖خاء واضحة في الحالتين، لا كاف ولا هاء.',ex:['חָבֵר','לֶחֶם','אוֹכֶל','מֶלֶךְ','תַּפּוּחַ'],pairs:[['אָח','אַךְ'],['חַם','קָם']],s:'הֶחָבֵר שֶׁלִּי אוֹכֵל לֶחֶם חַם.'},
 {id:'resh',t:'ר',ipa:'ʁ',tip:'Made far back in the throat, like a French r, not with the tip of the tongue.‖Hinten im Rachen wie das deutsche r, auch am Silbenende hörbar.‖من آخر الحلق وقريبة من الغين، لا بطرف اللسان.',ex:['רֹאשׁ','סֵפֶר','עִיר','דֶּרֶךְ','מָחָר'],pairs:[['רַק','דַּק'],['עִיר','עִיד']],s:'מָחָר רוּת קוֹרֵאת סֵפֶר.'},
 {id:'tsadi',t:'צ',ipa:'ts',tip:'t and s in one go, as in “cats”, also at the start of a word.‖Wie z in „Zeit“.‖تاء وسين في نفَس واحد، لا صاد.',ex:['צָהֳרַיִים','צֶבַע','עֵץ','מִיץ','רוֹצֶה'],pairs:[['צַד','סַד'],['מִיץ','מִיס']],s:'אֲנִי רוֹצֶה מִיץ בַּצָּהֳרַיִם.'},
 {id:'p_b',t:'פּ / בּ',ipa:'p / b',tip:'p with a small puff of air, b with voice.‖p mit Hauch, b stimmhaft, auch am Wortende.‖p بلا اهتزاز في الحلق ومع نفخة هواء، أما b فهي الباء المعروفة.',ex:['פֶּה','פִּיל','תַּפּוּז','בַּיִת','אַבָּא'],pairs:[['פֹּה','בּוֹ'],['פַּר','בַּר']],s:'אַבָּא שָׂם תַּפּוּז בַּפֶּה.'},
 {id:'v_f',t:'ב / פ',ipa:'v / f',tip:'v with voice, f without. A single ו as a consonant is v too, never w.‖ב wie w in „Wein“, פ wie f. Auch ו als Konsonant klingt wie w.‖v هي فاء مع اهتزاز في الحلق. وحرف ו الساكن يُلفظ v أيضاً، لا واواً.',ex:['עֶרֶב','חָבֵר','וֶרֶד','סוֹף','קָפֶה'],pairs:[['טוֹב','תֹּף'],['גַּב','גַּף']],s:'עֶרֶב טוֹב, חָבֵר! קָפֶה?'},
 {id:'e_i',t:'ֵ / ִ',ipa:'e / i',tip:'Keep e and i apart: e as in “bed”, i as in “see”, but short.‖e wie in „Bett“, i wie in „Liebe“, aber kurz.‖التفريق بين e (بين الفتحة والكسرة) وi (كسرة صافية) يغيّر المعنى.',ex:['סֵפֶר','שֵׁם','עִיר','שִׁיר','אֵין'],pairs:[['שֵׁם','שִׂים'],['עֵט','עִיט']],s:'אֵין עֵט, יֵשׁ סֵפֶר שִׁירִים.'},
 {id:'o_u',t:'וֹ / וּ',ipa:'o / u',tip:'o as in “more”, u as in “too”. Both are short and pure.‖o wie in „Gott“, u wie in „gut“, beide kurz.‖o بين الفتحة والضمّة، وu ضمّة صافية. الخلط بينهما يغيّر الكلمة.',ex:['יוֹם','טוֹב','שׁוּק','סוּס','תּוֹדָה'],pairs:[['שׁוֹר','שׁוּר'],['אוֹר','אוּר']],s:'יוֹם טוֹב בַּשּׁוּק.'},
 {id:'sh_s',t:'שׁ / ס',ipa:'ʃ / s',tip:'שׁ is sh; שׂ and ס are both s.‖שׁ ist sch; שׂ und ס sind beide scharfes s.‖שׁ شين، أما שׂ وס فكلاهما سين.',ex:['שֶׁמֶשׁ','רֹאשׁ','סוּס','עֶשֶׂר','יִשְׂמַח'],pairs:[['שָׁם','שָׂם'],['שַׁר','סָר']],s:'שָׁם עוֹמְדִים עֲשָׂרָה סוּסִים.'},
 {id:'z',t:'ז',ipa:'z',tip:'With voice, as in “zoo”.‖Stimmhaft wie s in „Rose“, nie ts.‖زاي عادية، بخلاف צ.',ex:['זְמַן','זֶה','אָז','תַּפּוּז','מִזְרָח'],pairs:[['זֶה','צֵא'],['עֵז','עֵץ']],s:'אָז זֶה הַזְּמַן!'},
 {id:'stress',t:'ˈ',ipa:'ˈ',tip:'Most words are stressed on the last syllable: sha-LOM, to-DA. Many short nouns are stressed before it: SE-fer, BA-yit.‖Die meisten Wörter betont man auf der letzten Silbe: scha-LOM, to-DA. Viele kurze Nomen davor: SE-fer, BA-jit.‖أغلب الكلمات يقع نبرها على المقطع الأخير: شا-لوم، تو-دا. وكثير من الأسماء القصيرة على ما قبله: سِـ-فِر، با-يِت.',ex:['שָׁלוֹם','תּוֹדָה','סֵפֶר','בַּיִת','מְדַבֵּר'],pairs:[],s:'תּוֹדָה, זֶה סֵפֶר מְעַנְיֵין.'},
 {id:'shva',t:'ְ',ipa:'– / e',tip:'Usually nothing: k’tana is said ktana. Only a few beginnings get a short e: yeladim, medaber.‖Meist nichts: ktana. Nur manche Anfänge haben ein kurzes e: jeladim, medaber.‖غالباً سكون: كتانا. وبعض البدايات فقط تأخذ e قصيرة: يِلاديم، مِدابير.',ex:['קְטַנָּה','גְּדוֹלָה','יְלָדִים','מְדַבֵּר','סְפָרִים'],pairs:[],s:'יְלָדִים קְטַנִּים קוֹרְאִים סְפָרִים.'}
]);

/* ---------- skills and stories ---------- */
LANG.LISTEN_SHAPE={dialog:'a natural dialogue in Hebrew between two people with names (e.g. נועה, דניאל, סמיר, רות), preferably a woman and a man, 8–12 short turns; gender m or f for each person',announce:'a voicemail or a public announcement, 4–7 sentences, with concrete information (time, place, number)',story:'a short story in 6–9 sentences'};
LANG.READ_SHAPE={email:'an email or letter (e.g. from a landlord, school, employer or friend), 80–150 words',ads:'3–4 short ads or notices (e.g. classes, flats, jobs, offers) with concrete details',info:'a short information text or part of a leaflet, 100–160 words',story:'a short story, 100–150 words'};
LANG.WRITE_SHAPE={email:'a semi-formal or formal email (e.g. to a landlord, teacher, doctor’s office or colleague) with 4 points to cover',sms:'a short private message to a friend or neighbour with 3 points to cover',describe:'a short text about a day or an experience with 3–4 guiding questions',opinion:'an opinion text on one question with 3 points (opinion, reasons, example)'};
LANG.WORLDS=T([
 {id:'haifa',t:'My first week in Haifa‖Meine erste Woche in Haifa‖أسبوعي الأول في حيفا',de:'הַשָּׁבוּעַ הָרִאשׁוֹן שֶׁלִּי בְּחֵיפָה',d:'A new flat, curious neighbours and a lost key.‖Eine neue Wohnung, neugierige Nachbarn und ein verlorener Schlüssel.‖شقة جديدة وجيران فضوليون ومفتاح ضائع.',c:['#1d4e89','#ffffff'],p:'The main character has just moved to Haifa. First week: a lost key, neighbours from different backgrounds, buses up and down the hill, first friendships. Everyday adventures with humour and warmth. No politics.'},
 {id:'mystery',t:'The missing ring‖Der verschwundene Ring‖الخاتم المفقود',de:'תַּעֲלוּמַת הַטַּבַּעַת',d:'A ring disappears from a café, and there is only one witness.‖In einem Café verschwindet ein Ring, und es gibt nur einen Zeugen.‖خاتم يختفي من مقهى، ولا يوجد إلا شاهد واحد.',c:['#2b2d42','#f2c14e'],p:'A valuable ring disappears from a small café by the sea. The main character was there and helps Inspector Yael solve the case. Witnesses contradict each other: whoever listens carefully finds the truth. Exciting, but not violent.'},
 {id:'job',t:'The dream job‖Der Traumjob‖وظيفة الأحلام',de:'עֲבוֹדַת הַחֲלוֹמוֹת',d:'An ad, an interview, a first day at work.‖Eine Anzeige, ein Gespräch, ein erster Arbeitstag.‖إعلان ومقابلة وأول يوم عمل.',c:['#1f7a4d','#ffffff'],p:'The main character finds a job ad that fits their profession, applies, has an interview and lives through the first days at work with colleagues, a strict manager and one helpful coworker.'},
 {id:'desert',t:'A trip to the desert‖Ausflug in die Wüste‖رحلة إلى الصحراء',de:'טִיּוּל לַמִּדְבָּר',d:'A car breaks down, the stars come out, and the guide tells an old story.‖Ein Auto bleibt stehen, die Sterne gehen auf, und der Reiseführer erzählt eine alte Geschichte.‖سيارة تتعطّل، ونجوم تظهر، ودليل يروي حكاية قديمة.',c:['#b45309','#fff7ed'],p:'A trip to the desert: a car problem, a night under the stars, a mix-up with the luggage, and an odd but lovable guide named Salim.'},
 {id:'tale',t:'A tale from the old market‖Ein Märchen vom alten Markt‖حكاية من السوق القديم',de:'אַגָּדָה מֵהַשּׁוּק הַיָּשָׁן',d:'A clever cat, an old bookseller and a lamp that grants no wishes.‖Eine kluge Katze, ein alter Buchhändler und eine Lampe, die keine Wünsche erfüllt.‖قطة ذكية وبائع كتب عجوز ومصباح لا يحقّق الأمنيات.',c:['#5b2a86','#f4e9d8'],p:'A fairy tale in an old market: a talking clever cat, an old bookseller and a lamp that refuses to grant wishes. Fairy-tale tone, but clear language.'},
 {id:'goal',t:'A story from my life‖Eine Geschichte aus meinem Leben‖قصة من حياتي',de:'הַסִּפּוּר שֶׁלִּי',d:'Built on your goals, your job and your everyday life.‖Rund um deine Ziele, deinen Beruf und deinen Alltag.‖قصة مبنية على الأهداف والمهنة والحياة اليومية.',c:['#5b6bd6','#ffffff'],p:''}
]);
LANG.STYLE=['A1: sentences without a verb and present tense only, very short sentences (at most 7 words), basic vocabulary, fully pointed.','A2: past, present and future, infinitives, short sentences, simple clauses with כי and כש, everyday vocabulary, fully pointed.','B1: narration in the past, clauses with ש, אם, כי, natural dialogue, no nikud except where a word could be misread.','B2: more complex sentences, conditions, passive, idiomatic expressions.','C1: nuanced, literary style, reported speech, hints the reader has to work out.','C2: rich literary Hebrew with imagery, irony, proverbs and changes of register.'];
})();

/* ---------- interface strings that only this app uses come translated already; nothing to add ---------- */
window.LANG.i18n={};
