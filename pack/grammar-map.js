/* grammar-map.js — the knowledge graph of Hebrew grammar for the Grammar Learning Engine (docs/grammar-engine.md in deutsch-trainer).
   Every unit of the course is a concept here; a unit gets a lesson of the engine when pack/grammar-<level>.js has one for it. The others are an
   outline and keep their old cards. Names of units come from LANG.GRAMMAR. Check: node ../deutsch-trainer/tools/check-grammar.mjs . */
(()=>{
'use strict';
const concepts=[],relations=[];
/* grammar_id, unit, what it needs (! = cannot do without it), related, leads to. LANG.GRAMMAR already holds the learner's language only */
const U=(id,level,i,needs='',related='',leads='')=>{const n=LANG.GRAMMAR[level][i][1];concepts.push({grammar_id:id,name:{en:n,de:n,ar:n},level,units:[[level,i]]});
  for(const x of needs.split(' ').filter(Boolean))relations.push({from:id,to:x.replace('!',''),type:x[0]==='!'?'hard_prerequisite':'soft_prerequisite'});
  for(const to of related.split(' ').filter(Boolean))relations.push({from:id,to,type:'related_concept'});for(const to of leads.split(' ').filter(Boolean))relations.push({from:id,to,type:'advanced_extension'})};

/* ---------- A1 ---------- */
U('nominal-sentence','A1',0,'','gender','word-order');
U('gender','A1',1,'','nominal-sentence','adjective');
U('article','A1',2,'','gender','construct');
U('possessive','A1',3,'gender','','possessive-endings');
U('have-numbers','A1',4,'possessive','gender');
U('adjective','A1',5,'!gender article','','comparative');
U('present','A1',6,'gender','','habitual');
U('question-negation','A1',7,'nominal-sentence article','present');
/* ---------- A2 ---------- */
U('past','A2',0,'present','','habitual');
U('infinitive','A2',1,'present','','purpose');
U('future','A2',2,'!present','past','imperative');
U('prepositions','A2',3,'possessive','question-negation','verb-prepositions');
U('construct','A2',4,'!article possessive','','construct-chains');
U('comparative','A2',5,'!adjective');
U('piel-hifil','A2',6,'!present past','','passive');
U('imperative','A2',7,'!future');
/* ---------- B1 ---------- */
U('relative','B1',0,'article','','word-order');
U('hitpael','B1',1,'!past piel-hifil','nifal');
U('cause','B1',2,'','','linking');
U('real-condition','B1',3,'!future','','unreal-condition');
U('habitual','B1',4,'!past present','','unreal-condition');
U('nifal','B1',5,'!past piel-hifil','hitpael','passive');
U('time-clauses','B1',6,'past','cause','linking');
U('verbal-noun','B1',7,'piel-hifil construct','','press');
/* ---------- B2 ---------- */
U('passive','B2',0,'!piel-hifil nifal','','press');
U('unreal-condition','B2',1,'!habitual real-condition');
U('reported-speech','B2',2,'relative','','press');
U('concession','B2',3,'cause','','linking');
U('purpose','B2',4,'!infinitive future','cause');
U('weak-verbs','B2',5,'!past future','','word-formation');
U('impersonal','B2',6,'infinitive','passive','academic');
U('linking','B2',7,'cause concession','','academic');
/* ---------- C1 ---------- */
U('possessive-endings','C1',0,'!possessive construct','','literary');
U('construct-chains','C1',1,'!construct','possessive-endings');
U('press','C1',2,'verbal-noun passive','reported-speech');
U('word-order','C1',3,'relative','','rhetoric');
U('word-formation','C1',4,'piel-hifil verbal-noun','weak-verbs');
U('verb-prepositions','C1',5,'!prepositions');
U('hedging','C1',6,'impersonal','academic');
U('academic','C1',7,'linking impersonal','verbal-noun');
/* ---------- C2 ---------- */
U('metaphor','C2',0,'comparative','proverbs','literary');
U('irony','C2',1,'hedging','metaphor');
U('registers','C2',2,'press','academic');
U('proverbs','C2',3,'','biblical');
U('biblical','C2',4,'possessive-endings','registers','literary');
U('aramaic-loans','C2',5,'word-formation','registers');
U('rhetoric','C2',6,'word-order linking','irony');
U('literary','C2',7,'metaphor','registers');

LANG.GRAM={concepts,relations,skills:[],terms:{},cards:{},lessons:[],activities:[],errors:{},error_sets:{},aliases:{},detect:{},course:{},course_skills:{}};
LANG.GRAM.add=x=>{const G=LANG.GRAM;for(const k of['concepts','relations','skills','lessons','activities'])G[k].push(...(x[k]||[]));for(const k of['cards','errors','error_sets','aliases','detect','course','course_skills'])Object.assign(G[k],x[k]||{})};
})();
