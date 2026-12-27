/* Study plan and exam-day playbook */
window.PLAN = {
  intro: "Twenty-one days, three phases, about 45 to 60 minutes a day. Phase 1 builds the knowledge standard by standard, Phase 2 turns knowledge into exam behaviour, Phase 3 rehearses the paper under real conditions. If you have less time, keep Phase 1 for the four heaviest standards (6.9.1, 6.9.11, 6.9.4, 6.9.3) and go straight to Phase 3.",
  arIntro: "٢١ يومًا وثلاث مراحل، ٤٥–٦٠ دقيقة يوميًا: بناء المعرفة، ثم تحويلها إلى سلوك اختبار، ثم محاكاة كاملة. إن ضاق الوقت: ركّز على ٦.٩.١ و٦.٩.١١ و٦.٩.٤ و٦.٩.٣ ثم انتقل للمرحلة الثالثة.",
  phases: [
    {
      id: "p1",
      title: "Phase 1 · Build the knowledge",
      ar: "المرحلة الأولى · بناء المعرفة",
      note: "Read the guide, then drill the same standard the same day. Reading without retrieval is forgotten within a week.",
      arNote: "اقرأ الدليل ثم تدرّب على المعيار نفسه في اليوم ذاته. القراءة بلا استرجاع تُنسى.",
      days: [
        { d: 1, title: "Diagnose before you study", ar: "شخّص قبل أن تدرس", tasks: [
          { label: "Take the 40-question diagnostic", href: "#/diagnostic" },
          { label: "Write down your three weakest standards", href: "#/progress" }
        ]},
        { d: 2, title: "6.9.1 · Skills and integration (part 1)", ar: "المهارات ودمجها (١)", tasks: [
          { label: "Read the guide: listening and reading", href: "#/learn/6.9.1" },
          { label: "Drill 6.9.1", href: "#/practice/6.9.1" }
        ]},
        { d: 3, title: "6.9.1 · Skills and integration (part 2)", ar: "المهارات ودمجها (٢)", tasks: [
          { label: "Re-read the speaking, writing and integration sections", href: "#/learn/6.9.1" },
          { label: "Drill 6.9.1 again and clear every mistake", href: "#/practice/6.9.1" }
        ]},
        { d: 4, title: "6.9.1 · Vocabulary and grammar teaching", ar: "تدريس المفردات والقواعد", tasks: [
          { label: "Read the vocabulary and grammar sections", href: "#/learn/6.9.1" },
          { label: "Drill 6.9.1 to 80% or better", href: "#/practice/6.9.1" }
        ]},
        { d: 5, title: "6.9.11 · Tense and aspect", ar: "الزمن والجهة", tasks: [
          { label: "Read the tense and aspect section", href: "#/learn/6.9.11" },
          { label: "Drill 6.9.11", href: "#/practice/6.9.11" }
        ]},
        { d: 6, title: "6.9.11 · Modality and conditionals", ar: "الأفعال الناقصة والشرط", tasks: [
          { label: "Read the modality and conditionals section", href: "#/learn/6.9.11" },
          { label: "Drill 6.9.11", href: "#/practice/6.9.11" }
        ]},
        { d: 7, title: "6.9.11 · Clauses, articles and usage", ar: "الجمل والأدوات والاستخدام", tasks: [
          { label: "Read the clauses, articles and vocabulary sections", href: "#/learn/6.9.11" },
          { label: "Drill 6.9.11 to 80% or better", href: "#/practice/6.9.11" }
        ]}
      ]
    },
    {
      id: "p2",
      title: "Phase 2 · Turn knowledge into exam behaviour",
      ar: "المرحلة الثانية · من المعرفة إلى سلوك الاختبار",
      note: "Two standards a day, then a short mock. The point is not coverage any more, it is speed and pattern recognition.",
      arNote: "معياران يوميًا ثم محاكاة قصيرة. الهدف السرعة والتعرّف على النمط لا التغطية.",
      days: [
        { d: 8, title: "6.9.4 + 6.9.2 · Methods, planning", ar: "الطرائق والتخطيط", tasks: [
          { label: "Read both guides", href: "#/learn/6.9.4" },
          { label: "Drill 6.9.4 and 6.9.2", href: "#/practice/6.9.4" }
        ]},
        { d: 9, title: "6.9.3 + 6.9.5 · Assessment, materials", ar: "التقويم والمواد", tasks: [
          { label: "Read both guides", href: "#/learn/6.9.3" },
          { label: "Drill 6.9.3 and 6.9.5", href: "#/practice/6.9.3" }
        ]},
        { d: 10, title: "6.9.6 + 6.9.7 · Differentiation, management", ar: "التمييز والإدارة", tasks: [
          { label: "Read both guides", href: "#/learn/6.9.6" },
          { label: "Drill 6.9.6 and 6.9.7", href: "#/practice/6.9.6" }
        ]},
        { d: 11, title: "6.9.8 + 6.9.9 · Theory and application", ar: "النظرية وتطبيقها", tasks: [
          { label: "Read both guides, learn the theory table", href: "#/learn/6.9.8" },
          { label: "Drill 6.9.8 and 6.9.9", href: "#/practice/6.9.8" }
        ]},
        { d: 12, title: "6.9.10 · Linguistics", ar: "اللسانيات", tasks: [
          { label: "Read the guide, then cover the tables and recall them", href: "#/learn/6.9.10" },
          { label: "Drill 6.9.10", href: "#/practice/6.9.10" }
        ]},
        { d: 13, title: "First full mock", ar: "أول محاكاة كاملة", tasks: [
          { label: "Sit 88 questions in 120 minutes, no notes", href: "#/mock" },
          { label: "Read every explanation for every wrong answer", href: "#/review" }
        ]},
        { d: 14, title: "Repair day", ar: "يوم الإصلاح", tasks: [
          { label: "Drill your mistakes until the list is empty", href: "#/review" },
          { label: "Re-read the guide of your weakest standard", href: "#/progress" }
        ]}
      ]
    },
    {
      id: "p3",
      title: "Phase 3 · Rehearse the paper",
      ar: "المرحلة الثالثة · محاكاة الورقة",
      note: "Three mocks in seven days, each followed by a repair session. Aim to arrive at the real exam having seen every standard at least three times under time pressure.",
      arNote: "ثلاث محاكاة في سبعة أيام، بعد كل واحدة جلسة إصلاح. الهدف أن تدخل الاختبار وقد رأيت كل معيار ثلاث مرات تحت ضغط الوقت.",
      days: [
        { d: 15, title: "Timing drill", ar: "تدريب التوقيت", tasks: [
          { label: "Do 30 questions in 35 minutes, then check", href: "#/practice" },
          { label: "Practise the three-pass method on one standard", href: "#/plan" }
        ]},
        { d: 16, title: "Mock 2", ar: "المحاكاة الثانية", tasks: [
          { label: "Full mock, 120 minutes, no interruptions", href: "#/mock" },
          { label: "Compare with mock 1, standard by standard", href: "#/progress" }
        ]},
        { d: 17, title: "Repair day", ar: "يوم الإصلاح", tasks: [
          { label: "Clear the mistake list", href: "#/review" },
          { label: "Drill the two weakest standards", href: "#/practice" }
        ]},
        { d: 18, title: "Heavy standards under time", ar: "المعايير الثقيلة بزمن", tasks: [
          { label: "20 questions from 6.9.1 in 22 minutes", href: "#/practice/6.9.1" },
          { label: "20 questions from 6.9.11 in 22 minutes", href: "#/practice/6.9.11" }
        ]},
        { d: 19, title: "Mock 3", ar: "المحاكاة الثالثة", tasks: [
          { label: "Full mock at the same hour as your real exam", href: "#/mock" },
          { label: "Target: 75% or better", href: "#/progress" }
        ]},
        { d: 20, title: "Light review", ar: "مراجعة خفيفة", tasks: [
          { label: "Read the traps and terms of the four heaviest guides", href: "#/learn" },
          { label: "Clear remaining mistakes", href: "#/review" }
        ]},
        { d: 21, title: "Rest and read the playbook", ar: "راحة وقراءة دليل يوم الاختبار", tasks: [
          { label: "Read the exam-day playbook once", href: "#/plan" },
          { label: "No new questions. Sleep early.", href: "#/plan" }
        ]}
      ]
    }
  ],
  playbook: {
    title: "Exam-day playbook",
    arTitle: "دليل يوم الاختبار",
    items: [
      {
        h: "The arithmetic",
        ar: "الحساب",
        body: "88 questions in 120 minutes is 82 seconds each, with no time for reading a question twice. Plan three passes: first pass answers everything you know within about 55 minutes; second pass returns to the marked items, roughly 35 minutes; the last 15 minutes are for the answer sheet, the remaining guesses and a final check that no question is blank. A blank answer scores zero, so nothing is left empty.",
        bullets: [
          "82 seconds per question on average.",
          "Pass 1: answer what is clear, flag the rest, do not stall.",
          "Pass 2: work the flagged items with the extra time.",
          "Last 15 minutes: transfer answers, fill every blank, check numbering."
        ]
      },
      {
        h: "How the questions are built",
        ar: "كيف تُبنى الأسئلة",
        body: "Each item has one key and three distractors. Distractors are designed to catch the plausible wrong idea: a term that belongs to another standard, a classroom action that sounds kind but is bad practice, a rule that is almost right. Read the stem twice and answer the question asked, not the question you expected. Words like 'most effective', 'best', 'mainly', 'first' decide between two answers that are both true.",
        bullets: [
          "Eliminate two options first, then decide between the survivors.",
          "Prefer the answer that names a specific practice over a vague one.",
          "Beware the option that is true in general but does not answer this stem.",
          "On 'most effective' items, choose the option that protects both learning and management."
        ]
      },
      {
        h: "The eight traps that recur",
        ar: "ثمانية مصائد متكررة",
        body: "Almost every wrong answer on this paper comes from one of eight reflexes.",
        bullets: [
          "Confusing validity with reliability.",
          "Calling any end-of-course test formative.",
          "Choosing 'correct every error immediately' during a fluency task.",
          "Assuming CLT means no grammar teaching.",
          "Mixing up Krashen, Long, Swain and Vygotsky.",
          "Treating an overgeneralisation error as a bad habit.",
          "Reading differentiation as lowering the standard.",
          "Choosing the louder classroom response to noise that is on task."
        ]
      },
      {
        h: "When you do not know",
        ar: "عندما لا تعرف",
        body: "Guess deliberately. Remove the two options you are sure are wrong. Then prefer: the option that is more specific; the option that involves learners doing something rather than the teacher explaining; the option that reflects current practice over the method that has been criticised on the paper itself. Never leave a blank, and never spend four minutes on one item: a hard question is worth the same as an easy one.",
        bullets: [
          "Two eliminations, then a reasoned guess.",
          "Specific beats vague; learner action beats teacher talk.",
          "Flag, move on, come back.",
          "No blank answers."
        ]
      },
      {
        h: "The week before",
        ar: "الأسبوع الأخير",
        body: "Sleep is part of preparation. Two full mocks at the same hour as the real exam will do more than ten hours of extra reading. Do not learn new material in the last two days: reread your traps, your term lists, and the explanations of questions you got wrong. Arrive with your ID, know the venue and the reporting time, and take the paper in the order it is printed rather than hunting for the easy items.",
        bullets: [
          "Two timed mocks at exam hour.",
          "No new content in the final 48 hours.",
          "Reread mistakes and term lists only.",
          "Confirm venue, time and ID the day before."
        ]
      }
    ]
  }
};
