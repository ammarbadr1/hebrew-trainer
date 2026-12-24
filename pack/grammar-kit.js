/* grammar-kit.js — the Hebrew app's texts for the short notation of the grammar lessons. The notation is explained in js/gle-kit.js
   (deutsch-trainer). Texts of the lessons and meanings of the sentences: 'English|German|Arabic', always all three. */
(()=>{
'use strict';
GLE.kit(LANG.GRAM,{langs:['en','de','ar'],tr:['en','de','ar'],bridge:['en','de','ar'],plain:LANG.norm,
 Q:{g:'Complete the sentence.|Ergänze den Satz.|أكملي الجملة.',m:'Choose the right answer.|Wähle die richtige Antwort.|اختاري الإجابة الصحيحة.',s:'Which sentence fits the situation?|Welcher Satz passt zur Situation?|أيّ جملة تناسب الموقف؟',o:'Put the words in order.|Bringe die Wörter in die richtige Reihenfolge.|رتّبي الكلمات.',f:'There is one mistake. Write the sentence correctly.|Ein Fehler steckt im Satz. Schreibe ihn richtig.|في الجملة خطأ واحد. اكتبيها صحيحة.',k:'Make a sentence with these words.|Bilde einen Satz mit diesen Wörtern.|كوّني جملة من هذه الكلمات.'},
 own:'Only the form of the rule is checked.|Geprüft wird nur die Form der Regel.|يُفحص شكل القاعدة فقط.',
 cause:n=>({en:`Maybe «${n.en}» needs more practice.`,de:`Vielleicht braucht «${n.de}» mehr Übung.`,ar:`ربما يحتاج «${n.ar}» إلى مزيد من التدريب.`})
});
})();
