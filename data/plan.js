/* Study plan and exam-day playbook — v2
   Every number here is checked against what the app can actually do:
   sessions are packed into the days available, tasks carry an auto-check
   rule that reads the real progress store, and the playbook arithmetic
   adds up to the 120 minutes of the paper. */
window.PLAN = {
  version: 2,

  intro: "Twenty-one sessions, one a day: read a standard, then drill it the same day, then rehearse the whole paper. A teaching day is 45 to 70 minutes. A mock day is about two hours and three quarters, because the paper itself is 120 minutes and the review that follows it is what turns a score into learning. Nothing here is dropped when time is short: the site packs two or three sessions into a day instead, and with under a week left it keeps the four heaviest standards (6.9.1, 6.9.11, 6.9.4, 6.9.3) plus the mocks.",

  rules: [
    "One session a day, 45 to 70 minutes on a teaching day, about 2h45 on a mock day. The time is printed on every day card.",
    "Every teaching day ends with a 10-question review mix drawn from standards you have already studied, so nothing is left to rot until the mock.",
    "The small standards (6.9.2, 6.9.5, 6.9.7, 6.9.9) carry only 4 to 7 per cent each. Four or five items decide them, which makes them easy to lose and cheap to fix: they get their own sessions, not a corner of a heavy day.",
    "Ticks are not a diary. A task ticks itself when the work is actually done in this browser: the guide opened, the drill finished, the mock sat. You can tick by hand too, but the auto-tick is what the site believes."
  ],

  phases: [
    {
      id: "build",
      title: "Phase 1 · Build the knowledge",
      note: "One standard a day: read the guide, drill it the same day, then ten review questions from an older standard. No mocks yet. Reading without retrieval is forgotten within a week, which is why the drill comes before the day ends."
    },
    {
      id: "behave",
      title: "Phase 2 · Turn knowledge into exam behaviour",
      note: "The first full mock, two repair days, and timed drills on the two heaviest standards. The point is no longer coverage: it is speed, and recognising the shape of an item before you finish reading it."
    },
    {
      id: "rehearse",
      title: "Phase 3 · Rehearse the paper",
      note: "Two more mocks in the last week, at the same hour as your real exam, with repair and light review between them. Every standard is drilled at least once with instant feedback and appears in all three mocks; the four heaviest also get a timed drill of their own."
    }
  ],

  reviewTask: {
    label: "Spaced review: 10 questions from standards you have already studied",
    href: "#/drill/mix/10",
    auto: { type: "drill", std: "mix", n: 10 }
  },

  sessions: [
    {
      id: "s01", phase: "build", mins: 45, title: "Diagnose before you study",
      tasks: [
        { label: "Take the 40-question diagnostic", href: "#/diagnostic", auto: { type: "diag" } },
        { label: "Read your three weakest standards on the progress page", href: "#/progress" }
      ]
    },
    {
      id: "s02", phase: "build", mins: 60, std: "6.9.1", title: "6.9.1 · Listening, reading and how the skills connect",
      tasks: [
        { label: "Read the guide: the four skills, listening and reading", href: "#/learn/6.9.1", auto: { type: "guide", std: "6.9.1" } },
        { label: "Drill 15 questions of 6.9.1 with instant feedback", href: "#/drill/6.9.1/15", auto: { type: "drill", std: "6.9.1", n: 15 } }
      ]
    },
    {
      id: "s03", phase: "build", mins: 60, std: "6.9.1", title: "6.9.1 · Speaking, writing and integration",
      tasks: [
        { label: "Read the guide: speaking, writing and the shape of a skills lesson", href: "#/learn/6.9.1", auto: { type: "guide", std: "6.9.1" } },
        { label: "Drill 15 questions of 6.9.1 with instant feedback", href: "#/drill/6.9.1/15", auto: { type: "drill", std: "6.9.1", n: 15 } }
      ]
    },
    {
      id: "s04", phase: "build", mins: 55, std: "6.9.1", title: "6.9.1 · Vocabulary and grammar teaching",
      tasks: [
        { label: "Read the guide: teaching vocabulary and grammar", href: "#/learn/6.9.1", auto: { type: "guide", std: "6.9.1" } },
        { label: "Drill 20 questions of 6.9.1 to 80% or better", href: "#/drill/6.9.1/20", auto: { type: "drill", std: "6.9.1", n: 20, acc: 80 } }
      ]
    },
    {
      id: "s05", phase: "build", mins: 55, std: "6.9.11", title: "6.9.11 · Tense and aspect",
      tasks: [
        { label: "Read the guide: tense and aspect as a system", href: "#/learn/6.9.11", auto: { type: "guide", std: "6.9.11" } },
        { label: "Drill 15 questions of 6.9.11", href: "#/drill/6.9.11/15", auto: { type: "drill", std: "6.9.11", n: 15 } }
      ]
    },
    {
      id: "s06", phase: "build", mins: 55, std: "6.9.11", title: "6.9.11 · Modality, conditionals and hypothetical meaning",
      tasks: [
        { label: "Read the guide: modality and conditionals", href: "#/learn/6.9.11", auto: { type: "guide", std: "6.9.11" } },
        { label: "Drill 15 questions of 6.9.11", href: "#/drill/6.9.11/15", auto: { type: "drill", std: "6.9.11", n: 15 } }
      ]
    },
    {
      id: "s07", phase: "build", mins: 55, std: "6.9.11", title: "6.9.11 · Clauses, articles and usage",
      tasks: [
        { label: "Read the guide: clauses, articles, verb patterns, register", href: "#/learn/6.9.11", auto: { type: "guide", std: "6.9.11" } },
        { label: "Drill 20 questions of 6.9.11 to 80% or better", href: "#/drill/6.9.11/20", auto: { type: "drill", std: "6.9.11", n: 20, acc: 80 } }
      ]
    },
    {
      id: "s08", phase: "build", mins: 60, std: "6.9.4", title: "6.9.2 + 6.9.4 · Planning, sequencing and methods",
      tasks: [
        { label: "Read the guides: lesson planning, then teaching methods", href: "#/learn/6.9.2", auto: { type: "guide", std: "6.9.2" } },
        { label: "Drill 12 questions of 6.9.2", href: "#/drill/6.9.2/12", auto: { type: "drill", std: "6.9.2", n: 12 } },
        { label: "Drill 12 questions of 6.9.4", href: "#/drill/6.9.4/12", auto: { type: "drill", std: "6.9.4", n: 12 } }
      ]
    },
    {
      id: "s09", phase: "build", mins: 60, std: "6.9.3", title: "6.9.3 + 6.9.5 · Assessment, feedback and materials",
      tasks: [
        { label: "Read the guides: assessment, then materials design", href: "#/learn/6.9.3", auto: { type: "guide", std: "6.9.3" } },
        { label: "Drill 12 questions of 6.9.3", href: "#/drill/6.9.3/12", auto: { type: "drill", std: "6.9.3", n: 12 } },
        { label: "Drill 12 questions of 6.9.5", href: "#/drill/6.9.5/12", auto: { type: "drill", std: "6.9.5", n: 12 } }
      ]
    },
    {
      id: "s10", phase: "build", mins: 55, std: "6.9.6", title: "6.9.6 + 6.9.7 · Differentiation and classroom management",
      tasks: [
        { label: "Read the guides: differentiation, then management and interaction", href: "#/learn/6.9.6", auto: { type: "guide", std: "6.9.6" } },
        { label: "Drill 12 questions of 6.9.6", href: "#/drill/6.9.6/12", auto: { type: "drill", std: "6.9.6", n: 12 } },
        { label: "Drill all 12 questions of 6.9.7", href: "#/drill/6.9.7/12", auto: { type: "drill", std: "6.9.7", n: 12 } }
      ]
    },
    {
      id: "s11", phase: "build", mins: 55, std: "6.9.8", title: "6.9.8 · The theory table",
      tasks: [
        { label: "Read the guide and learn the theory table: eight theories, their claim, their classroom sign", href: "#/learn/6.9.8", auto: { type: "guide", std: "6.9.8" } },
        { label: "Drill 12 questions of 6.9.8", href: "#/drill/6.9.8/12", auto: { type: "drill", std: "6.9.8", n: 12 } }
      ]
    },
    {
      id: "s12", phase: "build", mins: 70, std: "6.9.9", title: "6.9.9 + 6.9.10 · Applying theory, and the linguistics tables",
      tasks: [
        { label: "Read the guide: from theory to a teaching decision", href: "#/learn/6.9.9", auto: { type: "guide", std: "6.9.9" } },
        { label: "Read the guide: phonetics, phonology, morphology, syntax, semantics, pragmatics", href: "#/learn/6.9.10", auto: { type: "guide", std: "6.9.10" } },
        { label: "Drill 10 questions of 6.9.9", href: "#/drill/6.9.9/10", auto: { type: "drill", std: "6.9.9", n: 10 } },
        { label: "Drill 10 questions of 6.9.10", href: "#/drill/6.9.10/10", auto: { type: "drill", std: "6.9.10", n: 10 } }
      ]
    },
    {
      id: "s13", phase: "behave", mins: 165, noReview: true, title: "First full mock",
      tasks: [
        { label: "Sit 88 questions in 120 minutes, no notes, no pauses", href: "#/mock", auto: { type: "mock" } },
        { label: "Read the explanation for every wrong answer", href: "#/review", auto: { type: "review", mode: "any" } }
      ]
    },
    {
      id: "s14", phase: "behave", mins: 60, title: "Repair day",
      tasks: [
        { label: "Clear the mistake list", href: "#/review", auto: { type: "review" } },
        { label: "Re-read the guide of your weakest standard", href: "#/progress" }
      ]
    },
    {
      id: "s15", phase: "behave", mins: 65, std: "6.9.1", noReview: true, title: "Timing drill on the two heaviest standards",
      tasks: [
        { label: "30 questions of 6.9.1 in 35 minutes, timed", href: "#/timed/6.9.1/30/35", auto: { type: "timed", std: "6.9.1", n: 30 } },
        { label: "20 questions of 6.9.11 in 22 minutes, timed", href: "#/timed/6.9.11/20/22", auto: { type: "timed", std: "6.9.11", n: 20 } }
      ]
    },
    {
      id: "s16", phase: "behave", mins: 165, noReview: true, title: "Mock 2",
      tasks: [
        { label: "Full mock, 120 minutes, no interruptions", href: "#/mock", auto: { type: "mock" } },
        { label: "Compare it with mock 1, standard by standard", href: "#/progress" }
      ]
    },
    {
      id: "s17", phase: "behave", mins: 60, title: "Repair day",
      tasks: [
        { label: "Clear the mistake list again", href: "#/review", auto: { type: "review" } },
        { label: "Drill 15 questions of your two weakest standards", href: "#/practice" }
      ]
    },
    {
      id: "s18", phase: "rehearse", mins: 70, std: "6.9.4", noReview: true, title: "The other heavy standards under time",
      tasks: [
        { label: "20 questions of 6.9.4 in 22 minutes, timed", href: "#/timed/6.9.4/20/22", auto: { type: "timed", std: "6.9.4", n: 20 } },
        { label: "20 questions of 6.9.3 in 22 minutes, timed", href: "#/timed/6.9.3/20/22", auto: { type: "timed", std: "6.9.3", n: 20 } },
        { label: "Reread the eight recurring traps", href: "#/plan/playbook-traps" }
      ]
    },
    {
      id: "s19", phase: "rehearse", mins: 165, noReview: true, title: "Mock 3",
      tasks: [
        { label: "Full mock at the same hour as your real exam", href: "#/mock", auto: { type: "mock" } },
        { label: "Target: 75% or better, and no standard under 60%", href: "#/progress" }
      ]
    },
    {
      id: "s20", phase: "rehearse", mins: 45, title: "Light review",
      tasks: [
        { label: "Reread the traps and term lists of the four heaviest guides", href: "#/learn" },
        { label: "Clear the remaining mistakes", href: "#/review", auto: { type: "review" } },
        { label: "10-question review mix across all eleven standards", href: "#/drill/mix/10", auto: { type: "drill", std: "mix", n: 10 } }
      ]
    },
    {
      id: "s21", phase: "rehearse", mins: 25, title: "Rest and read the playbook",
      tasks: [
        { label: "Read the exam-day playbook once, slowly", href: "#/plan/playbook" },
        { label: "No new questions today. Sleep early.", href: "#/plan/playbook-week" }
      ]
    }
  ],

  playbook: {
    title: "Exam-day playbook",
    items: [
      {
        id: "arith",
        h: "The arithmetic of 120 minutes",
        body: "88 questions in 120 minutes is 82 seconds a question on average, and the paper does not divide evenly: the first thirty items are usually quicker than the last. Plan the clock, not the question.",
        table: {
          head: ["Clock", "Minutes", "What happens"],
          rows: [
            ["0:00 – 0:05", "5", "Read the instructions on the paper or the screen, check your name and number, settle."],
            ["0:05 – 1:00", "55", "Pass 1, in order: answer everything you know, flag everything you do not. About 40 seconds an item on the ones that come easily."],
            ["1:00 – 1:40", "40", "Pass 2: the flagged items, one deliberate decision each. Around 20 to 25 items."],
            ["1:40 – 2:00", "20", "Final sweep: every item has an answer, no blanks, numbering checked."]
          ]
        },
        bullets: [
          "5 + 55 + 40 + 20 = 120. The five minutes at the start are part of the plan, not spare time.",
          "If a question has taken more than 90 seconds, flag it and go. It is worth the same as the easy one behind it."
        ]
      },
      {
        id: "order",
        h: "Order, flags, and what coming back means",
        body: "Go through the paper once in the order it is printed. Coming back does not mean hunting around for the easy items: it means the flagged items in pass 2. Hunting out of order costs page turns on paper and screen jumps on a computer, and it is how items get skipped by accident. One linear pass plus a flagged second pass gives you both speed and the guarantee that nothing was missed.",
        bullets: [
          "Pass 1 is linear. You leave a question by flagging it, never by turning two pages ahead.",
          "Pass 2 is only the flagged list. Work it in the order you flagged it.",
          "Never leave a blank to come back to without flagging it: an unflagged blank is the one that gets lost."
        ]
      },
      {
        id: "built",
        h: "How the questions are built",
        body: "Each item has one key and three distractors. The distractors are designed to catch a plausible wrong idea: a term that belongs to another standard, a classroom action that sounds kind but is bad practice, a rule that is almost right. Read the stem twice and answer the question it asks, not the one you expected. Words like most effective, best, mainly and first decide between two answers that are both true.",
        bullets: [
          "Eliminate two options first, then decide between the survivors on content.",
          "An option that is true in general but does not answer this stem is a distractor.",
          "On most effective items, choose the option that protects both learning and management.",
          "Two signals help elimination, not guessing: the key usually names a specific practice rather than a vague attitude, and it usually gives the learner an active role. Use them to strike out options, then decide on the content. Do not choose on length or grammar: in this practice bank the key happens to be the longest option in most items because the key names a full practice, and that is a property of how these items were written, not a feature of the real paper."
        ]
      },
      {
        id: "traps",
        h: "The eight traps that recur",
        body: "Almost every wrong answer on this paper comes from one of eight reflexes.",
        bullets: [
          "Confusing validity with reliability.",
          "Calling any end-of-course test formative.",
          "Correcting every error immediately during a fluency task.",
          "Assuming communicative language teaching means no grammar teaching.",
          "Mixing up Krashen, Long, Swain and Vygotsky.",
          "Treating an overgeneralisation error as a bad habit rather than rule construction.",
          "Reading differentiation as lowering the standard.",
          "Choosing silence as the answer to noise that is on task."
        ]
      },
      {
        id: "unknown",
        h: "When you do not know",
        body: "Answer it. ETEC scores the specialised test by the number of correct answers: a wrong answer and a blank both score zero, and no mark is deducted for a wrong answer. Nothing is gained by leaving an item empty, and a deliberate guess after two eliminations has a real chance. What costs marks is not guessing: it is spending four minutes on one item, or leaving three blanks because the clock ran out.",
        bullets: [
          "Two eliminations, then a reasoned guess, then move.",
          "Never leave a blank, even in the final sweep.",
          "A hard question and an easy question are worth the same mark."
        ],
        note: "Scoring rule as published for the licence tests; confirm it in the instructions you are given on the day, since ETEC can change the format between sittings."
      },
      {
        id: "where",
        h: "Paper or screen, and what changes",
        body: "The specialised test is delivered in two forms: on paper and on computer, depending on the specialisation and on what ETEC opens for your sitting. English Level 2 appears on ETEC's computer-based list, so most candidates for this specialisation sit it on screen. Your own booking is the authority: your ETEC file names the mode, the city, the centre and the reporting time for your sitting.",
        bullets: [
          "On screen: your choice is saved as you click, the paper can be flagged and revisited, and the clock is on the screen. Practise reading long stems on a screen, not only on paper.",
          "On paper: you transfer answers to the answer sheet. Check the numbering every ten items, and leave five of the twenty final minutes for the transfer.",
          "Either way, confirm the venue, the reporting time and the ID they require in your ETEC file the day before, and arrive early enough that the queue is not part of your exam."
        ],
        link: { label: "ETEC licence services and your booking", href: "https://etec.gov.sa/en/eservices-catalogue/individual/p-0a5c5c09-d3a3-45d4-b98b-47895752ec60" }
      },
      {
        id: "week",
        h: "The final week",
        body: "Sleep is part of the preparation. In this plan your last two mocks sit in the final week, on days 16 and 19, at the hour of your real exam: that is the rehearsal that does the work. Do not learn new material in the final 48 hours. Reread your traps, your term lists and the explanations of the questions you got wrong, and let the last day be rest.",
        bullets: [
          "Two timed mocks in the final week, at exam hour. That is the plan; do not add a third and arrive tired.",
          "No new content in the final 48 hours.",
          "Reread mistakes and term lists only.",
          "Confirm venue, time and ID the day before, and read the playbook once on the last day."
        ]
      }
    ]
  }
};
