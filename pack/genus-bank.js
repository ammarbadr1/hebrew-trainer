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
const why=(w,g,k)=>k?WHY[k]:g==='m'?WHY.no:/ה$/.test(w)?WHY.ah:WHY.at;
const W=(m,f)=>[[m,'m'],[f,'f']].flatMap(([s,g])=>s.split(';').map(x=>{const[l,t]=x.trim().split('='),[w,k]=l.split('*');return[w,g,T(t),why(w,g,k)]}));
LANG.GENUS={
  cats:[{g:'m',de:'זָכָר',ar:T('masculine‖männlich‖مذكر')},{g:'f',de:'נְקֵבָה',ar:T('feminine‖weiblich‖مؤنث')}],
  show:(w,g)=>(/[\u05B0-\u05BC]/.test(w)?g==='f'?'זֹאת ':'זֶה ':g==='f'?'זאת ':'זה ')+w,
  words:{
A1:W('בַּיִת*t=house‖Haus‖بيت;סֵפֶר=book‖Buch‖كتاب;שֻׁלְחָן=table‖Tisch‖طاولة;כִּסֵּא=chair‖Stuhl‖كرسي;לֶחֶם=bread‖Brot‖خبز;חָלָב=milk‖Milch‖حليب;יֶלֶד=boy‖Junge‖ولد;אִישׁ=man‖Mann‖رجل;יוֹם=day‖Tag‖يوم;לַיְלָה*h=night‖Nacht‖ليل;כֶּלֶב=dog‖Hund‖كلب;תַּפּוּחַ=apple‖Apfel‖تفاحة',
 'מִשְׁפָּחָה=family‖Familie‖عائلة;דִּירָה=flat‖Wohnung‖شقة;מִטָּה=bed‖Bett‖سرير;תְּמוּנָה=picture‖Bild‖صورة;עוּגָה=cake‖Kuchen‖كعكة;יַלְדָּה=girl‖Mädchen‖بنت;אִשָּׁה=woman‖Frau‖امرأة;מְכוֹנִית=car‖Auto‖سيارة;דֶּלֶת=door‖Tür‖باب;אִמָּא*w=mum‖Mama‖أم;יָד*b=hand‖Hand‖يد;עִיר*x=city‖Stadt‖مدينة'),
A2:W('רְחוֹב=street‖Straße‖شارع;חֶדֶר=room‖Zimmer‖غرفة;מִטְבָּח=kitchen‖Küche‖مطبخ;מִכְתָּב=letter‖Brief‖رسالة;כַּרְטִיס=ticket‖Fahrkarte‖تذكرة;מַפְתֵּחַ=key‖Schlüssel‖مفتاح;יָם=sea‖Meer‖بحر;גֶּשֶׁם=rain‖Regen‖مطر;שָׂדֶה*e=field‖Feld‖حقل;רֹאשׁ=head‖Kopf‖رأس;שֶׁלֶג=snow‖Schnee‖ثلج;זַיִת*t=olive‖Olive‖زيتونة',
 'תַּחֲנָה=stop, station‖Haltestelle‖محطة;חֲנוּת=shop‖Laden‖متجر;רַכֶּבֶת=train‖Zug‖قطار;חֻלְצָה=shirt‖Hemd‖قميص;מַחְבֶּרֶת=notebook‖Heft‖دفتر;שָׁנָה=year‖Jahr‖سنة;מַתָּנָה=present‖Geschenk‖هدية;רֶגֶל*b=leg, foot‖Bein, Fuß‖رجل، قدم;עַיִן*b=eye‖Auge‖عين;אֹזֶן*b=ear‖Ohr‖أذن;אֶרֶץ*x=country, land‖Land‖أرض، بلد;כּוֹס*x=glass, cup‖Glas, Becher‖كأس'),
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
