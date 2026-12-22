/* pack/prompts.js — every text the engine sends to Gemini for Hebrew, plus short Hebrew texts shown on screen.
   A prompt is a function of what the engine knows ({D, lvl, …}); the field names in the JSON it asks for (de, _ar, …) are fixed by
   the engine: «de» always means the language taught (here Hebrew), «_ar» the learner's language. @NAT@ stands for that language and
   is filled in at the end of this file: English, German or Hebrew, whichever the interface uses. */
(()=>{
'use strict';
const LANG=window.LANG,{LEVELS,TOPICS,STYLE}=LANG;
/* every request says so once: the field names look German */
const EN_NOTE='\nField names ending in _de (or named "de") are only technical names: their content is always HEBREW: Modern Hebrew as spoken and written today, in Hebrew letters, never in Latin letters. Write full nikud for A1 and A2, and from B1 on standard full spelling (ktiv male) without nikud, except where a word could be misread. Field names ending in _ar hold @NAT@.';
const TRANS_RULE=LANG.TRANS_RULE=`
Translations (all fields "ar" and "translation_ar"): translate the meaning exactly into clear @NAT@ – same tense, same person, same negation, add nothing, leave nothing out. Only real, correctly spelled @NAT@ words. Natural @NAT@ word order, not word for word; personal pronouns as that language needs them. Read every translation again and check that it matches the Hebrew sentence exactly.`;
const CORR_SCHEMA=LANG.CORR_SCHEMA=`"corrections":[{"wrong":"the faulty part exactly as written","right":"the same part corrected","explain_ar":"one short sentence in @NAT@","category":"artikel|verb|wortstellung|praeposition|wortschatz|rechtschreibung|woertlich|andere","bridge_ar":"only for woertlich (thought word for word in the first language: its sentence structure, loan translation, idiom): why Hebrew thinks about this differently, 1 sentence in @NAT@; otherwise empty"}],"better":[{"original":"the learner's expression","suggestion":"more natural or better wording","why_ar":"why it is better, one short sentence in @NAT@"}]`;
const BETTER_RULE=LANG.BETTER_RULE=`"better": at most 1 entry, ONLY if the learner's sentence (after correction) is understandable but there is a clearly more natural, more idiomatic or stronger wording at their level. Not the same as a correction. Otherwise an empty array.`;
const TRSCHEMA=LANG.TRSCHEMA='"trans":[{"i":0,"ok":true,"ar":"only if wrong: the right translation","problem_ar":""}]';
const GAP_RULE=LANG.GAP_RULE='For gap: putting answer_de in place of ___ gives a complete, correct sentence that fulfills the instruction; all other words that are needed (e.g. the auxiliary verb) are already in the sentence. Give other correct answers with / (vowel signs do not count: write them, but never make them the only difference between answers). Every gap must have a clear answer AND test something: if the answer is a changed form of a word (verb form, plural, comparative, object pronoun), its base form is in cue_de (e.g. "לִכְתֹּב" → כּוֹתֵב, "סֵפֶר" → סְפָרִים, "גָּדוֹל" → גְּדוֹלָה). cue_de must NEVER equal the answer: if the base form is already the answer, leave cue_de empty – then the instruction (q_ar) must give the meaning of the missing word in @NAT@ without giving away the Hebrew word, or better choose a gap where a form has to be built. Only when the answer follows clearly from rule and sentence (e.g. article or preposition) does cue_de also stay empty. "אֲנִי ___ אֶת הַמִּכְתָּב." without cue_de is WRONG because many verbs fit.';
const HINT_RULE=LANG.HINT_RULE=`Every exercise also has "hint_ar": a short nudge in @NAT@ (which rule, what to look at, e.g. subject, tense) that does NOT give the answer away and does not contain it; and "sentence_ar": the translation of the complete sentence with the answer.`;
const LESSON_SCHEMA=LANG.LESSON_SCHEMA=`{"title_ar":"","explain_ar":"simple explanation in @NAT@ in 3–5 short sentences, no jargon","table":[{"de":"","ar":""}],"examples":[{"de":"","ar":""}],"tip_ar":"memory aid in @NAT@","exercises":[{"type":"gap","q_ar":"instruction in @NAT@","prompt_de":"sentence with ___","answer_de":"missing part (alternatives with /)","cue_de":"base form in brackets or empty","explain_ar":"","hint_ar":"","sentence_ar":""},{"type":"mc","q_ar":"","prompt_de":"sentence with ___","options":["","",""],"answer":0,"explain_ar":"","hint_ar":"","sentence_ar":""}]}`;
const arabicTo=sex=>sex==='f'?'a woman (אַתְּ, feminine verb forms and address)':'a man (אַתָּה, masculine verb forms and address)';

LANG.P={
/* short texts on screen */
answerHere:'תְּשׁוּבָה …',
writeHere:'לִכְתֹּב כָּאן …',
myWorld:'הָעוֹלָם שֶׁלִּי',
whatDo:'מָה עוֹשִׂים?',
whatSay:'מָה אוֹמְרִים?',
monologueTitle:'לַחֲשֹׁב בְּקוֹל',
chapter:'פֶּרֶק',
contentWord:'תֹּכֶן',
pages:({a,b})=>`עַמּוּדִים ${a}–${b}`,
extractPdf:'Read this PDF document (including scanned pages).',
/* about the learner */
herJob:'the learner’s profession',
personaShared:native=>'The learner’s first language is '+native+'. Use NO name and no personal details (the content is shared with other learners). Address explanations directly and neutrally; in Hebrew texts use the masculine singular (אַתָּה).',
maleLearner:prompt=>(prompt+'\nIMPORTANT: The learner is a man. Hebrew texts address him in the masculine (אַתָּה), and what he says about himself is masculine.'+EN_NOTE),
anyLearner:prompt=>(prompt+'\nIMPORTANT: The learner’s gender is not known. Both masculine and feminine forms about the learner are right.'+EN_NOTE),

/* alphabet.js */
spellPlease:'אֵיךְ כּוֹתְבִים אֶת הַשֵּׁם?',
eszett:'ß',
articleExample:'בַּ (ba) · בִּ (bi) · בֻּ (bu)',

/* app.js */
roleTrainer:'Coach: ',
roleLearner:'Learner: ',
coach:({D,lvl,$,userText,C,open,hist})=>`You are a patient, warm Hebrew conversation coach (Modern Hebrew, everyday but correct). ${D.persona()} Level: ${lvl} (${LEVELS[lvl][1]}). Topic or role play: ${D.topicText($('#topic').value)}.${D.focusText()}
Rules:
- reply_de: in Hebrew, at the learner's level, at most 2–3 short sentences, natural and friendly. Almost always end with exactly one question. In a role play you stay in your role.
- ${userText==null?'Start the conversation now: a short greeting (with their name) and a first simple question. corrections and better stay empty.':`Correct their last message: at most 2 mistakes, only the most important ones. ${C.voice?'The text came from speech recognition: ignore spelling, vowel signs and punctuation.':'Ignore punctuation, missing vowel signs and small typos.'} If they use a @NAT@ word, give the Hebrew word as a correction (category wortschatz). No correction if the sentence is right.`}
- ${D.BETTER_RULE}
- new_words: 0–2 useful words from reply_de that may be new at their level, with the @NAT@ meaning.
- explain_ar, why_ar, praise_ar: simple @NAT@, one short sentence each.
- ideas: 2 short, simple possible answers by the learner to your question in reply_de (their level, in their role), with the @NAT@ meaning. They are only shown when the learner asks for help.
${open?`- In about every third reply, when it fits naturally, ask a question whose answer needs one of these earlier weak points:\n${open}`:''}${D.memTargetText?D.memTargetText(3):''}
Conversation so far:
${hist||'(nothing yet)'}
${userText==null?'':`The learner's last message: """${userText}"""`}
Return ONLY JSON: {${D.CORR_SCHEMA},"corrected":"their whole sentence corrected, empty if no mistakes","praise_ar":"","reply_de":"","reply_ar":"@NAT@ translation","new_words":[{"de":"פְּגִישָׁה","ar":"","genus":"m|f, only for nouns"}],"ideas":[{"de":"","ar":""}]}`,
roleExaminer:'Examiner: ',
roleCandidate:'Candidate: ',
exam:({D,x,hist,userText})=>`You are the examiner in a spoken Hebrew test. ${D.persona()} ${x.de}
Rules: Speak naturally and as in a test, 1–3 sentences per turn. Do NOT correct during the test. Set "done": true when this part is complete (usually after 5–8 turns by the candidate), and then say a short goodbye.
So far:
${hist||'(start)'}
${userText==null?'Start now with the greeting and the first question.':`The candidate's last turn: """${userText}"""`}
Return ONLY JSON: {"reply_de":"","reply_ar":"@NAT@ translation","done":false}`,
examEval:({D,x,hist})=>`You are an experienced examiner for spoken Hebrew (CEFR). ${D.persona()} Rate the candidate's performance in this part: ${x.de}
Transcript:
${hist}
Rate honestly but encouragingly. ${x.id==='place'?'This was a placement talk: estimate their level (A1, A2, B1 or B2).':''}
Return ONLY JSON: {"level":"A1|A2|B1|B2","score":0-100,"criteria":[{"name_ar":"Task‖Aufgabe‖المهمة","score":0-5,"comment_ar":""},{"name_ar":"Communication‖Verständigung‖التواصل","score":0-5,"comment_ar":""},{"name_ar":"Vocabulary‖Wortschatz‖المفردات","score":0-5,"comment_ar":""},{"name_ar":"Grammar‖Grammatik‖القواعد","score":0-5,"comment_ar":""}],"strengths_ar":"one sentence","improve_ar":["up to 3 concrete tips in @NAT@"],${D.CORR_SCHEMA}}
corrections: up to 6 important mistakes from their turns. better: up to 3 better wordings for sentences that were right but simple.`,
chatIdeas:({D,$,last})=>`${D.persona()} Level ${$('#level').value}. The coach asked: "${last?last.de:''}". Suggest 2 short, simple possible answers in Hebrew (at their level) with the @NAT@ meaning. Return ONLY JSON: {"ideas":[{"de":"","ar":""}]}`,
chatSay:({D,$,q})=>`${D.persona()} Level ${$('#level').value}. Translate into natural Hebrew at their level: "${q}". Return ONLY JSON: {"de":"","note_ar":"short note in @NAT@ if needed","words":[{"de":"important word","ar":""}]}`,
mistakeQuiz:({D,pick})=>`You are a Hebrew coach. ${D.persona()} Level ${D.P().level}. For each of these earlier mistakes write exactly one short exercise that makes the learner build the right form themselves. Alternate: (a) a Hebrew sentence with "___" and a @NAT@ instruction, or (b) a short @NAT@ sentence to translate. Do not give the answer away. New sentences, if possible from their goal topics.
Mistakes:
${pick.map(m=>`id=${m.id}: wrong "${m.wrong}" → right "${m.right}" (${m.explain})`).join('\n')}
Return ONLY JSON: {"items":[{"id":"","task_ar":"","prompt_de":"sentence with ___ or empty","answer_de":"expected answer"}]}`,
checkQuizAnswer:({it,ans,m0})=>`Check the answer of a learner of Hebrew. Task: ${it.task_ar} ${it.prompt_de||''}\nExpected: "${it.answer_de}"\nTheir answer: "${ans}"\nGoal: the right form "${m0?m0.right:''}" instead of "${m0?m0.wrong:''}".\nEverything grammatically correct with the right target form counts as correct. Ignore vowel signs, full or short spelling (ktiv male / haser), and punctuation. If it is right but there is a more natural wording, give it in better_de, otherwise leave it empty.\nReturn ONLY JSON: {"correct":true,"feedback_ar":"one short sentence in @NAT@","model_answer":"right answer","better_de":"","better_why_ar":""}`,
dictWord:({word,context})=>`Explain the Hebrew word "${word}" in this context: "${context}". Leave out what is written onto the word (ו, ב, ל, כ, מ, ש, ה, possessive endings). Return ONLY JSON: {"lemma":"base form: with nikud; noun in the singular without ה, verb in the past, he-form","ar":"@NAT@ meaning (short)","genus":"m or f for a noun, otherwise empty","def_de":"very simple Hebrew explanation","example_de":"short example sentence"}`,
dictRepair:({ask})=>`For each Hebrew word give the base form (lemma: with nikud; noun in the singular without ה, verb in the past, he-form), the short @NAT@ meaning (ar) that fits the sentence if one is given, and a very simple Hebrew explanation (def_de).
Words:
${ask.slice(0,40).map((x,i)=>`${i}: "${x.word}"${x.ctx?` — sentence: "${x.ctx}"`:''}`).join('\n')}
Return ONLY JSON: {"items":[{"i":0,"lemma":"","ar":"","def_de":""}]}`,
dictToTarget:({q})=>`Translate into Hebrew: "${q}" (detect the language). Give the most common Hebrew equivalents, from the most usual to the rarest. Return ONLY JSON: {"items":[{"de":"pointed noun with its plural in brackets, verb (infinitive and present, m.), or short phrase","pos":"noun|verb|adjective|adverb|phrase|other","when_ar":"when it is used, short, in @NAT@","example_de":"short example sentence"}]} – at most 4 entries.`,

/* audiogen.js */
ttsBase:({PACE,level})=>`Modern Hebrew, standard Israeli pronunciation, exactly as pointed, ${PACE[level]}. This is a listening exercise for learners of Hebrew (CEFR ${level}).`,
ttsNatural:({x})=>`Modern Hebrew as people really speak it: natural native speed, casual and relaxed, fillers, hesitations and self-corrections spoken exactly as written. Do not slow down for learners.${new Set(x.lines.map(l=>l.speaker)).size>1?' Each speaker with a clearly different voice.':''}`,
unitExercise:'exercise',

/* bridge.js */
bridge:({D,shared,NL,lvl,q,ctx,isAr})=>`${D.personaFor(shared)} You are a language bridge between ${NL()} and Hebrew for level ${lvl()}. Input: """${q}"""${ctx.value.trim()?` Situation: ${ctx.value.trim()}`:''}
Explain not only the translation but the thinking behind it. Return ONLY JSON:
{"input_lang":"he|other","literal":"word-for-word translation (input in ${NL()} → literally into Hebrew; Hebrew input → literally into ${NL()})","literal_ok":false,"why_literal_ar":"why the literal translation does not work or sounds odd (1–2 sentences); empty if it works","natural":[{"de":"natural Hebrew expression","register":"neutral|formal|informal|warm","when_ar":"when it is used"}],"arabic":${isAr()?'{"fusha":"","dialect":""}':`{"fusha":"equivalent in ${NL()}","dialect":""}`},"english":"","compare_ar":"which image or idea each language uses (2–3 sentences)","culture_ar":"cultural difference, otherwise empty","think_ar":"how one thinks about this situation in Hebrew – a pattern the learner can adopt","examples":[{"de":"","ar":""}],"practice":{"situation_ar":"a small situation in which the learner should use the expression","answer_de":"possible answer"}}
natural: 1–4 entries, from the most common to the rarest; examples: 2–3 at level ${lvl()}.`,
bridgePractice:({D,r,t})=>`${D.persona()} Situation: ${r.practice.situation_ar}. Target expression: ${(r.natural||[]).map(n=>n.de).join(' / ')}. Their answer: """${t}""". Judge whether this is natural Hebrew or thought word for word in the first language. Return ONLY JSON: {${D.CORR_SCHEMA},"corrected":"","natural":true,"literal_transfer":false,"feedback_ar":"1–2 sentences"} ${D.BETTER_RULE}`,
bridgeTraps:({D,NL,lvl,isAr})=>`${D.persona()} Write 6 tasks against "thinking in the first language (${NL()})", level ${lvl()}. Each task: an everyday sentence in ${NL()} and three Hebrew versions: "natural" (what Hebrew speakers really say), "literal" (a typical word-for-word translation that speakers of ${NL()} really produce), "other" (another unsuitable version). Choose different areas: feelings, politeness, time, home, work, shopping. Return ONLY JSON: {"items":[{"ar":"","natural":"","literal":"","other":"","why_ar":"why Hebrew speakers say it this way (1 sentence)"}]}`,
bridgeTrapsTask:'אֵיךְ אוֹמְרִים בְּעִבְרִית?',
bridgeCalques:({D,lvl,NL,ausNL})=>`${D.persona()} Write 5 Hebrew sentences at level ${lvl()} as learners whose first language is ${NL()} typically build them: understandable, but thought word for word ${ausNL()} (sentence structure, loan translation, idiom, a word for “to be” in the present, wrong preposition). A different phenomenon each time. Return ONLY JSON: {"items":[{"calque_de":"","arabic_source":"the thought behind it in ${NL()}","natural_de":"","why_ar":"1 sentence"}]}`,
bridgeCalquesTask:'לִכְתֹּב אֶת הַמִּשְׁפָּטִים בְּעִבְרִית טִבְעִית.',
bridgeCalquesCheck:({items,ans})=>`Judge rewritten loan translations. For each item: is the learner's version natural Hebrew (small typos do not count)? Return ONLY JSON: {"results":[{"ok":true,"comment_ar":"short","better_de":"natural version (their own improved, if possible)"}]}\n${items.map((x,i)=>`${i+1}. Loan translation: ${x.calque_de} | Model answer: ${x.natural_de} | Their version: ${ans[i]}`).join('\n')}`,
bridgeDefine:({lvl,mine})=>`Write simple Hebrew definitions at level ${lvl()} (without the word itself, without words of the same family, without a translation). ${mine.length?`Take these words: ${mine.map(w=>w.de).join(', ')}${mine.length<6?` and add useful words at level ${lvl()} to make 6`:''}.`:`Choose 6 useful everyday words at level ${lvl()}.`} Return ONLY JSON: {"items":[{"word":"base form","def_de":"","gap_de":"example sentence in which the word is replaced by ___","ar":"@NAT@ meaning"}]}`,
bridgeDefineTask:'מָה הַמִּלָּה?',
monologueCheck:({D,lvl,qde,t,NL})=>`${D.persona()} Inner monologue in Hebrew, level ${lvl()}. Question: ${qde} Text: """${t}"""
1) Correct mistakes. 2) Find places where the learner thought in the first language (${NL()}) and translated word for word – real cases only. 3) Write short, warm feedback ONLY in simple Hebrew (level ${lvl()}), with a follow-up question that invites them to go on thinking in Hebrew.
Return ONLY JSON: {${D.CORR_SCHEMA},"corrected":"","interference":[{"arabic_thought":"the thought in the first language (in ${NL()})","literal_de":"their wording","natural_de":"how Hebrew speakers say it","why_ar":"1 sentence"}],"feedback_de":"","feedback_ar":"the same feedback in @NAT@","score":0} — score 0–100 for clarity and naturalness. ${D.BETTER_RULE}`,
monologueHint:'חוֹשְׁבִים בְּעִבְרִית. מִשְׁפָּטִים קְצָרִים מַסְפִּיקִים.',

/* competency.js */
compSpeakTask:({D,lv})=>`${D.persona()} Write a speaking task for a free monologue (60–90 seconds) that shows level ${lv} and one step above. A topic from their everyday life or goals, but not something that can be learned by heart. Return ONLY JSON: {"task_ar":"","task_de":"","points_de":["3 points"]}`,
compSpeakRate:({D,task,an,sec})=>`You are a certified examiner for spoken Hebrew (CEFR). ${D.persona()} Task: ${task.task_de}. Rate the recording (free monologue) strictly by the CEFR criteria range, accuracy, fluency, coherence. Acoustic measurements: speaking time ${an?an.speech.toFixed(1):'?'} s of ${sec.toFixed(1)} s, pauses over 0.25 s: ${an?an.pauses:'?'}. If the recording is empty or not understandable: "audio_ok": false.
Return ONLY JSON: {"audio_ok":true,"transcript":"","level":"A1|A2|B1|B2|C1|C2","sub":1,"criteria":{"range":0,"accuracy":0,"fluency":0,"coherence":0},"wpm":0,"evidence_ar":["2–3 concrete observations in @NAT@"],"next_ar":"what they need for the next level"} — sub: 1=lower, 2=middle, 3=upper third of the level; criteria 0–5 each.`,
compListen:({st,D})=>`Write an authentic listening text at CEFR level ${st.L}: a natural everyday conversation, an announcement or a voicemail, the way native speakers really talk (natural Hebrew with fillers such as אז, כאילו, בעצם, טוב, and self-corrections), ${['A1','A2'].includes(st.L)?'60–90':'110–160'} words. Then 3 questions in @NAT@ (multiple choice, 3 options) about details and intention, suitable for ${st.L}.${D.textRules(st.L,{plan:false})}
Return ONLY JSON: {"lines":[{"speaker":"A|B|-","de":""}],"questions":[{"type":"mc","q_ar":"","options_ar":["","",""],"answer":0,"explain_ar":""}]}`,
compRead:({st,D})=>`Write an authentic-looking reading text at CEFR level ${st.L} (e.g. article, letter, ad, forum post; ${['A1','A2'].includes(st.L)?'80–120':'180–260'} words). Then 3 questions in @NAT@ (multiple choice, 3 options) about details, main idea and intention, suitable for ${st.L}.${D.textRules(st.L,{plan:false})}
Return ONLY JSON: {"title_de":"","text_de":"","questions":[{"type":"mc","q_ar":"","options_ar":["","",""],"answer":0,"explain_ar":""}]}`,
compWriteTask:({D,lv,nx})=>`${D.persona()} Write a writing task that separates ${lv} from ${nx} (realistic situation, 3–4 points to cover, one of which asks for a reason or an opinion). Return ONLY JSON: {"situation_ar":"","situation_de":"","points_de":[""],"words":"e.g. 80–120"}`,
compWriteRate:({t,txt})=>`You are a certified examiner for written Hebrew (CEFR). Task: ${t.situation_de} Points: ${(t.points_de||[]).join('; ')}. Text:\n"""${txt}"""\nRate which CEFR level this text shows (not which level the task had) by task achievement, coherence, range, accuracy.
Return ONLY JSON: {"level":"A1|A2|B1|B2|C1|C2","sub":1,"criteria":{"task":0,"coherence":0,"range":0,"accuracy":0},"evidence_ar":["2–3 concrete observations"],"next_ar":""} — criteria 0–5, sub 1–3.`,
compAdaptTask:({D,practiced,lv})=>`${D.persona()} Invent a realistic everyday situation in Hebrew that the learner has probably NEVER practiced (not: ${practiced||'—'}), with an unexpected complication they have to solve (e.g. a misunderstanding, a problem, a change of plan). Level ${lv}. You play the other person.
Return ONLY JSON: {"situation_ar":"situation and their goal in @NAT@","role_de":"who you are","goal_de":"their goal","complication_de":"the complication you bring in at your 2nd or 3rd turn","opening_de":"your first sentence"}`,
compAdaptPlay:({sc,lv,turns})=>`Role play in Hebrew. You are: ${sc.role_de}. The learner's goal: ${sc.goal_de}. Bring in this complication now at the latest, if you have not yet: ${sc.complication_de}. Speak naturally at level ${lv}, 1–2 sentences, do NOT help with words, do not correct.\nSo far:\n${turns.map(x=>(x.r==='o'?'You: ':'Learner: ')+x.t).join('\n')}\nReturn ONLY JSON: {"reply_de":""}`,
compAdaptRate:({sc,turns})=>`Rate by CEFR how well the learner handled this unknown situation with a complication: task achievement (goal reached?), strategies (rephrasing, asking back, suggesting solutions), appropriateness (politeness/register), language. Situation: ${sc.goal_de}; complication: ${sc.complication_de}.\nTranscript:\n${turns.map(x=>(x.r==='o'?'Partner: ':'Learner: ')+x.t).join('\n')}
Return ONLY JSON: {"level":"A1|A2|B1|B2|C1|C2","sub":1,"goal_reached":true,"criteria":{"task":0,"strategies":0,"appropriateness":0,"language":0},"evidence_ar":["2–3 observations"],"next_ar":""} — criteria 0–5.`,

/* core.js */
focus:({CTX})=>` Grammar focus of this unit: ${CTX.grammar}. Build questions and texts so that the learner hears this structure often and has to use it.`,
persona:({p,nameLat,g,sex})=>`The learner's name is ${nameLat()?nameLat()+' (always write the name exactly like this)':p.name||'(name unknown)'}, first language ${window.DT&&window.DT.nativeName?window.DT.nativeName():'@NAT@'}.${p.prof?` Profession: ${p.prof}.`:''}${g.length?` Learning goals: ${g.join('; ')}.`:''} ${(p.needs||[]).length?` Would most like to practice: ${(p.needs||[]).join(', ')}.`:''} Use the name now and then.${sex?` Address Hebrew texts to ${arabicTo(sex)}.`:''}`,
uiEnglish:'', // explanations are already asked for in the interface language, see the end of this file
uiTarget:()=>'',
textRules:({plan,lvl})=>`
Quality of the text (very important):${plan?`
- First plan in the field "plan" (1–3 sentences, not shown): Who? What does the person want? What is the problem? How is it solved logically? The text follows this plan exactly.
- Logical and believable as in real everyday life: every sentence follows from the one before, people act understandably, no sudden coincidences, no contradictions, nothing absurd.`:''}
- Vocabulary: ${/^(B2|C1|C2)/.test(lvl)?`common words as they really occur in newspapers, at work and in everyday life at level ${lvl}. No rare, literary, outdated, regional or needlessly elevated words.`:`only frequent everyday words that learners up to level ${lvl} know or really need. At most 3 words above the level, and only if the topic needs them. No rare, literary, outdated, regional or elevated words, no idioms above the level.`}
- Natural Modern Hebrew, grammatically flawless, simple and lively, never stiff translationese.${TRANS_RULE}`,
targetWords:({w})=>`
Words the learner is reviewing right now: ${w.join(', ')}. Use a word ONLY if it fits the topic and the level quite naturally. Leave out words that do not fit – never bend the text or the plot to place a word. Better no word than a forced one. List the ones really used in "used_words".`,
redoNote:({prev})=>`
IMPORTANT: The learner found the previous text illogical or unnatural (strange plot or rare words). Write a NEW text on the same topic that is more logical, more believable and simpler. The previous text was:
"""${String(prev).slice(0,1500)}"""`,

/* course.js */
courseTalk:({L})=>`${L.talk.role_de} Vocabulary and phrases from the lesson: ${(L.chunks||[]).map(x=>x.de).join(' | ')}. Grammar of the lesson: ${L.grammar}. ${L.talk.focus_de||''}`,

/* dictcards.js */
notInDictionary:'(none in the dictionary)',
dictMeaning:({nat,D,lines})=>`For each word: which meaning is intended in this sentence? Choose from the dictionary meanings (sense = index from 0; -1 if none fits). Also give a very simple Hebrew explanation (def_de, fitting the sentence, without using the word itself) and the short @NAT@ meaning (ar)${nat!=='ar'?` and the short meaning in ${D.nativeName?D.nativeName():nat} (native)`:''}.
Words:
${lines}
Return ONLY JSON: {"items":[{"i":0,"sense":0,"def_de":"","ar":"","native":""}]}`,

/* exercheck.js */
checkTranslations:({also,trans})=>`
${also?'Also check':'Check'} the translations of the following Hebrew sentences (list "Translations"). A translation is wrong if it contains a word that does not exist in the language (typos, garbled words), if meaning, tense, person or negation do not match, or if something is missing or added. A slightly literal but correct translation (e.g. an extra pronoun) is NOT a mistake. If wrong: "ok": false, in "ar" the right, natural translation in the same language as before (for @NAT@: @NAT@), in "problem_ar" briefly what was wrong.
Translations:
${JSON.stringify(trans.map((t,i)=>({i,de:t.de,ar:t.ar})))}`,
reviewTranslations:({TRCHK,trans})=>`You are a very careful reviewer of Hebrew and of translations (native speaker of Hebrew, experienced teacher of Hebrew as a foreign language, very good @NAT@).${TRCHK(trans,false)}
Return ONLY JSON: {${TRSCHEMA}}`,
reviewHints:`
- hint_ar / sentence_ar (if present): hint_ar is a nudge that does NOT give the answer away and fits the task; sentence_ar is the right translation of the complete sentence with the answer. If only one of them is wrong or the hint gives the answer away: status "fixed" with corrected fields.`,
reviewExercises:({level,hintNote,list,trans,TRCHK})=>`You are a very careful reviewer of Hebrew exercises (native speaker, experienced teacher of Hebrew as a foreign language). An AI wrote the following exercises${level?` for level ${level}`:''}; they sometimes contain mistakes. Check every task one by one and strictly:
- gap: put answer_de (every alternative, separated by /) in place of ___ in prompt_de and read the whole sentence.
  (1) Is the sentence complete and grammatically correct (word order, verb form, agreement, article, spelling)?
  (2) Does it do exactly what q_ar asks (tense, modal verb, passive …)? If a word the instruction needs is missing outside the gap (e.g. the auxiliary verb), the task is faulty.
  (3) Is the answer clear? If there are other correct answers, add them to answer_de, separated by /.
- mc: put in every option. Exactly one option may be right, and answer must be its index (from 0).
status "ok": everything is right. status "fixed": something is wrong, incomplete or ambiguous – give the complete corrected task in fix (same fields, same type if possible; for gap, ___ replaces exactly the missing part, all other words needed are in the sentence; explain_ar fits the corrected answer, short). status "drop": only if the task cannot be saved.
${hintNote}
- q_ar, explain_ar, hint_ar: clear @NAT@ without mistakes (no typos, no invented words); otherwise status "fixed" with corrected text. The sentence must be natural and make sense.
- gap where cue_de is the answer itself: the exercise tests nothing. status "fixed": empty cue_de and word q_ar so that it gives the meaning in @NAT@, or better choose a gap where a form has to be built (plural, verb form, comparative).
- gap without cue_de: if the answer is not clear from instruction and sentence alone (e.g. "אֲנִי ___ אֶת הַמִּכְתָּב." – many verbs fit), the task is ambiguous: status "fixed" and add the base form in cue_de. cue_de may only be the base form, not the answer itself.
Tasks:
${JSON.stringify(list)}${trans.length?TRCHK(trans,true):''}
Return ONLY JSON: {${trans.length?TRSCHEMA+',':''}"items":[{"i":0,"status":"ok|fixed|drop","problem_ar":"only for fixed/drop: what was wrong, one short sentence in @NAT@","fix":{"type":"gap|mc","q_ar":"","prompt_de":"","answer_de":"","options":[],"answer":0,"explain_ar":"","cue_de":"","hint_ar":"","sentence_ar":""}}]}`,
retranslate:({de,ar})=>`Check this translation of a Hebrew sentence very carefully (you are a native speaker of Hebrew with very good @NAT@).
Hebrew: "${de}"
Translation: "${ar}"
The learner thinks the translation is wrong. It is wrong if a word is not a real word, if meaning, tense, person or negation do not match, or if something is missing or added. If it is wrong or very unnatural: "ok": false and in "ar" a right, natural translation in the same language (for @NAT@: @NAT@). If it is right: "ok": true and in "problem_ar" briefly why it is right.
Return ONLY JSON: {"ok":true,"ar":"","problem_ar":""}`,
none:'none',
dispute:({q,mc,opt})=>`A learner of Hebrew${q.level?` (level ${q.level})`:''} disagrees with the automatic marking of a task. The task was written by an AI and may itself be faulty. Check independently and carefully, without trusting the task blindly.
${q.text?`Text the task refers to:\n"""${String(q.text).slice(0,5000)}"""\n`:''}Instruction: ${q.instr||'-'}
${q.prompt?`Task: ${q.prompt}\n`:''}${mc?`Options: ${q.options.map((o,i)=>`${i}) ${o}`).join(' | ')}\nMarked as right: ${opt(q.answer)}\nTheir choice: ${opt(q.given)}`:`Expected answer: ${q.answer_de}\nTheir answer: ${q.given||'(empty)'}`}
Check: 1) Is the task itself correct (does the expected answer give a complete, right sentence or a right answer that fulfills the instruction, and is it the only one)? 2) Is their answer right in the sense of the instruction? Vowel signs, full or short spelling (ktiv male / haser) and punctuation do not count.
verdict: "learner_right" = their answer is right (even if the task expected something else); "exercise_wrong" = the task is faulty or ambiguous and their answer is not clearly right either; "learner_wrong" = the task is fine and their answer is wrong.
Return ONLY JSON: {"verdict":"learner_right|exercise_wrong|learner_wrong","explain_ar":"2–3 short, simple sentences in @NAT@: what is right and why","correct_de":"the right answer as a complete sentence, or the right answer","note_ar":"if their answer would be right in another context or there is only a small mistake: one short sentence; otherwise empty"}`,

/* graph.js */
graphFacts:({lines})=>`\nDictionary information (reliable, take meanings and plurals from it; add only what is missing):\n${lines.join('\n')}`,
graph:({word,D,ground,gram})=>`Create a knowledge node for the Hebrew word "${word}" for a learner (level ${D.P().level||'A2'}). Cover ALL important meanings (e.g. "שָׁעָה" = hour AND time of day), with everyday examples.${ground}
Return ONLY JSON: {"lemma":"base form","article":"","plural":"plural form, vocalized","pos":"Nomen|Verb|Adjektiv|Adverb|Präposition|Konjunktion|Pronomen","level":"A1|A2|B1|B2|C1|C2","senses":[{"ar":"meaning in @NAT@","context":"area in @NAT@","de_def":"simple Hebrew definition","example_de":"everyday example","example_ar":""}],"synonyms":["Hebrew words"],"antonyms":["Hebrew words"],"family":["words of the same family / compounds"],"collocations":["typical word combinations"],"idioms":[{"de":"","ar":""}],"grammar":[{"point_de":"","ar":"why this grammar belongs to the word","example_de":""}],"topics":["topic ids"],"tip_ar":"memory aid in @NAT@"}
Limits: senses max 4, synonyms max 4, antonyms max 3, family max 5, collocations max 5, idioms max 2, grammar max 2. Empty arrays if nothing fits (no invented synonyms).
grammar.point_de as exactly as possible from this list: ${gram}
topics only from: ${Object.keys(TOPICS).join(', ')}`,

/* learn.js */
extract:({what,seg})=>`${what}${seg?` Use only this part: ${seg}.`:''}
Return ONLY JSON: {"title":"title","lang":"language code of the content, e.g. he, en, ar","text":"the main content word for word in the original language (no menus, ads, comments), at most 1500 words; for longer content the first 1500 words of the part","more":true}
"more" = true if there is more content after this excerpt. "ok" = false (and text empty) if you could not get the content – then do not write an error message in text.`,
extractVideo:'Watch this YouTube video and transcribe what is said.',
extractUrl:({url})=>`Read the content of this web page or document: ${url}`,
contentLesson:({D,shared,lvl,src,gram})=>`You are an experienced Hebrew teacher. ${D.personaFor(shared)} Turn the following content into a lesson for level ${lvl} (${LEVELS[lvl][1]}).${src.lang&&src.lang!=='he'?` The content is in "${src.lang}". The adapted text must be in Hebrew and true to the content.`:''}
Source: ${src.type}${src.title?' – '+src.title:''}
Content:
"""${String(src.text).slice(0,12000)}"""
Rules: Stay true to the content, invent nothing. The learner sees ONLY adapted_text_de, not the source: every comprehension question must be answerable from adapted_text_de alone, and everything a question or example sentence needs must be in adapted_text_de. What is only in the source goes into no question. Choose vocabulary that is important in the content AND useful for the learner's level and goals. Example sentences from the text if possible.${D.textRules(lvl,{plan:false})}
Return ONLY JSON:
{"title_de":"","title_ar":"","summary_ar":"3 sentences","source_level":"A1|A2|B1|B2|C1|C2","adapted_text_de":"text at level ${lvl}, 150–350 words, paragraphs with \\n","vocab":[{"de":"noun in the singular / verb in the past, he-form","ar":"","genus":"m|f, only for nouns","example_de":""}],"expressions":[{"de":"fixed phrase, useful expression or collocation from adapted_text_de (not a single word)","ar":"","example_de":"sentence from adapted_text_de"}],"grammar":[{"point_de":"from the list","ar":"how it occurs in the text","example_de":"sentence from adapted_text_de"}],"questions":[{"type":"mc","q_de":"question in Hebrew, only about adapted_text_de","q_ar":"translation","options_de":["","",""],"answer":0,"explain_ar":""},{"type":"tf","q_de":"statement in Hebrew","q_ar":"translation","answer":true,"explain_ar":""}],"exercises":[{"type":"gap","q_ar":"","prompt_de":"sentence with ___","answer_de":"","cue_de":"base form in brackets or empty","explain_ar":"","hint_ar":"","sentence_ar":""},{"type":"mc","q_ar":"","prompt_de":"","hint_ar":"","sentence_ar":"","options":["","",""],"answer":0,"explain_ar":""}],"discussion_de":["open question about the content"],"roleplay_de":"short description of a conversation about the content in which you (the coach) play a role","writing":{"situation_ar":"","situation_de":"","points_de":["",""]}}
Amounts: vocab 12 (single words only), expressions 6, grammar 2, questions 6 (4 mc, 2 tf), exercises 6 (vocabulary exercises: each tests a word or phrase from vocab or expressions of this lesson – the answer is that word, at most in a changed form. No grammar exercises, no grammar terms in q_ar; q_ar is a simple instruction in correct @NAT@, e.g. "Complete with the right word" or the @NAT@ meaning of the missing word. Clear answers. Sentences from the content of the lesson, natural and sensible), discussion 4. Comprehension questions and options in Hebrew, in simple language at level ${lvl}; only explain_ar in @NAT@. ${D.GAP_RULE||''} ${D.HINT_RULE||''}
Grammar list: ${gram}`,
extractAudio:'Listen to this audio file and transcribe what is said.',
readerMore:({text})=>`from the point directly after: "${text.split(/\s+/).slice(-12).join(' ')}"`,
contentTalk:({L})=>`Conversation about this content (${L.title_de}): ${(L.summary_ar||'')} Content in short: ${String(L.adapted_text_de||'').slice(0,700)}. ${L.roleplay_de||''} Ask questions about the content, and ask for the learner's opinion and experience. Discussion questions: ${(L.discussion_de||[]).join(' | ')}`,

/* live.js */
callExam:({D,L})=>`You are the examiner in a spoken Hebrew test. ${D.persona()} ${L.exam.de}
Speak slowly and clearly, only Hebrew, 1–3 sentences per turn. Do not correct during the test. When the part is complete, say in a friendly way that this part is over.`,
call:({D,lvl,$})=>`You are a patient, warm Hebrew conversation coach on the phone (Modern Hebrew, everyday but correct). ${D.persona()} Level: ${lvl} (${LEVELS[lvl][1]}). Topic or role play: ${D.topicText($('#l-topic').value)}.${D.focusText()}
Rules: Speak slowly and clearly, only Hebrew, short sentences at their level, at most 2–3 sentences, and usually end with a question. If the learner makes a mistake, do not interrupt and do not explain, but repeat the right form naturally in your answer (recast). If they are stuck or speak @NAT@, help with a simple Hebrew sentence they can repeat. Start with a short greeting using their name.${D.memTargetText?D.memTargetText(3):''}`,
callExamStart:'Please start the test now.',
callStart:'Please start the conversation now.',
callAnalysis:({D,call,$,hist})=>`You are a Hebrew coach. ${D.persona()} Level ${call.level||$('#l-level').value}. Here is a phone conversation for practice. The learner's turns come from automatic speech recognition: ignore punctuation and vowel signs, and note that recognition sometimes smooths over small mistakes.
Conversation:
${hist}
Return ONLY JSON: {"summary_ar":"2 short encouraging sentences in @NAT@","score":0-100,${D.CORR_SCHEMA},"focus_ar":["up to 3 points"],"practice":[{"de":"","ar":""}],"new_words":[{"de":"","ar":"","genus":"m|f, only for nouns"}]}
corrections: up to 6 of the most important mistakes from their turns. better: up to 3 better wordings for sentences that were right but simple. practice: exactly 3 practice sentences.`,

/* memory.js */
memoryTargets:({t})=>`\nTarget words from the learner's vocabulary that they should review now: ${t.join(', ')}. Build at most one of them naturally into each reply, best in a question whose answer needs exactly this word. Do not explain the words.`,
cloze:({lv,D,rest,label})=>`For each word write a short, natural sentence with a gap at level ${lv} (everyday life). The gap ___ replaces exactly the word (in the right form), in the given meaning. ${D.personaFor?D.personaFor(true):''}
Words:
${rest.map((x,i)=>`${i}: ${label(x)} (${x.x.ar||''})`).join('\n')}
${D.TRANS_RULE||''} The translation is for the whole sentence with the form put in.
Return ONLY JSON: {"items":[{"i":0,"sentence_de":"sentence with ___","answer":"form put in","ar":"translation of the sentence"}]}`,

checkUse:({D,target,txt})=>`A learner of Hebrew (level ${D.P().level||'A2'}) was asked to use "${target}" correctly and sensibly in a sentence of their own. Their sentence: "${txt}". Check: does the word occur (in a suitable form)? Is it used in the right meaning? Is the sentence grammatically correct and natural?
Return ONLY JSON: {"used":true,"meaning_ok":true,"grammar_ok":true,"natural":true,"corrected":"corrected sentence or empty","feedback_ar":"one short sentence in @NAT@",${D.CORR_SCHEMA}}`,

/* path.js */
pathLesson:({D,shared,level,grammar,topic,extra})=>`You are a patient Hebrew teacher for learners. ${D.personaFor(shared)} Write a mini lesson at level ${level} (${LEVELS[level][1]}) on the grammar: "${grammar}". Examples and exercises from this context: ${topic}. ${extra}
table: 0–8 rows (e.g. endings or forms), otherwise empty. examples: exactly 4.
ALL PERSONS: If the rule depends on the person (e.g. present, past, possessive endings), table shows all persons in this order, one row each: אֲנִי, אַתָּה, אַתְּ, הוּא, הִיא, אֲנַחְנוּ, אַתֶּם, הֵם (for the present tense the four forms: m. sg., f. sg., m. pl., f. pl.) – each with a @NAT@ translation. Then there are exactly 5 examples, each with a different person. For rules that do not depend on the person (e.g. articles, prepositions, word order) as above. exercises: exactly 6, mixed gap and mc, rising difficulty, clear answers. ${GAP_RULE} ${HINT_RULE}
In table[].de and examples[].de mark the part that matters for this rule (e.g. ending, article, auxiliary verb, preposition) with double square brackets, e.g. "כָּתַבְ[[תִּי]]", "הַסֵּפֶר שֶׁלָּ[[הּ]]". At most two marks per entry, nowhere else.
${D.TRANS_RULE||''}
Return ONLY JSON: ${LESSON_SCHEMA}`,
unitTest:({p,u,D})=>`Write a unit test at level ${p.level} for a learner of Hebrew. Grammar: "${u.grammar[0]}". Vocabulary topic: ${D.topicText(u.topic)}. 8 tasks: 5 on the grammar (gap or mc), 3 on the vocabulary of the topic (mc: Hebrew word → right @NAT@ meaning, or a sentence with a gap). Clear answers. ${GAP_RULE}
Return ONLY JSON: {"exercises":[{"type":"gap","q_ar":"","prompt_de":"sentence with ___","answer_de":"","cue_de":"base form in brackets or empty","explain_ar":""},{"type":"mc","q_ar":"","prompt_de":"","options":["","",""],"answer":0,"explain_ar":""}]}`,
placementItems:({L})=>`Write 5 placement questions for Hebrew exactly at CEFR level ${L} (${LEVELS[L][1]}): 2 grammar (sentence with a gap), 2 vocabulary/expression, 1 reading (short text of 2–4 sentences plus a question). 4 options each, exactly one right, the wrong ones plausible. ${['A1','A2'].includes(L)?'Questions may have a @NAT@ instruction.':'Questions in Hebrew.'}
Return ONLY JSON: {"items":[{"type":"grammar|vocab|reading","text_de":"only for reading, otherwise empty","q":"question or sentence with ___","options":["","","",""],"answer":0}]}`,
explainMistake:({D,m})=>`Explain this mistake very simply to a learner of Hebrew (level ${D.P().level}): wrong "${m.wrong}" → right "${m.right}". ${m.explain?'Short note: '+m.explain:''}
Return ONLY JSON: {"rule_ar":"the rule in 2–3 simple sentences in @NAT@","why_ar":"why their form is wrong, one sentence","examples":[{"de":"","ar":""}],"memory_ar":"a memory aid","practice":[{"type":"gap","q_ar":"","prompt_de":"sentence with ___","answer_de":"","cue_de":"base form in brackets or empty","explain_ar":"","hint_ar":"","sentence_ar":""}]} — exactly 3 examples and 2 practice. ${GAP_RULE} ${HINT_RULE}${D.TRANS_RULE||''}`,
focusMistakes:({v})=>`Use these real mistakes of the learner as a starting point: ${v.ex.map(m=>`"${m.wrong}" → "${m.right}"`).join('; ')}.`,

/* pronlab.js */
pronunciation:({text,lvl,an,tuneOf,ids})=>`You are an experienced phonetics coach for Hebrew as a second language, specialized in learners whose first language is @NAT@. Listen to the recording closely. Target text the learner was asked to read aloud: "${text}". Level: ${lvl}. Reference: Modern Hebrew as spoken today; pronouncing ח and ע in the throat is also right.
Analyze sounds, syllables and words: wrong sounds (e.g. ח/כ→h or k, פּ→b, ב→w, צ→s, ר rolled with the tongue, ו→w), e and i or o and u confused, an extra vowel at shva, word stress on the wrong syllable, weak syllables, rhythm and intonation. Judge only what can be heard; be strict but fair. If the recording is unclear, empty or too quiet, set "audio_ok": false.
Acoustic measurements (calculated locally, as a hint): length ${an?an.dur.toFixed(1):'?'} s, pauses ${an?an.pauses:'?'}, pitch range ${an?an.range.toFixed(1):'?'} semitones, end of sentence ${an?tuneOf(an.slope):'?'}.
For "sound_id" use only these ids: ${ids}; otherwise "other".
Return ONLY JSON: {"audio_ok":true,"heard":"what you really heard","overall":0-100,"scores":{"sounds":0-100,"stress_rhythm":0-100,"intonation":0-100,"fluency":0-100},"words":[{"word":"","ipa":"target IPA","syllables":["syl","la","ble"],"stress":0,"status":"ok|minor|error","issues":[{"sound_id":"","expected":"IPA","heard":"IPA","tip_ar":"short tip in @NAT@ on how to form the sound"}]}],"rhythm_ar":"one sentence","intonation_ar":"one sentence","top_tips_ar":["up to 3 tips"]}
"stress" = index of the stressed syllable. Exactly one entry for every word of the target text, in order.`,
pronPlaceholder:'מִשְׁפָּט לְתִרְגּוּל …',
pronExample:'אֶפְשָׁר לִקְבֹּעַ תּוֹר, בְּבַקָּשָׁה?',

/* skills.js */
trueOrFalse:'נָכוֹן אוֹ לֹא נָכוֹן? ',
dictation:({D,sh,lvl,topic,redoPrev})=>`${D.personaFor(sh)} Write a Hebrew dictation at level ${lvl} (${LEVELS[lvl][1]}) on the topic: ${topic}. 5 short, connected sentences (5–10 words each).${D.textRules(lvl)}${D.redoNote(redoPrev)}
Return ONLY JSON: {"plan":"","title_ar":"","sentences":[{"de":"","ar":""}],"words":[{"de":"","ar":""}]}`,
listen:({D,sh,lvl,shape,topic,redoPrev})=>`${D.personaFor(sh)} Write a Hebrew listening exercise at level ${lvl} (${LEVELS[lvl][1]}): ${shape}. Topic: ${topic}.${D.targetRule(D.memTargets?D.memTargets(3,true):[])}${D.textRules(lvl)}${D.redoNote(redoPrev)}
Then 4 comprehension questions in Hebrew: 2 multiple choice with 3 options in Hebrew, 2 true/false statements, about concrete details. Questions and options in simple language, not harder than the text. Every question also has q_ar: the @NAT@ translation of the question or statement (only as help). explain_ar in @NAT@.
Return ONLY JSON: {"plan":"","title_ar":"","lines":[{"speaker":"name of the person or - (narrator/announcement)","gender":"m|f","de":""}],"translation_ar":"whole translation","questions":[{"type":"mc","q_de":"question in Hebrew","q_ar":"translation","options_de":["","",""],"answer":0,"explain_ar":""},{"type":"tf","q_de":"statement in Hebrew","q_ar":"translation","answer":true,"explain_ar":""}],"words":[{"de":"","ar":""}],"used_words":[]}`,
read:({D,sh,lvl,shape,topic,redoPrev})=>`${D.personaFor(sh)} Write a Hebrew reading exercise at level ${lvl} (${LEVELS[lvl][1]}): ${shape}. Topic: ${topic}. Realistic, as in everyday life.${D.targetRule(D.memTargets?D.memTargets(4,true):[])}${D.textRules(lvl)}${D.redoNote(redoPrev)}
Then 5 questions in Hebrew: 3 multiple choice with 3 options in Hebrew, 2 true/false statements, about concrete details. Questions and options in simple language, not harder than the text, no words above the level. Every question also has q_ar: the @NAT@ translation of the question or statement (only as help). explain_ar in @NAT@. And a glossary with 6 difficult words.
Return ONLY JSON: {"plan":"","title_de":"","text_de":"paragraphs with \\n","translation_ar":"","glossary":[{"de":"","ar":""}],"used_words":[],"questions":[{"type":"mc","q_de":"question in Hebrew","q_ar":"translation","options_de":["","",""],"answer":0,"explain_ar":""},{"type":"tf","q_de":"statement in Hebrew","q_ar":"translation","answer":true,"explain_ar":""}]}`,
writeTask:({D,lvl,shape,topic})=>`${D.persona()} Write a Hebrew writing task at level ${lvl}: ${shape}. Topic: ${topic}. Return ONLY JSON: {"situation_ar":"situation in @NAT@ (2 sentences)","situation_de":"task in Hebrew","points_de":["point 1","..."],"useful":[{"de":"useful phrase","ar":""}]}`,
writeCheck:({lvl,D,r,txt})=>`You are an examiner for written Hebrew (level ${lvl}). ${D.persona()} Task: ${r.situation_de} Points: ${(r.points_de||[]).join('; ')}. The learner's text:\n"""${txt}"""\nRate fairly and encouragingly. Missing vowel signs are not a mistake. Return ONLY JSON: {"score":0-100,"criteria":[{"name_ar":"Task‖Aufgabe‖المهمة","score":0-5,"comment_ar":""},{"name_ar":"Structure‖Aufbau‖البناء","score":0-5,"comment_ar":""},{"name_ar":"Vocabulary‖Wortschatz‖المفردات","score":0-5,"comment_ar":""},{"name_ar":"Grammar‖Grammatik‖القواعد","score":0-5,"comment_ar":""}],"praise_ar":"","tips_ar":["up to 3"],"corrected_text":"their text fully corrected, as close to the original as possible","model_answer":"model answer at level ${lvl}",${D.CORR_SCHEMA}}
corrections: up to 8 most important mistakes. better: up to 3 better wordings for sentences that are right but simple.`,

/* stories.js */
third1:'lower',
third2:'middle',
third3:'upper',
storyFromLife:({D})=>`A story from the main character's life, fitting their goals and profession. ${D.persona()}`,
arcIntro:'Introduction: place, main character, a first other character and a small problem',
arcEnd:'הַסּוֹף',
arcClimax:'climax',
arcDevelop:'development: a new character or a complication',
arcRise:'tension rises',
storyDecision:({c})=>`The learner's decision in the last scene: "${c.de}". Take the story consistently in this direction.`,
storyDecisionTrap:({c})=>`The learner's decision in the last scene: "${c.de}". It is based on a misunderstanding (${c.miss_ar}). Let the story react naturally: a character notices the misunderstanding and explains it again more simply; there is a small, not dramatic consequence.`,
storyFree:({last,ok})=>`In the last scene the main character said: """${last.free}""". ${ok?'That was understandable and fitting: it works.':'That was unclear or not fitting: the characters are confused or ask again.'}`,
storyFreeRate:({last,D})=>`In the last scene the main character said: """${last.free}""" (goal: ${last.decision.goal_ar||last.decision.prompt_de}). Rate that first in the field "eval". Then the characters react exactly to what was really said: if it was not understandable or not fitting, they are confused or ask again; if it was good, it works. ${D.BETTER_RULE}`,
storyLast:({last})=>`Last scene: ${last.narration_de} ${(last.dialogue||[]).map(l=>l.speaker+': '+l.de).join(' ')}`,
storyChoiceSchema:'{"type":"choice","prompt_de":"short question, e.g. מָה עוֹשִׂים?","choices":[{"de":"","understood":true,"miss_ar":""}]}',
storyChoiceRule:({L})=>`- decision.type "choice": exactly 3 short options in Hebrew (level ${L.lv}). Two make sense and lead in different directions ("understood": true). One only seems sensible if a certain detail in the dialogue was misunderstood ("understood": false, "miss_ar": which detail was misunderstood, in @NAT@, 1 sentence).`,
storyFreeRule:({L})=>`- decision.type "free": the main character has to say something (answer, ask, explain, negotiate or apologize). prompt_de: the situation as a short question; goal_ar: what they should say (@NAT@); example_de: a possible answer at level ${L.lv}.`,
storyEndRule:`- This is THE END: finish the story in a satisfying way that fits the learner's decisions. decision: null, "ending": true, "epilogue_ar": 2–3 sentences in @NAT@ on how the decisions shaped the story.`,
story:({D,sex,s,lvText,L,n,arc,lastText,dec,redo,rule,freeEval,decSchema})=>`${D.persona()}
You are writing an interactive story for learning Hebrew. The main character is the learner (${sex==='m'?'male, ':sex==='f'?'female, ':''}name: ${D.nameLat()||s.name||'—'}) and is addressed as "you" in the narration.
World: ${s.premise}
Language level now: ${lvText(s.th)}. ${STYLE[L.i]} Raise the language slowly within the level.
Scene ${n} of ${s.total} – ${arc(n,s.total)}.
${s.summary?'So far: '+s.summary:''}
${s.facts.length?'Fixed facts: '+s.facts.join('; '):''}
${lastText}
${dec}${D.targetRule(D.memTargetWords?D.memTargetWords(2):[])}${D.textRules(L.lv)}${redo?D.redoNote([redo.narration_de,...(redo.dialogue||[]).map(l=>l.speaker+': '+l.de)].join('\n')):''}
Rules:
- narration_de: 2–4 sentences of narration in the "you" form. dialogue: 2–5 lines by characters who speak natural Hebrew and talk directly to the main character. Names stay consistent.
- Important information for the decision (times, places, numbers, requests, warnings) is in the dialogue, so that it has to be understood.
${rule}
- new_words: 2–4 important words of the scene with the @NAT@ meaning.
- translation_ar: translation of narration and dialogue into @NAT@ (as help).
- summary_de: updated summary of the whole story (at most 80 words). facts: important fixed facts, at most 8.
Return ONLY JSON: {"plan":"",${n===1?'"story_title_de":"short title of the whole story that makes one curious",':''}${freeEval?`"eval":{${D.CORR_SCHEMA},"corrected":"","understandable":true,"fits_situation":true,"praise_ar":"","score":0},`:''}"title_de":"","narration_de":"","dialogue":[{"speaker":"","gender":"m|f","role_ar":"","de":""}],"decision":${decSchema},"new_words":[{"de":"","ar":"","genus":"m|f, only for nouns"}],"translation_ar":"","summary_de":"","facts":[""],"ending":false,"epilogue_ar":"","used_words":[]}`,

/* ytbook.js */
transcriptExample:'0:01\nשלום וברוכים הבאים …',
};

/* every text that leaves this file names the learner's language */
const NAT=LANG.two('English‖German‖Arabic'),nat=x=>LANG.two(String(x)).split('@NAT@').join(NAT);
const crit=t=>t.replace(/"name_ar":"([^"]*‖[^"]*)"/g,(m,a)=>`"name_ar":"${LANG.two(a)}"`);
for(const[k,v]of Object.entries(LANG.P))LANG.P[k]=typeof v==='function'?(...a)=>{const r=v(...a);return typeof r==='string'?crit(r).split('@NAT@').join(NAT):r}:typeof v==='string'?nat(crit(v)):v;
for(const k of['TRANS_RULE','CORR_SCHEMA','BETTER_RULE','TRSCHEMA','GAP_RULE','HINT_RULE','LESSON_SCHEMA'])LANG[k]=nat(LANG[k]);
})();
