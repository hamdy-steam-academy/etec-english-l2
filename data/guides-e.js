/* Study guides — part E: 6.9.10, 6.9.11 */
window.GUIDES = window.GUIDES || {};

window.GUIDES["6.9.10"] = {
  code: "6.9.10",
  lead: "The linguistics standard is precise and technical, and the items are usually one-step identifications: name the place of articulation, the word-formation process, the relation between two words, the speech act. Learn the labels with one clean example each and these become easy marks.",
  arLead: "اللسانيات: أسئلة تعريفية دقيقة (مخرج الصوت، عملية تكوين الكلمة، العلاقة الدلالية، فعل الكلام). لكل مصطلح مثال واحد واضح.",
  sections: [
    {
      h: "Phonetics: how English sounds are made",
      body: [
        "Consonants are described by voicing, place of articulation and manner. Voicing: voiced (vocal folds vibrate) or voiceless. Place, front to back: bilabial (p, b, m), labiodental (f, v), dental (th in think, this), alveolar (t, d, s, z, n, l), post-alveolar (sh, zh, ch, j), palatal (y), velar (k, g, ng), glottal (h). Manner: stop or plosive (complete closure then release), fricative (narrow gap, friction), affricate (stop then fricative), nasal, lateral, approximant.",
        "So /t/ is a voiceless alveolar plosive; /d/ the voiced counterpart; /ʃ/ a voiceless post-alveolar fricative; /tʃ/ a voiceless post-alveolar affricate. Voicing is the only difference between pairs like /p/-/b/, /t/-/d/, /k/-/g/, /s/-/z/, /f/-/v/.",
        "Vowels are described by tongue height (close to open), tongue backness (front to back) and lip rounding, plus length. English has short and long monophthongs (/ɪ/ vs /iː/, /ʊ/ vs /uː/, /æ/ vs /ɑː/) and eight diphthongs, which glide from one quality to another (/eɪ/, /aɪ/, /ɔɪ/, /aʊ/, /əʊ/, /ɪə/, /eə/, /ʊə/). The schwa /ə/ is the unstressed vowel of English and the most frequent sound in the language."
      ],
      ar: "الصوامت: جهر + مخرج + طريقة. الصوائت: ارتفاع اللسان، أمامية/خلفية، تدوير الشفتين، الطول. الـ schwa هو صوت المقطع غير المنبور.",
      table: {
        head: ["Sound", "Voicing", "Place", "Manner"],
        rows: [
          ["/p/", "voiceless", "bilabial", "plosive"],
          ["/v/", "voiced", "labiodental", "fricative"],
          ["/θ/ (think)", "voiceless", "dental", "fricative"],
          ["/t/", "voiceless", "alveolar", "plosive"],
          ["/n/", "voiced", "alveolar", "nasal"],
          ["/ʃ/ (shoe)", "voiceless", "post-alveolar", "fricative"],
          ["/dʒ/ (judge)", "voiced", "post-alveolar", "affricate"],
          ["/k/", "voiceless", "velar", "plosive"],
          ["/h/", "voiceless", "glottal", "fricative"]
        ]
      }
    },
    {
      h: "Phonology: sounds in a system",
      body: [
        "A phoneme is a contrastive sound unit: swapping it changes meaning, which is what a minimal pair demonstrates (ship/sheep, bit/beat, cat/cut). An allophone is a variant of the same phoneme that does not change meaning, such as the aspirated [pʰ] in 'pin' and the unaspirated [p] in 'spin'. Two sounds in complementary distribution (each in its own environment, never contrasting) are allophones of one phoneme.",
        "Syllable structure is onset, nucleus, coda; the nucleus is usually a vowel. English allows heavy clusters that Arabic does not ('strengths', 'texts'), which is why Arabic speakers often insert a vowel or drop a consonant. Phonotactics are the language's rules about permissible combinations.",
        "Stress and intonation carry meaning. Word stress can distinguish noun from verb ('record / re'cord, 'present / pre'sent) and misplaced stress is a major intelligibility problem. Sentence stress falls on the content words that carry new information. Intonation signals attitude and function: a falling contour typically marks a statement or a completed wh-question, a rising contour a yes/no question or uncertainty.",
        "Connected speech changes the sound shape of words: elision (dropping a sound: 'next day' → /neks deɪ/), assimilation (a sound becomes more like its neighbour: 'ten bikes' → /tem baɪks/), liaison/linking ('an apple' → /ənæpl/) and weak forms (function words reduce to schwa: 'and' → /ən/, 'to' → /tə/)."
      ],
      ar: "الفونيم يغيّر المعنى (أزواج دقيقة)، والألوفون لا. المقطع: بداية + نواة + نهاية. النبر يفرّق بين الاسم والفعل، والتنغيم يحدد نوع السؤال.",
      example: {
        q: "'Ship' and 'sheep' differ in one phoneme. The pair demonstrates:",
        a: "A minimal pair, which establishes /ɪ/ and /iː/ as separate phonemes",
        why: "A minimal pair differs in exactly one sound in the same environment and has different meanings, which is the test for phonemic status."
      }
    },
    {
      h: "Morphology: the structure of words",
      body: [
        "A morpheme is the smallest unit of meaning. Free morphemes stand alone ('book', 'teach'); bound morphemes must attach ('-s', '-ed', 'un-', '-ness'). A root carries the core meaning; affixes are prefixes, suffixes, infixes (rare in English) and circumfixes (not productive in English).",
        "Inflectional morphology changes grammatical form without changing word class: plural -s, possessive -'s, third person -s, past -ed, comparative -er, superlative -est. English has only eight inflectional suffixes. Derivational morphology creates new words, often changing class: teach → teacher, happy → unhappy, nation → nationalise. Derivational affixes are selective and can stack; inflectional ones are regular and come last.",
        "Word formation processes: compounding (blackboard, textbook), derivation (un+happy), conversion or zero derivation (a 'run' from the verb; 'to email'), blending (smog, brunch), clipping (ad, exam, gym), acronym (NASA, scuba), initialism (BBC, UN), back-formation (edit from editor, burgle from burglar), borrowing (algebra, coffee), coinage (google, hoover) and reduplication (ping-pong, flip-flop)."
      ],
      ar: "المورفيم: أصغر وحدة معنى. صرفي إعرابي (لا يغيّر النوع) واشتقاقي (ينشئ كلمة/نوعًا جديدًا). عمليات: تركيب، اشتقاق، تحويل، دمج، اقتطاع، اختصار.",
      list: [
        "Inflectional: -s, -'s, -s (3rd person), -ed, -ing, -er, -est, -en.",
        "Derivational: un-, re-, -ness, -ment, -ise, -able.",
        "Conversion: same form, new word class.",
        "Back-formation: a shorter word created from a longer one."
      ]
    },
    {
      h: "Syntax: how sentences are built",
      body: [
        "Words group into phrases, each with a head: noun phrase (the tall teacher), verb phrase (has been writing), prepositional phrase (in the morning), adjective phrase (extremely tired), adverb phrase (very quickly). Phrases combine into clauses; a clause has a subject and a finite verb. Sentences are simple (one clause), compound (clauses joined by coordination) or complex (main clause plus subordinate clause).",
        "Clause types by function: declarative (statement), interrogative (question), imperative (command), exclamative (what a ...). English is an SVO language; word order carries grammatical meaning, which is why inversion matters in questions, conditionals and after negative adverbials ('Never have I seen ...').",
        "Tense is time reference (present/past); aspect is how the action is viewed (simple, progressive, perfect). Voice is active or passive. Agreement links subject and verb in person and number. Finiteness distinguishes a main clause verb from a non-finite form (infinitive, participle, gerund)."
      ],
      ar: "العبارة لها رأس (اسمية، فعلية، حرف جر). الجملة البسيطة/المركبة/المعقدة. الإنجليزية SVO، وترتيب الكلمات يحمل المعنى النحوي.",
      example: {
        q: "In 'the letter that arrived yesterday was from Cairo', the clause 'that arrived yesterday' is:",
        a: "A relative (adjective) clause modifying 'the letter'",
        why: "It is introduced by a relative pronoun and functions as a modifier inside the noun phrase. It is subordinate, not a second main clause."
      }
    },
    {
      h: "Semantics: meaning",
      body: [
        "Sense is the meaning a word has inside the language system; reference is what it points to in the world. Synonymy is sameness of sense (buy/purchase, though register differs); antonymy comes in three types: gradable (hot/cold, with degrees and 'very'), complementary (alive/dead, no middle, one excludes the other) and relational or converse (buy/sell, teacher/student, husband/wife, each implying the other).",
        "Hyponymy is inclusion (rose is a hyponym of flower; flower is the superordinate). Meronymy is part-whole (wheel is a meronym of car). Polysemy is one word with related senses ('head' of a person, of a company); homonymy is unrelated words that look or sound the same (bank of a river / bank for money; homographs share spelling, homophones share sound: sea/see).",
        "Meaning relations between sentences: entailment (if A is true, B must be true: 'She is a widow' entails 'She was married'), presupposition (a background assumption: 'Have you stopped smoking?' presupposes you smoked), contradiction, and ambiguity, which may be lexical (one word, two senses) or structural ('old men and women'). Denotation is the core meaning; connotation is the association (cheap vs inexpensive)."
      ],
      ar: "التضاد ثلاثة أنواع: متدرج، تكميلي، علائقي. الاشتمال (hyponymy) والجزئية (meronymy). التعدد الدلالي مرتبط، والجناس غير مرتبط.",
      example: {
        q: "The relation between 'buy' and 'sell' is best described as:",
        a: "Relational (converse) antonymy",
        why: "Each presupposes the other: if A sells to B, B buys from A. Gradable antonyms allow degrees and complementary antonyms exclude a middle term."
      }
    },
    {
      h: "Pragmatics: meaning in use",
      body: [
        "Pragmatics studies what speakers mean beyond what the words say. A speech act has three dimensions: the locutionary act (the words uttered), the illocutionary act (the intended function: requesting, promising, warning, apologising) and the perlocutionary effect (the result on the hearer). Direct speech acts state the function; indirect ones imply it ('Can you open the window?' is a request, not a question about ability).",
        "Grice's cooperative principle has four maxims: quantity (say enough, not too much), quality (be truthful), relation (be relevant) and manner (be clear, brief, orderly). Flouting a maxim produces implicature: 'Some students passed' implicates that not all did.",
        "Politeness theory (Brown and Levinson) distinguishes positive face (the wish to be liked and approved) and negative face (the wish not to be imposed on). Requests that threaten negative face are softened with hedges, indirect forms and apologies: 'Could you possibly ...?' Deixis is meaning that depends on context: person (I, you), place (here, there), time (now, tomorrow). Register is the level of formality suited to the situation."
      ],
      ar: "أفعال الكلام: لفظي، إنجازي، أثري. مبادئ غرايس الأربعة تُخترق فينتج المعنى الضمني. التأدب: وجه إيجابي وسلبي. الـ deixis يعتمد على السياق.",
      list: [
        "Direct vs indirect speech acts.",
        "Implicature from flouting a maxim.",
        "Positive vs negative face in politeness.",
        "Deixis: person, place, time.",
        "Register: formality matched to situation."
      ]
    }
  ],
  traps: [
    "Calling /tʃ/ a fricative: it is an affricate (stop plus friction).",
    "Mixing polysemy (related senses) with homonymy (unrelated words).",
    "Naming gradable and complementary antonymy interchangeably. Check for 'very' and for a middle term.",
    "Treating a relative clause as a main clause.",
    "Reading an indirect request as a literal question."
  ],
  terms: [
    { t: "Phoneme / allophone", d: "Contrastive sound unit vs non-contrastive variant." },
    { t: "Minimal pair", d: "Two words differing in one phoneme with different meanings." },
    { t: "Plosive / fricative / affricate", d: "Complete closure; narrow friction; stop plus friction." },
    { t: "Schwa", d: "The unstressed central vowel /ə/." },
    { t: "Elision / assimilation", d: "Dropping a sound; a sound becoming like its neighbour." },
    { t: "Inflection / derivation", d: "Grammatical change vs new word formation." },
    { t: "Hyponymy / meronymy", d: "Inclusion (rose–flower); part–whole (wheel–car)." },
    { t: "Polysemy / homonymy", d: "Related senses vs unrelated words." },
    { t: "Illocutionary act", d: "The intended function of an utterance." },
    { t: "Implicature", d: "Meaning implied by flouting a maxim." }
  ]
};

window.GUIDES["6.9.11"] = {
  code: "6.9.11",
  lead: "The largest single standard after 6.9.1: about fourteen questions on English language knowledge and usage. These items are the most objective on the paper. They reward precise grammar, collocation and punctuation knowledge, and they punish translation habits from Arabic.",
  arLead: "أكبر معيار منفرد بعد ٦.٩.١ (١٤٪): معرفة اللغة واستخدامها. أسئلة موضوعية تحتاج دقة في القواعد والتلازمات وعلامات الترقيم، وتنبّه لعادات الترجمة من العربية.",
  sections: [
    {
      h: "Tense and aspect: the system, not a list",
      body: [
        "English combines two tenses (present, past) with four aspects (simple, progressive, perfect, perfect progressive). Meaning follows from the combination. Simple presents state facts, habits and timetables. Progressive presents an activity in progress, temporary or developing. Perfect presents a past event connected to a present point: experience, result, unfinished time. Perfect progressive stresses duration up to now.",
        "Three rules decide most items. Stative verbs (know, believe, own, seem, contain) normally resist the progressive: 'I am knowing' is wrong. Time markers select aspect: 'yesterday, last week, in 2019' with simple past; 'since, for, already, yet, ever, so far' with present perfect; 'at the moment, currently' with progressive. In narratives, past perfect marks the earlier of two past events; past progressive sets a scene that a simple past action interrupts.",
        "Future forms carry different meanings: 'will' for decisions and predictions, 'going to' for plans and evidence-based predictions, present continuous for fixed arrangements, present simple for timetables, 'will be doing' for an activity in progress at a future time, 'will have done' for completion by a future point."
      ],
      ar: "الزمن + الجهة. أفعال الحالة لا تُستخدم في المستمر. أدوات الزمن تحدد الجهة. المستقبل: will للقرار، going to للخطة، المضارع المستمر للترتيب المؤكد.",
      table: {
        head: ["Form", "Core meaning", "Typical marker"],
        rows: [
          ["Present simple", "Fact, habit, timetable", "every day, usually"],
          ["Present continuous", "In progress, temporary, arrangement", "now, at the moment, this week"],
          ["Present perfect", "Past event with present relevance", "since, for, already, yet, ever"],
          ["Present perfect continuous", "Duration up to now", "for two hours, all morning"],
          ["Past simple", "Finished past event", "yesterday, in 2019, last week"],
          ["Past continuous", "Scene or activity in past progress", "while, at 8 last night"],
          ["Past perfect", "Earlier past event", "before, by the time, already"],
          ["Will / going to", "Decision or prediction / plan or evidence", "I think, look at those clouds"]
        ]
      },
      example: {
        q: "By the time the bell rang, the learners ___ the whole exercise.",
        a: "had finished",
        why: "Both events are past, but finishing came before ringing, so the earlier event takes the past perfect. 'Finished' would lose the sequence."
      }
    },
    {
      h: "Modality, conditionals and hypothetical meaning",
      body: [
        "Modals express ability (can, could), permission (may, can, could), obligation (must, have to, should, ought to), prohibition (mustn't, can't), absence of obligation (don't have to, needn't) and deduction (must, may, might, can't). Two traps recur: 'mustn't' is prohibition while 'don't have to' is no obligation, and 'must' for deduction is the opposite of 'can't' ('He must be tired' / 'He can't be tired'). Past forms: 'could' (general ability), 'was able to' (one achieved occasion), 'should have done' (criticism of a past action), 'might have done' (past possibility), 'must have done' (past deduction).",
        "Conditionals: zero (if + present, present: general truth), first (if + present, will: real future), second (if + past, would: unreal present), third (if + had done, would have done: unreal past), mixed (if + had done, would: past cause, present result). Alternatives: unless, provided that, as long as, in case, otherwise. Wishes and regrets: 'wish + past' (present regret), 'wish + had done' (past regret), 'if only', 'would rather', 'it's time we left'."
      ],
      ar: "mustn't منع، don't have to عدم إلزام. must استنتاج، can't استنتاج نفي. الشرط الثالث: had done / would have done.",
      example: {
        q: "You ___ bring your own dictionary; the exam room provides one.",
        a: "don't have to",
        why: "There is no obligation. 'Mustn't' would mean it is forbidden, which is the opposite of the intended meaning."
      }
    },
    {
      h: "Articles, determiners and agreement",
      body: [
        "Use 'a/an' for a singular countable noun introduced for the first time, or as one of a class. Use 'the' for something already mentioned, unique, specified by a phrase, or made definite by context. Use no article for generic plurals and uncountables ('Books are expensive'), proper names of most countries, languages, meals and abstract nouns.",
        "Countability causes most Arabic-speaker errors: 'information, advice, furniture, homework, research, equipment, news' are uncountable, so 'an information' and 'informations' are wrong; 'a piece of information' is right. Some nouns change meaning with countability: 'paper' (material) / 'a paper' (a newspaper or article); 'experience' / 'an experience'.",
        "Agreement: a singular subject takes a singular verb, but watch collective nouns ('the team is/are' both occur, with British English preferring 'are' for members acting individually), 'each/every/either/neither' (singular), 'none of' (singular or plural), and expressions like 'the number of students is' vs 'a number of students are'."
      ],
      ar: "a أول ذكر، the للتعريف، ولا أداة للجمع العام وغير المعدود. معلومات/نصائح/أثاث غير معدودة. انتبه للفاعل المفرد والجمع.",
      list: [
        "Uncountable: information, advice, furniture, homework, research, equipment, news, luggage.",
        "Generic plural: no article.",
        "Unique or specified: the.",
        "each / every / either / neither: singular verb."
      ]
    },
    {
      h: "Clauses: relative, reported, passive, participle",
      body: [
        "Defining relative clauses identify and take no commas ('The teacher who taught me retired'); non-defining clauses add information and take commas ('My teacher, who retired last year, still visits'). 'That' replaces who/which only in defining clauses. Prepositions can move to the end ('the book I told you about') or precede the pronoun ('the book about which I told you').",
        "Reported speech backshifts tense when the reporting verb is past ('I am tired' → 'She said she was tired'), shifts pronouns and time markers ('today' → 'that day'), and changes questions to statement order ('Where do you live?' → 'She asked where I lived'). No backshift is needed for general truths or when the reporting verb is present.",
        "Passive: be + past participle, used when the agent is unknown, unimportant, obvious, or when the object is the topic. It also raises register and appears heavily in academic writing. Participles condense clauses: 'Having finished the test, she left' (perfect participle), 'Written in 1920, the novel ...' (past participle), 'The man standing there ...' (present participle)."
      ],
      ar: "الوصل التعريفي بلا فواصل، وغير التعريفي بفواصل. الكلام المنقول يتراجع زمنيًا ويغيّر الضمائر والزمن. المبني للمجهول عندما يكون الفاعل مجهولًا أو غير مهم.",
      example: {
        q: "She asked me where I ___ from.",
        a: "came",
        why: "Reported questions take statement order and backshift the tense, so 'Where do you come from?' becomes 'where I came from'."
      }
    },
    {
      h: "Verb patterns and phrasal verbs",
      body: [
        "Some verbs take a gerund (enjoy, avoid, suggest, mind, look forward to, be used to), some take an infinitive (want, decide, hope, manage, afford, refuse), some take either with a change of meaning (remember, forget, stop, try, go on). Prepositions are always followed by a gerund: 'interested in learning', 'good at writing'.",
        "Phrasal verbs may be intransitive ('turn up'), transitive and inseparable ('look after the child'), or transitive and separable ('turn the light off' / 'turn off the light'; with a pronoun it must be separated: 'turn it off'). Meaning is often idiomatic and must be learned as a unit with its register: 'put off' (postpone, neutral), 'procrastinate' (formal)."
      ],
      ar: "أفعال تأخذ gerund وأخرى infinitive، وبعضها يتغير معناه. حرف الجر يليه gerund. الأفعال المركبة قد تكون منفصلة أو غير منفصلة.",
      list: [
        "Gerund: enjoy, avoid, mind, suggest, keep, look forward to.",
        "Infinitive: want, decide, manage, afford, refuse, hope.",
        "Meaning change: stop, remember, forget, try, go on.",
        "Separable phrasal verb + pronoun: turn it off, never 'turn off it'."
      ]
    },
    {
      h: "Vocabulary, collocation and register",
      body: [
        "Collocation is the company a word keeps: 'make a decision' (not 'do'), 'heavy rain' (not 'strong'), 'highly unlikely', 'deeply concerned', 'strong coffee'. Collocation errors are what make advanced writing sound foreign even when the grammar is correct, so learn nouns with their verbs, adjectives with their nouns, and verbs with their prepositions.",
        "Register is the fit between language and situation: 'kids' vs 'children' vs 'minors'; 'get' vs 'obtain'; 'a lot of' vs 'considerable'. Academic writing prefers nominalisation ('the implementation of the policy' rather than 'they implemented the policy'), hedging ('may suggest', 'tends to'), and impersonal structures.",
        "Connotation differs from denotation: 'cheap' is negative, 'inexpensive' neutral, 'affordable' positive. False friends and translation traps from Arabic include 'I am agree' (agree is a verb), 'discuss about' (discuss takes no preposition), 'explain me' (explain to me), 'depend of' (depend on), 'married with' (married to), and 'I have 20 years' (I am 20 years old)."
      ],
      ar: "التلازم اللفظي: make a decision، heavy rain. السجل: مفردات تناسب الموقف. أخطاء شائعة: discuss about، explain me، depend of، married with.",
      table: {
        head: ["Wrong", "Right"],
        rows: [
          ["discuss about the plan", "discuss the plan"],
          ["explain me the rule", "explain the rule to me"],
          ["depend of the weather", "depend on the weather"],
          ["married with a teacher", "married to a teacher"],
          ["do a decision", "make a decision"],
          ["strong rain", "heavy rain"],
          ["I have 30 years", "I am 30 years old"],
          ["an advice / informations", "a piece of advice / information"]
        ]
      }
    },
    {
      h: "Punctuation, spelling and sentence craft",
      body: [
        "The comma separates items in a list, marks non-defining clauses and introductory phrases, and joins clauses with a coordinating conjunction. A semicolon joins two closely related independent clauses or separates complex list items. A colon introduces a list, an explanation or a quotation. An apostrophe marks possession (the teacher's book, the teachers' books) and contraction; 'its' is possessive, 'it's' means 'it is'.",
        "Avoid the comma splice ('The lesson ended, the learners left') and the run-on. Use a full stop, a semicolon, or a conjunction. Keep parallel structure in lists and comparisons ('reading, writing and speaking', not 'reading, writing and to speak').",
        "Common spelling issues for teachers: 'accommodation' (double c, double m), 'necessary' (one c, double s), 'receive' (ei after c), 'separate', 'definitely', 'occurrence', 'embarrass', 'committee', 'pronunciation' (from pronounce but no 'o' in the middle), 'grammar' (no 'e'), 'environment'. British and American spelling differ systematically: -ise/-ize, -our/-or, -re/-er, -ll-/-l-."
      ],
      ar: "الفاصلة والمنقوطة والنقطتان. لا تصل جملتين مستقلتين بفاصلة فقط. its ملكية و it's اختصار. انتبه لإملاء: accommodation، necessary، pronunciation.",
      example: {
        q: "Which sentence is punctuated correctly?",
        a: "The lesson ended; the learners left quickly.",
        why: "Two independent clauses joined without a conjunction need a semicolon or a full stop. A comma alone is a comma splice."
      }
    }
  ],
  traps: [
    "Using the progressive with stative verbs: 'I am understanding' is wrong.",
    "Choosing 'mustn't' where 'don't have to' is meant, or the reverse.",
    "Treating uncountable nouns as countable: 'informations', 'an advice'.",
    "Missing the backshift in reported speech, or keeping question word order.",
    "Separating an inseparable phrasal verb, or failing to separate a separable one with a pronoun.",
    "Collocation errors that grammar checkers do not catch: 'do a decision', 'strong rain'."
  ],
  terms: [
    { t: "Aspect", d: "How an action is viewed: simple, progressive, perfect." },
    { t: "Stative verb", d: "A verb of state that resists the progressive." },
    { t: "Backshift", d: "Tense change in reported speech after a past reporting verb." },
    { t: "Defining / non-defining clause", d: "Identifies the noun (no commas) vs adds information (commas)." },
    { t: "Nominalisation", d: "Turning a verb or adjective into a noun, typical of academic style." },
    { t: "Collocation", d: "The conventional company words keep." },
    { t: "Register", d: "Formality matched to the situation." },
    { t: "Comma splice", d: "Two independent clauses joined by a comma alone." },
    { t: "Hedging", d: "Softening a claim: may, tends to, appears to." }
  ]
};
