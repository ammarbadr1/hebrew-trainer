/* genus-bank.js — masculine or feminine? Words for the exercise on gender (js/genus.js in deutsch-trainer, docs/engine.md there).
   Words that are used in both genders (רוח, סכין, דרך, שמש …) are left out on purpose. Vowel signs in A1 and A2, from B1 without.
   A mark after the word says why it is what it is: *b part of the body in a pair, *w a woman, *x to be learned by heart,
   *t the ת belongs to the word itself, *h לילה, *e the ending ־ֶה. Each word becomes [word, gender, meaning, why]. */
(()=>{
'use strict';
const LANG=window.LANG,T=LANG.two;
const WHY=T({
  b:'Parts of the body that come in pairs are usually feminine, even without an ending.‖Körperteile, die es doppelt gibt, sind meist weiblich, auch ohne Endung.‖أعضاء الجسم المزدوجة مؤنثة غالباً حتى بلا علامة تأنيث، كما في العربية.',
  w:'The word names a woman, so it is feminine without the usual ending.‖Das Wort bezeichnet eine Frau und ist deshalb auch ohne die übliche Endung weiblich.‖الكلمة تدلّ على امرأة، فهي مؤنثة بلا علامة التأنيث المعتادة.',
  x:'Feminine without any ending: learn this one by heart.‖Weiblich ohne Endung: Dieses Wort musst du dir merken.‖مؤنثة بلا علامة تأنيث: كلمة تُحفظ كما هي.',
  t:'Masculine: the ת belongs to the word itself here and is not a feminine ending.‖Männlich: Das ת gehört hier zum Wort selbst und ist keine weibliche Endung.‖مذكر: حرف ת هنا من أصل الكلمة وليس علامة تأنيث.',
  h:'An exception: it ends in ־ָה but is masculine.‖Eine Ausnahme: Es endet auf ־ָה, ist aber männlich.‖استثناء: تنتهي بـ ־ָה لكنها مذكر.',
  e:'Words that end in ־ֶה (spoken “e”) are masculine; only ־ָה is a feminine ending.‖Wörter auf ־ֶה (gesprochen „e“) sind männlich; nur ־ָה ist eine weibliche Endung.‖الكلمات المنتهية بـ ־ֶה مذكرة؛ علامة التأنيث هي ־ָה فقط.',
  ah:'The ending ־ָה almost always marks a feminine word.‖Die Endung ־ָה zeigt fast immer ein weibliches Wort.‖النهاية ־ָה علامة تأنيث في معظم الكلمات.',
  at:'Words that end in ת are mostly feminine.‖Wörter, die auf ת enden, sind meist weiblich.‖الكلمات المنتهية بحرف ת مؤنثة غالباً.',
  no:'No feminine ending, and not one of the exceptions: masculine.‖Keine weibliche Endung und keine der Ausnahmen: männlich.‖لا علامة تأنيث، وليست من الاستثناءات: مذكر.'});
const why=(w,g,k)=>WHY[k||(g==='m'?/\u05B8ה$/.test(w)?'h':/ה$/.test(w)?'e':/ת$/.test(w)?'t':'no':/ה$/.test(w)?'ah':/ת$/.test(w)?'at':'x')];
const TAG={};
const W=(m,f)=>[[m,'m'],[f,'f']].flatMap(([s,g])=>s.split(';').map(x=>{const[l,t]=x.trim().split('='),[w,k]=l.split('*');if(k)TAG[w]=k;return[w,g,T(t),why(w,g,k)]}));
/* ---------- the learner's own words ---------- */
/* nouns of the lessons and practice texts, so that a saved one is known. Not in here: words that could also be a verb or an
   adjective when written without vowel signs, plurals, and nouns of both genders */
const M=`משרד מטבח לחם תיק מספר חלב מעיל אוטובוס בן סלט אוהל ראיון לחץ גב שיטפון זר חבל תרגיל צפצוף שומר שיער קהל שלב שותף גלגל מרתף חוט גפרור דגם גוזל קן מציל מרצה*e נאום חפץ שען צאצא אופה*e קטין הרכב שופט שורש מנצח דיוק כנס מדגם קפיץ חוש כרוז שיעור יעד משלב גרזן יתום מוסכניק מצבר בלגן טרמפ נווד הווה*e פער
מדף נהג חלון חוף מחיר ריח עיתון בשר נמל כדורגל קולנוע תור מבצע סוף שער דרכון מחשב חשבון חודש נוף תפריט מרק אורז גיל מלון עט שיר כרטיס מפתח תפוח דג בניין בנין רעש קיר מרכז מקרר ביקור מתכון רוטב גרון טכנאי תנור בקבוק ניסיון שכר שליח רימון בד מדע כריך חוג ציור כדורסל עולם
חמצן מוח נחש נגר פתק גשר נחל סדק תושב מחקר משתתף מסלול קצב עומס דבש סיור פנס ריאיון מדבר כוכב פרק מועד גבס שליש פח ניסוי תרנגול פתרון דרקון פקק ניהול ברז שרברב במאי ניתוח ערפל ייאוש עובש חיידק זיהום דבק שר מומחה*e יתרון ספסל צל עשב זרם ברזל מאמץ גאון וידוי הון פסל שיפוץ קבלן אימוץ מקור תפקיד עשור תקציב קינמון סיר נוזל פיצוי מרקם מרוץ
תקציר צעד סיכון זלזול אסון צוות דוח גג טיעון צלצול נמען מיתר סעיף עדר תו כנר חיישן בלשן זמזום צוף חוזה*e קופאי מחזה*e נוהל סולם תחליף גיליון תשבץ מתווך יושר שעמום מבקר ערעור מיעוט זיוף מגרש נוכל היתר חצץ דובר נוסח מרפק טירון הבל מבטא רציף מופת איפוק לקח צירוף היעדר שגריר סירוב סיפון בול תעלול משקל קלסר קיצוץ משוב מכס כתם סייח חובבן בוז מסדרון יציע קומקום פירור גבול
אבא אח סבא דוד רופא מורה*e תלמיד סטודנט מהנדס מנהל שכן חבר ילד כלב חתול סוס פרח עץ דואר שולחן כיסא ארון חדר רחוב בוקר ערב שבוע זמן קפה*e תה*e סוכר מלח שמן אגס בצל אף פה*e גוף לב כסף טלפון סיפור מכתב צבע כובע עניין דבר`;
const F=`רופאה סטודנטית מדפסת מהנדסת אחות חנות גבינה פקידה נהגת חתונה לקוחה מצלמה סוללה צלחת סדנה תאונה כביסה מונית הקשבה התמדה הרשמה תעלומה מערכת הוראה תחזית שכבה משימה חסידה שורה כלה פרוסה פסקה משמעות מקהלה קורה זכוכית מסירות חלופה טענה גיבורה סקרנות
זמרת מודעה חתולה קומה משפחה תמונה גינה חניה מעלית מאפייה לחמנייה מרפאה תחנה רכבת כניסה שכנה בת טיסה מנהלת הפסקה מסיבה מיטה מסעדה בריכה קבוצה מחברת סבתא*w עבודה עוגה נעל*x מרפסת שכונה הופעה מקדחה חופשה עגבנייה שמחה פשטידה מספרה הנחה ריבה מפה מגירה פגישה רצפה להקה שינה
יכולת ערוגה רשות מקלחת נגינה משאית חצות רשימה סדרה הזדמנות עירייה משכורת חשמלית הצגה נחיתה יצירה אוצרת מסגרת מעבדה סימנייה תעודה נוחות יועצת גדה מחמאה מדרכה סתירה רטיבות במה מערכה דחייה המראה סבלנות עמותה משרה התחייבות ודאות ארמית המלצה הערכה תועלת עובדה שמועה פשרה מסקנה ידית מכסחה קביעות קשת ינקות חיבה תופעה מהדורה תכתובת הטפה נקישה תחפושת משמרת סמטה הוכחה בקתה זהירות דוושה דחיינות אש*x שלולית מולדת טבעת כספת צוואה מעבורת תרנגולת האנשה עבירה מדיניות ירושה טיפה קבלה עקיצה הברקה אנמנזה נעימה באר*x שפה צלקת אבן*x
אם*w אמא*w אימא*w ילדה אישה תלמידה חברה כיתה שאלה תשובה שעה דקה שנה עונה ארוחה ביצה חולצה שמלה בטן*x שפה אוזן*b עין*b יד*b רגל*b כתף*b ברך*b לשון*x ירך*b כף*x ציפור*x עיר*x ארץ*x חצר*x תוכנית בעיה מתנה`;
const NIK=/[\u05B0-\u05BC\u05C1\u05C2\u05C7]/,full=new Map(),plain=new Map();
const add=(w,g,k)=>{const e=[g,k];full.set(w.normalize('NFC'),e);const b=LANG.norm(w),o=plain.get(b);plain.set(b,o===undefined||o&&o[0]===g?o||e:null)}; // null: without vowel signs it could be two words
const load=()=>{for(const ws of Object.values(LANG.GENUS.words))for(const[w,g]of ws)add(w,g,TAG[w]);
  for(const[s,g]of[[M,'m'],[F,'f']])for(const x of s.split(/\s+/)){const[w,k]=x.split('*');add(w,g,k)}};
/* a saved word → [word, gender, why], or null when it is no single noun or the gender is not certain. genus: what the dictionary answered */
const of=(de,{genus,ar}={})=>{
  const w=String(de||'').trim().normalize('NFC');if(!w||/[\s.!?,/־]/.test(w))return null;
  if(genus==='m'||genus==='f')return[w,genus,why(w,genus)];
  if(/^(to|he|she|it|they|er|sie|es) /i.test(ar||''))return null; // verbs
  if(!full.size)load();
  let x=w,e=full.get(w)||plain.get(LANG.norm(w));
  if(!e&&/^ה/.test(w)){x=w.replace(/^ה[\u05B0-\u05BB]?([א-ת])\u05BC?/,'$1');e=plain.get(LANG.norm(x))}
  if(e)return[x,e[0],why(x,e[0],e[1])];
  return w!=="בראשית"&&/^[^ל].*[^\u05B0-\u05C7]ית$/.test(w)&&LANG.norm(w).length>4||/וּת$/.test(w)?[w,'f',WHY.at]:null};
LANG.GENUS={of,
  tip:T('Look at the end of the word first. No feminine ending and not one of the exceptions? Then it is masculine.‖Schau zuerst auf das Wortende. Keine weibliche Endung und keine der Ausnahmen? Dann ist das Wort männlich.‖النظر إلى آخر الكلمة أولاً: بلا علامة تأنيث وليست من الاستثناءات؟ إذن هي مذكر.'),
  rules:T([
    ['f','Words that end in ־ָה are almost always feminine.‖Wörter auf ־ָה sind fast immer weiblich.‖الكلمات المنتهية بـ ־ָה مؤنثة دائماً تقريباً.',['מִשְׁפָּחָה','תְּמוּנָה']],
    ['f','Words that end in ת are mostly feminine: ־ִית, ־וּת, ־ֶת.‖Wörter auf ת sind meist weiblich: ־ִית, ־וּת, ־ֶת.‖الكلمات المنتهية بحرف ת مؤنثة غالباً: ־ִית, ־וּת, ־ֶת.',[['־ִית','מְכוֹנִית','מוֹנִית'],['־וּת','חֲנוּת','בְּרִיאוּת'],['־ֶת','רַכֶּבֶת','מַחְבֶּרֶת']]],
    ['f','Parts of the body that come in pairs are usually feminine.‖Körperteile, die es doppelt gibt, sind meist weiblich.‖أعضاء الجسم المزدوجة مؤنثة غالباً، كما في العربية.',['יָד','רֶגֶל','עַיִן']],
    ['f','A few words are feminine without any ending. Learn them by heart.‖Einige Wörter sind ohne Endung weiblich. Lerne sie auswendig.‖كلمات قليلة مؤنثة بلا علامة، وتُحفظ كما هي.',['עִיר','אֶרֶץ','כּוֹס']],
    ['m','All other words are masculine.‖Alle anderen Wörter sind männlich.‖بقية الكلمات مذكرة.',['סֵפֶר','שׁוּלְחָן','יוֹם']],
    ['m','Words that end in ־ֶה (spoken “e”) are masculine.‖Wörter auf ־ֶה (gesprochen „e“) sind männlich.‖الكلمات المنتهية بـ ־ֶה مذكرة.',['שָׂדֶה','מִקְרֶה']],
    ['m','Careful: sometimes the ת belongs to the word itself, and לַיְלָה is masculine too.‖Achtung: Manchmal gehört das ת zum Wort selbst, und auch לַיְלָה ist männlich.‖انتباه: أحياناً يكون حرف ת من أصل الكلمة، وكلمة לַיְלָה مذكر أيضاً.',[['ת','בַּיִת','זַיִת'],['־ָה','לַיְלָה']]]]),
  cats:[{g:'m',de:'זָכָר',ar:T('masculine‖männlich‖مذكر')},{g:'f',de:'נְקֵבָה',ar:T('feminine‖weiblich‖مؤنث')}],
  show:(w,g)=>(/[\u05B0-\u05BC]/.test(w)?g==='f'?'זֹאת ':'זֶה ':g==='f'?'זאת ':'זה ')+w,
  words:{
A1:W('בַּיִת*t=house‖Haus‖بيت;סֵפֶר=book‖Buch‖كتاب;שׁוּלְחָן=table‖Tisch‖طاولة;כִּיסֵּא=chair‖Stuhl‖كرسي;לֶחֶם=bread‖Brot‖خبز;חָלָב=milk‖Milch‖حليب;יֶלֶד=boy‖Junge‖ولد;אִישׁ=man‖Mann‖رجل;יוֹם=day‖Tag‖يوم;לַיְלָה*h=night‖Nacht‖ليل;כֶּלֶב=dog‖Hund‖كلب;תַּפּוּחַ=apple‖Apfel‖تفاحة',
 'מִשְׁפָּחָה=family‖Familie‖عائلة;דִּירָה=flat‖Wohnung‖شقة;מִיטָּה=bed‖Bett‖سرير;תְּמוּנָה=picture‖Bild‖صورة;עוּגָה=cake‖Kuchen‖كعكة;יַלְדָּה=girl‖Mädchen‖بنت;אִשָּׁה=woman‖Frau‖امرأة;מְכוֹנִית=car‖Auto‖سيارة;דֶּלֶת=door‖Tür‖باب;אִימָּא*w=mum‖Mama‖أم;יָד*b=hand‖Hand‖يد;עִיר*x=city‖Stadt‖مدينة'),
A2:W('רְחוֹב=street‖Straße‖شارع;חֶדֶר=room‖Zimmer‖غرفة;מִטְבָּח=kitchen‖Küche‖مطبخ;מִכְתָּב=letter‖Brief‖رسالة;כַּרְטִיס=ticket‖Fahrkarte‖تذكرة;מַפְתֵּחַ=key‖Schlüssel‖مفتاح;יָם=sea‖Meer‖بحر;גֶּשֶׁם=rain‖Regen‖مطر;שָׂדֶה*e=field‖Feld‖حقل;רֹאשׁ=head‖Kopf‖رأس;שֶׁלֶג=snow‖Schnee‖ثلج;זַיִת*t=olive‖Olive‖زيتونة',
 'תַּחֲנָה=stop, station‖Haltestelle‖محطة;חֲנוּת=shop‖Laden‖متجر;רַכֶּבֶת=train‖Zug‖قطار;חוּלְצָה=shirt‖Hemd‖قميص;מַחְבֶּרֶת=notebook‖Heft‖دفتر;שָׁנָה=year‖Jahr‖سنة;מַתָּנָה=present‖Geschenk‖هدية;רֶגֶל*b=leg, foot‖Bein, Fuß‖رجل، قدم;עַיִן*b=eye‖Auge‖عين;אֹזֶן*b=ear‖Ohr‖أذن;אֶרֶץ*x=country, land‖Land‖أرض، بلد;כּוֹס*x=glass, cup‖Glas, Becher‖كأس'),
B1:W('מחשב=computer‖Computer‖حاسوب;חוזה*e=contract‖Vertrag‖عقد;שיעור=lesson‖Unterrichtsstunde‖درس;מקצוע=profession‖Beruf‖مهنة;ניסיון=experience, attempt‖Erfahrung, Versuch‖تجربة، محاولة;מבחן=exam‖Prüfung‖امتحان;צוות*t=team‖Team‖فريق;מקום=place‖Ort‖مكان;מחיר=price‖Preis‖سعر;מקרה*e=case, incident‖Fall, Vorfall‖حالة، حادثة',
 'עבודה=work‖Arbeit‖عمل;בעיה=problem‖Problem‖مشكلة;תוכנית=plan, programme‖Plan, Programm‖خطة، برنامج;בריאות=health‖Gesundheit‖صحة;פגישה=meeting‖Treffen‖لقاء;תשובה=answer‖Antwort‖جواب;ברך*b=knee‖Knie‖ركبة;אבן*x=stone‖Stein‖حجر;אש*x=fire‖Feuer‖نار;חצר*x=yard‖Hof‖ساحة، فناء'),
B2:W('תהליך=process‖Prozess‖عملية، سيرورة;משבר=crisis‖Krise‖أزمة;מבנה*e=structure, building‖Struktur, Gebäude‖بنية، مبنى;חוק=law‖Gesetz‖قانون;פיתוח=development‖Entwicklung‖تطوير;יתרון=advantage‖Vorteil‖ميزة;קשר=connection‖Verbindung‖علاقة، صلة;מחקר=research‖Forschung‖بحث علمي;שירות*t=service‖Dienst, Service‖خدمة;ביטחון=security, confidence‖Sicherheit, Vertrauen‖أمن، ثقة',
 'סביבה=environment‖Umwelt‖بيئة;כלכלה=economy‖Wirtschaft‖اقتصاد;אחריות=responsibility‖Verantwortung‖مسؤولية;תרבות=culture‖Kultur‖ثقافة;אפשרות=possibility‖Möglichkeit‖إمكانية;השפעה=influence‖Einfluss‖تأثير;החלטה=decision‖Entscheidung‖قرار;כתף*b=shoulder‖Schulter‖كتف;באר*x=well‖Brunnen‖بئر;ציפור*x=bird‖Vogel‖طائر'),
C1:W('עיקרון=principle‖Prinzip‖مبدأ;פער=gap‖Kluft‖فجوة;מענה*e=response‖Antwort, Reaktion‖ردّ، استجابة;שוויון=equality‖Gleichheit‖مساواة;איזון=balance‖Gleichgewicht‖توازن;עימות*t=confrontation‖Konfrontation‖مواجهة;מאבק=struggle‖Kampf‖كفاح;אתגר=challenge‖Herausforderung‖تحدٍّ',
 'זהות=identity‖Identität‖هوية;תופעה=phenomenon‖Phänomen‖ظاهرة;מדיניות=policy‖Politik (Linie)‖سياسة;תפיסה=perception, concept‖Auffassung‖تصوّر، مفهوم;השלכה=consequence‖Auswirkung‖تبعة;סמכות=authority‖Befugnis‖صلاحية;מגמה=trend‖Tendenz‖اتجاه;נפש*x=soul, psyche‖Seele, Psyche‖نفس'),
C2:W('ניגוד=contrast‖Gegensatz‖تضادّ;מופת*t=model of excellence‖Vorbild, Musterbeispiel‖مثال يُحتذى;מסווה*e=disguise‖Deckmantel‖قناع، ستار;פיוס=reconciliation‖Versöhnung‖مصالحة;הרהור=reflection‖Nachsinnen‖تأمّل;צימאון=thirst‖Durst‖عطش;עיוות*t=distortion‖Verzerrung‖تشويه;ייאוש=despair‖Verzweiflung‖يأس',
 'יהירות=arrogance‖Hochmut‖غرور;תבונה=wisdom, reason‖Klugheit, Vernunft‖حكمة، عقل;אירוניה=irony‖Ironie‖سخرية;מליצה=flowery phrase‖blumige Wendung‖عبارة منمّقة;עצבות=sadness‖Traurigkeit‖حزن;תהילה=glory‖Ruhm‖مجد;צוואה=will, testament‖Testament‖وصية;חרב*x=sword‖Schwert‖سيف')}
};
})();
