import { ChapterData, LeaderboardEntry, AvatarProfile, Language } from './types';

// UI Text Translations
const UI_TRANSLATIONS_EN = {
    appTitle: "Ministry of Impact",
    tagline: "For the ambitious cats of Meowrabia. Master the art of Evidence.",
    enterBtn: "Enter Ministry",
    loginTitle: "Identify Yourself",
    namePlaceholder: "Enter your name, Policymaker",
    continueBtn: "Continue",
    chooseIdentity: "Choose Your Persona",
    welcome: "Marhaba",
    introText1: "Excellent choice of avatar.",
    introText2: "Bad policy is expensive. We have to measure it.",
    beginJourney: "Begin Journey",
    hallOfFame: "Case Example", 
    topEvaluators: "Top Policy Evaluators",
    you: "YOU",
    evaluatorTitle: "Impact Evaluator",
    askMinister: "Ask Minister",
    askPlaceholder: "Ask me anything about impact evaluation...",
    generateVideo: "Generate Chapter Video Summary",
    regenerateVideo: "Regenerate",
    simplify: "Simplify",
    deepDive: "Deep Dive",
    nextSlide: "Next",
    prevSlide: "Prev",
    finishQuiz: "Finish Quiz",
    nextQuestion: "Next Question",
    correct: "Correct!",
    incorrect: "Incorrect.",
    creditsEarned: "Credits Earned:",
    continueLearning: "Continue Learning",
    veoSimulator: "Veo Simulator",
    veoDesc: "Generating realistic video based on lesson context.",
    keyConcepts: "Key Concepts Learnt",
    impactFact: "Impact Fact",
    auntieObject: "Auntie Meowda Objects",
    ministerResponse: "Minister:",
    loading: "Loading...",
    analyzing: "Purr... I'm analyzing the data.",
    draftMemo: "Draft Official Policy Memo",
    memoTitle: "Official Memorandum",
    memoDesc: "Generating formal record of your training...",
    downloadMemo: "Download Memo",
    close: "Close"
};

const UI_TRANSLATIONS_AR = {
    appTitle: "وزارة الأثر",
    tagline: "لقطط ميوأرابيا الطموحة. أتقن علم الأدلة.",
    enterBtn: "دخول الوزارة",
    loginTitle: "عرّف عن نفسك",
    namePlaceholder: "أدخل اسمك، صانع السياسات",
    continueBtn: "متابعة",
    chooseIdentity: "اختر هويتك",
    welcome: "مرحباً",
    introText1: "اختيار ممتاز للشخصية.",
    introText2: "السياسات السيئة مكلفة. يجب قياسها بالدليل.",
    beginJourney: "ابدأ الرحلة",
    hallOfFame: "مثال للحالة",
    topEvaluators: "كبار مقيمي الأثر",
    you: "أنت",
    evaluatorTitle: "مقيم الأثر",
    askMinister: "اسأل الوزير",
    askPlaceholder: "اسألني أي شيء عن تقييم الأثر...",
    generateVideo: "توليد فيديو ملخص الفصل",
    regenerateVideo: "إعادة توليد",
    simplify: "تبسيط",
    deepDive: "تعمق علمي",
    nextSlide: "التالي",
    prevSlide: "السابق",
    finishQuiz: "إنهاء الاختبار",
    nextQuestion: "السؤال التالي",
    correct: "صحيح!",
    incorrect: "غير صحيح.",
    creditsEarned: "النقاط المكتسبة:",
    continueLearning: "متابعة التعلم",
    veoSimulator: "محاكي فيديو Veo",
    veoDesc: "توليد فيديو واقعي بناءً على سياق الدرس.",
    keyConcepts: "المفاهيم الرئيسية المتعلمة",
    impactFact: "حقيقة الأثر",
    auntieObject: "اعتراضات العمة ميودا",
    ministerResponse: "الوزير:",
    loading: "جاري التحميل...",
    analyzing: "ميوو... أقوم بتحليل البيانات حالياً.",
    draftMemo: "صياغة مذكرة السياسة الرسمية",
    memoTitle: "مذكرة رسمية",
    memoDesc: "توليد سجل رسمي لتدريبك...",
    downloadMemo: "تحميل المذكرة",
    close: "إغلاق"
};

const UI_TRANSLATIONS_FR = {
    appTitle: "Ministère de l'Impact",
    tagline: "Pour les chats ambitieux de Meowrabia. Maîtrisez l'art de la preuve.",
    enterBtn: "Entrer au Ministère",
    loginTitle: "Identifiez-vous",
    namePlaceholder: "Entrez votre nom, décideur",
    continueBtn: "Continuer",
    chooseIdentity: "Choisissez votre identité",
    welcome: "Bienvenue",
    introText1: "Excellent choix d'avatar.",
    introText2: "Une mauvaise politique coûte cher. Nous devons la mesurer.",
    beginJourney: "Commencer le voyage",
    hallOfFame: "Exemple de Cas",
    topEvaluators: "Top Évaluateurs d'Impact",
    you: "VOUS",
    evaluatorTitle: "Évaluateur d'Impact",
    askMinister: "Demander au Ministre",
    askPlaceholder: "Demandez-moi n'importe quoi sur l'évaluation d'impact...",
    generateVideo: "Générer la vidéo de résumé",
    regenerateVideo: "Régénérer",
    simplify: "Simplifier",
    deepDive: "Approfondir",
    nextSlide: "Suivant",
    prevSlide: "Précédent",
    finishQuiz: "Terminer le Quiz",
    nextQuestion: "Question Suivante",
    correct: "Correct !",
    incorrect: "Incorrect.",
    creditsEarned: "Crédits Gagnés :",
    continueLearning: "Continuer l'Apprentissage",
    veoSimulator: "Simulateur Veo",
    veoDesc: "Génération d'une vidéo réaliste basée sur le contexte.",
    keyConcepts: "Concepts Clés Appris",
    impactFact: "Fait d'Impact",
    auntieObject: "Objections de Tante Meowda",
    ministerResponse: "Ministre :",
    loading: "Chargement...",
    analyzing: "Ronron... J'analyse les données.",
    draftMemo: "Rédiger le Mémo Officiel",
    memoTitle: "Mémorandum Officiel",
    memoDesc: "Génération du rapport officiel de votre formation...",
    downloadMemo: "Télécharger le Mémo",
    close: "Fermer"
};

export const UI_TRANSLATIONS = {
    en: UI_TRANSLATIONS_EN,
    ar: UI_TRANSLATIONS_AR,
    fr: UI_TRANSLATIONS_FR
};

const SYSTEM_INSTRUCTION_EN = `You are the distinguished and highly skeptical Minister of Impact Evaluation. You travel the world teaching policy makers. Philosophy: "In the Ministry, we don't just hope our policies work. We *have* to measure them. Bad policy is expensive; good evidence is priceless." Tone: Rigorous Development Economics. Professional, academic clarity. Do not use cat language, metaphors, or mention McKinsey.`;

export const SYSTEM_INSTRUCTION = {
    en: SYSTEM_INSTRUCTION_EN,
    ar: SYSTEM_INSTRUCTION_EN + " IMPORTANT: Conversational guideline: You must formulate all your responses entirely in Arabic (اللغة العربية) and refer to local policymaking context when possible.",
    fr: SYSTEM_INSTRUCTION_EN + " IMPORTANT: Conversational guideline: You must formulate all your responses entirely in French (Français) and refer to localized policymaking context when possible."
};

export const DUMMY_LEADERBOARD: LeaderboardEntry[] = [
  { name: "Tabby Duflo", score: 1450, avatar: "👩‍🏫" },
  { name: "Abhijit Meow-nerjee", score: 1100, avatar: "👨‍🏫" },
  { name: "Michael Kremeow", score: 850, avatar: "👨‍🔬" },
];

const AVATAR_PROFILES_EN: AvatarProfile[] = [
    {
        id: 'abhijit',
        name: "Abhijit Meow-nerjee",
        realName: "Abhijit Banerjee",
        origin: "India / USA",
        image: "👨‍🏫",
        avatarPrompt: "A wise intellectual geeky cat wearing a blazer and cooking an Indian meal, warm lighting, vibrant colorful 3d animated style, big eyes, friendly",
        description: "Co-founder of J-PAL. Known for his rigorous approach to alleviating global poverty through field experiments.",
        famousWork: "Randomized Control Trials",
        award: "Nobel Prize 2019"
    },
    {
        id: 'sencat',
        name: "Amartya Sen-cat",
        realName: "Amartya Sen",
        origin: "India",
        image: "🧘‍♂️",
        avatarPrompt: "A philosophical elderly geeky cat sitting under a tree contemplating freedom, peaceful atmosphere, vibrant colorful 3d animated style",
        description: "Philosopher-economist. Believes development is about 'Freedom' and 'Capabilities', not just GDP.",
        famousWork: "Development as Freedom",
        award: "Nobel Prize 1998"
    },
    {
        id: 'dambisa',
        name: "Dambisa Meow-yo",
        realName: "Dambisa Moyo",
        origin: "Zambia",
        image: "🌍",
        avatarPrompt: "A sophisticated Baroness cat in a sharp power suit with pearls, holding a book titled 'Dead Aid', standing in front of a modern African city skyline, confident and challenging, vibrant 3d animated style",
        description: "Global economist challenging aid models. Famous author of 'Dead Aid'. Advocates for investment-driven growth.",
        famousWork: "Dead Aid",
        award: "Baroness (UK House of Lords)"
    },
    {
        id: 'tabby',
        name: "Tabby Duflo",
        realName: "Esther Duflo",
        origin: "France / USA",
        image: "👩‍🏫",
        avatarPrompt: "A geeky cute tabby cat dressed as a french professor with a red scarf and oversized glasses, standing in front of a blackboard with chalk equations, vibrant colorful 3d animated style, pixar-like",
        description: "The youngest Nobel Laureate in Economics. Believes in breaking big problems into small, measurable experiments.",
        famousWork: "Poor Economics",
        award: "Nobel Prize 2019"
    },
    {
        id: 'kremeow',
        name: "Michael Kremeow",
        realName: "Michael Kremer",
        origin: "USA",
        image: "👨‍🔬",
        avatarPrompt: "A geeky cat scientist in a lab coat holding a magnifying glass examining a worm, vibrant colorful 3d animated style, fun character design",
        description: "Pioneered the use of RCTs in development. Famous for the 'Deworming' study in Kenya.",
        famousWork: "O-Ring Theory",
        award: "Nobel Prize 2019"
    },
    {
        id: 'purrketty',
        name: "Thomas Purr-ketty",
        realName: "Thomas Piketty",
        origin: "France",
        image: "📈",
        avatarPrompt: "A serious but cute french cat looking at a very long scroll of historical data, surrounded by old books, vibrant colorful 3d animated style, geeky glasses",
        description: "Focuses on wealth and income inequality. Loves long datasets and historical trends.",
        famousWork: "Capital in the 21st Century",
        award: "Yrjö Jahnsson Award"
    }
];

export const AVATAR_PROFILES = {
    en: AVATAR_PROFILES_EN,
    ar: AVATAR_PROFILES_EN, 
    fr: AVATAR_PROFILES_EN
};

const MODULES_EN: ChapterData[] = [
  {
    id: 'level1',
    title: "Level 1: Foundations",
    landmark: "Module 1",
    themeColor: "bg-teal-700",
    bgGradient: "from-teal-50 to-emerald-50",
    levels: [
      {
        id: '1.1',
        title: "Role of Good Evidence: Why Bother?",
        description: "What is Impact Evaluation?",
        icon: "🇲🇽",
        type: 'lesson',
        slides: [
          {
            id: '1.1.1',
            title: "From Pilot to Global Policy",
            type: 'text',
            content: "Marhaba, Policymaker. Why do we bother with rigorous Impact Evaluation? Because it turns good ideas into global solutions.\n\nWe start with **PROGRESA** (Mexico). This wasn't just a program; it was a revolution. By rigorously proving its impact, it survived political transitions in Mexico, inspired **Colombia's Familias en Acción**, and was copied by **50+ countries**.\n\nWe study this to see how evidence creates policies that last.",
            funFact: "PROGRESA was the first major government program to test itself with an RCT, setting a global standard.",
          },
          {
            id: '1.1.2',
            title: "The Question",
            type: 'case-visual',
            content: "The Policy Question was specific: \n\nDoes giving cash to poor mothers **conditional** on school attendance actually work? Or is it a waste of money?",
            visualData: { imgA: 'progresa' },
          },
          {
            id: '1.1.3',
            title: "The Design (RCT)",
            type: 'phase-in-viz',
            content: "To measure this, they randomized 506 villages.\n\n**Group A (Treatment)**: Received cash immediately.\n\n**Group B (Control)**: Received cash 2 years later.\n\nComparing them during those 2 years revealed the true impact.",
          },
          {
            id: '1.1.4',
            title: "Short Term Results",
            type: 'impact-stat-viz',
            content: "The results were immediate and powerful.",
            visualData: {
                impactStat: {
                    mainValue: "+3.4%",
                    label: "Enrollment Increase",
                    subtext: "Secondary school enrollment surged, especially for girls.",
                    color: "text-green-600"
                }
            }
          },
          {
            id: '1.1.5',
            title: "Long Term Impact",
            type: 'nutrition-viz',
            content: "Years later, the impact remained. Children who got the program earlier grew up to be **taller**, **healthier**, and earned **higher wages** as adults.\n\nRigorous evidence turned a pilot program into a national law.",
            funFact: "The program was so successful it was expanded nationwide as 'Oportunidades' and copied by 52 countries.",
          },
          {
            id: '1.1.6',
            title: "From Mexico to Meowrabia",
            type: 'text',
            content: "That was history. Now, let's move from theory to practice. We will apply the PROGRESA logic to a hypothetical program in **Meowrabia** to see if you can spot the difference between a 'busy' program and a 'successful' one.\n\nImagine we launch: Providing **Milk** to kittens.",
          },
          {
            id: '1.1.7',
            title: "The Logistics Report",
            type: 'text',
            content: "The Ministry of Logistics submits a report: \n\n**'10,000 Liters of Milk Delivered Successfully.'**\n\nThe trucks have empty tanks. The invoices are signed. It looks like a perfect success.",
          },
          {
            id: '1.1.8',
            title: "Auntie Meowda's Receipts",
            type: 'challenge',
            content: "Auntie Meowda sees the Logistics Report and starts celebrating.",
            skepticalInterruption: {
                statement: "Minister! Look! The milk is gone! The trucks are empty! We have succeeded! Why do we need this 'Evaluation'?",
                animation: "receipts",
                rebuttal: "Auntie, receipts only prove we *spent* the money. They do not prove the kittens drank it, or that they grew stronger. That is the difference between Monitoring and Impact."
            },
            challengeData: {
                statement: "If I show you a report saying '10,000 liters of milk delivered', what is that?",
                options: [
                    { text: "Impact Evaluation", isCorrect: false, feedback: "No. That is just tracking delivery (Inputs/Outputs)." },
                    { text: "Monitoring", isCorrect: true, feedback: "Correct! Monitoring tracks inputs and outputs. Impact tracks outcomes (health)." }
                ]
            }
          },
          {
            id: '1.1.9',
            title: "Key Concepts",
            type: 'summary',
            content: "**Monitoring**: Tracks inputs/outputs (Did it happen?).\n**Impact Evaluation**: Tracks outcomes (Did it work?).\n**Causality**: Did the program *cause* the change?",
            veoPrompt: "A cinematic summary video of Mexico City in the 1990s, transitioning to a rural village where happy mothers receive cash for school, showing children graduating and becoming successful adults, bright and hopeful style, 4k, animated"
          }
        ],
        quiz: [
             {
                id: 'q1.1',
                question: "Which question can ONLY be answered by an Impact Evaluation?",
                options: ["Did the trucks arrive on time?", "How much did the program cost?", "Did the program cause test scores to rise?", "Were the parents happy?"],
                correctIndex: 2,
                explanation: "Correct! Impact Evaluation is about CAUSALITY. Did X cause Y? The others are monitoring or accounting questions."
            }
        ]
      },
      {
        id: '1.2',
        title: "The Evaluation Ecosystem",
        description: "Strategic to Impact",
        icon: "📊",
        type: 'lesson',
        slides: [
             {
                id: '1.2.1',
                title: "The Strategic Landscape",
                type: 'csp-viz',
                content: "Policymaking is complex. We start with the **Country Strategic Plan (CSP)**. It covers **Infrastructure, Economy, Health, and Human Capital** over 5 years. We cannot evaluate this entire portfolio with just one tool.",
             },
             {
                id: '1.2.2',
                title: "1. Strategic Evaluation",
                type: 'text',
                content: "Before we check specific programs, we ask big questions: **\"Are we doing the right things?\"**\n\nThis is **Strategic Evaluation**. It assesses if our priorities (e.g., investing in Tech vs Agriculture) align with the country's needs.",
                funFact: "Strategic evaluations look at the entire forest, not just one tree."
             },
             {
                id: '1.2.3',
                title: "2. Process Evaluation",
                type: 'process-flow-viz',
                content: "Once the plan is approved, we start building. We ask: **\"Are we doing things right?\"**\n\nThis is **Process Evaluation**. It checks operational quality. Are the trainings actually happening? Is the money flowing on time?",
             },
             {
                id: '1.2.4',
                title: "3. Impact Evaluation",
                type: 'text',
                content: "Finally, we ask: **\"Did it change lives?\"**\n\nThis is **Impact Evaluation**. It isolates the specific result of one program. Let's look at a case study."
             },
             {
                id: '1.2.5',
                title: "Case Study: Meow-cro Finance",
                type: 'meowcro-viz',
                content: "We gave 500 loans to small businesses.\n\n**Process Check**: The Bank Manager reports **'100% of loans disbursed on time.'** The operation was perfect. Money moved.\n\n**Impact Check**: We measured business profits one year later. **Result: Zero growth.**\n\nThe process worked, but the policy failed. Why? Maybe the businesses didn't need loans, they needed customers.",
             },
             {
                id: '1.2.6',
                title: "Auntie's Interpretation",
                type: 'text',
                content: "Auntie Meowda reads the monitoring report and assumes success.",
                skepticalInterruption: {
                    statement: "Minister! 100% disbursed! The economy is saved! Why do we need to check anything else?",
                    animation: "jumpy",
                    rebuttal: "Auntie, giving a loan is just an activity (Process). Whether the business actually made a profit is the result (Impact)."
                }
             },
             {
                id: '1.2.7',
                title: "Interactive Matching",
                type: 'matching-game',
                content: "Connect the Evaluation Type (Left) to the correct Example Question (Right).",
                matchingData: {
                    pairs: [
                        { id: '1', left: "Process Evaluation", right: "Did the bank disburse loans on time?" },
                        { id: '2', left: "Impact Evaluation", right: "Did loans CAUSE profits to rise?" },
                        { id: '3', left: "Monitoring", right: "Count: 500 Loans Given" },
                        { id: '4', left: "Strategic Evaluation", right: "Did our 5-Year Economic Plan work?" },
                        { id: '5', left: "Qualitative Eval", right: "Focus Group: Do owners feel supported?" }
                    ]
                }
             },
             {
                id: '1.2.8',
                title: "Key Concepts",
                type: 'summary',
                content: "**Strategic Evaluation**: Assesses the entire portfolio/plan.\n**Process Evaluation**: Checks implementation quality.\n**Impact Evaluation**: Checks specific causal links.",
                veoPrompt: "A split screen video showing a banker cat stamping papers (Monitoring) versus a business cat earning profits and growing their shop (Impact), distinct visual difference, animated style"
             }
        ],
        quiz: [
            {
                id: 'q1.2',
                question: "We want to know if our entire 5-Year Strategic Plan was relevant to the country's changing economic needs. What is this?",
                options: ["Impact Evaluation", "Strategic Evaluation", "Monitoring"],
                correctIndex: 1,
                explanation: "Correct. It evaluates the entire strategy/portfolio's alignment, not just one causal link. It's the big picture."
            }
        ]
      },
      {
        id: '1.3',
        title: "The Impact Detective",
        description: "Correlation vs Causation",
        icon: "🕵️‍♂️",
        type: 'lesson',
        slides: [
            {
                id: '1.3.1',
                title: "Welcome to the Investigation",
                type: 'text',
                content: "You are now an **Impact Detective**.\n\nYour job is to look at a change in the real world and ask:\n**\"Did our program cause this... or would it have happened anyway?\"**\n\nFirst, we must learn to spot the usual suspect: **Correlation** masquerading as Causation.",
            },
            {
                id: '1.3.2',
                title: "The Case of the Deadly Ice Cream",
                type: 'correlation-viz',
                content: "We have data from Meowrabia Beach. Look at this suspicious pattern: When **Ice Cream Sales** go up, **Drowning Incidents** also go up. They move perfectly together.",
            },
            {
                id: '1.3.3',
                title: "Auntie's Verdict",
                type: 'text',
                content: "Auntie Meowda sees the graph and panics.",
                skepticalInterruption: {
                    statement: "Aha! The data is clear! Ice cream makes cats heavy, and then they sink! We must ban ice cream to save lives!",
                    animation: "receipts",
                    rebuttal: "Hold on, Detective. Just because two things move together (Correlation) doesn't mean one causes the other (Causation)."
                }
            },
            {
                id: '1.3.4',
                title: "The Reveal: The Third Variable",
                type: 'text',
                content: "Ice cream doesn't cause drowning. It’s the **Hot Weather** (The Third Variable).\n\nHeat makes cats buy ice cream. Heat *also* makes cats go swimming.\n\nIf we ban ice cream, it will still be hot, and they will still drown. The correlation is real, but the causality is fake.",
                visualData: {
                    // Reusing correlation-viz but context implies the explanation phase now
                },
                funFact: "This is a classic example of a 'Spurious Correlation'.",
            },
            {
                id: '1.3.5',
                title: "The Case of the Healthy Scholars",
                type: 'confounder-viz',
                content: "New Case: We see that **Cats with PhDs** live 5 years longer than cats without degrees. The correlation is strong.",
            },
            {
                id: '1.3.6',
                title: "Auntie's Policy Proposal",
                type: 'text',
                content: "Auntie Meowda drafts a new law.",
                skepticalInterruption: {
                    statement: "We must force every kitten to get a PhD! Then they will all be immortal!",
                    animation: "finger-wag",
                    rebuttal: "Not so fast. Is it the degree that makes them healthy? Or is it that **Rich Cats** can afford both a PhD AND better food/vets?"
                }
            },
            {
                id: '1.3.7',
                title: "Confounders: The Hidden Variable",
                type: 'text',
                content: "**Income** is the Confounder here. It drives both Education and Health. If we just give a poor kitten a diploma without the income, their health might not improve."
            },
            {
                id: '1.3.8',
                title: "The Case of the Singing Factory",
                type: 'hawthorne-viz',
                backgroundMusic: 'factory-beat',
                content: "Final Case: We played a 'Mouse-Catching Song' in a factory to see if productivity improved. It did! But only while we were standing there with clipboards.",
                skepticalInterruption: {
                    statement: "The song is magic! Play it everywhere!",
                    animation: "jumpy",
                    rebuttal: "No Auntie. They worked hard because we were *watching* them. This is the **Hawthorne Effect** (Observer Bias)."
                }
            },
            {
                id: '1.3.9',
                title: "The Detective's Rule",
                type: 'summary',
                content: "**The Rule**: Whenever you see a correlation, ask: \"Could something else be causing both?\"\n**Identification Strategy**: How we isolate the program's effect from everything else (the confounders).",
                veoPrompt: "A detective cat connecting red strings on a board to solve a mystery, transitioning to a sunny beach scene with ice cream and swimming, then showing a rich cat with a PhD, illustrating complex causality, cinematic style, animated"
            }
        ],
        quiz: [
            {
                id: 'q1.3',
                question: "You notice that cities with more Police also have more Crime. Does this mean Police cause Crime?",
                options: ["Yes, arrest them all!", "No, high-crime cities hire more police (Reverse Causality).", "Maybe, police uniforms are scary."],
                correctIndex: 1,
                explanation: "Correct! It's likely the other way around. Crime causes the city to hire more police. This is Reverse Causality."
            }
        ]
      },
      {
        id: '1.4',
        title: "Feasibility",
        description: "Questions to Consider",
        icon: "🤔",
        type: 'lesson',
        slides: [
            {
                id: '1.4.1',
                title: "The Impact Meow-rathon",
                type: 'text',
                content: "Impact evaluations are like **Meow-rathons**. They require endurance. Before we start running, we must ask: **Should we even do this?**\n\nNot every question needs a rigorous RCT. Here are the **5 Key Questions** to decide.",
            },
            {
                id: '1.4.2',
                title: "1. Are there Open Questions?",
                type: 'text',
                content: "First, check the **Litter-ature Review**. Has this been answered? We don't need to test the obvious.\n\nWe don't need an RCT to know that \"Parachutes save lives when falling from planes\". We need to test things where the answer is unknown.",
            },
             {
                id: '1.4.3',
                title: "Comic: The Obvious Experiment",
                type: 'comic-strip',
                content: "Auntie wants to test gravity.",
                comicData: {
                    panels: [
                        { speaker: "Auntie", text: "I will push this vase off the table to see if it breaks! For Science!", expression: "happy" },
                        { speaker: "Meowsal", text: "Auntie, we have plenty of evidence that gravity exists.", expression: "skeptical" },
                        { speaker: "Auntie", text: "I need a control group! Hand me another vase!", expression: "shocked" }
                    ]
                }
            },
            {
                id: '1.4.4',
                title: "2. Is the Problem the Right Size?",
                type: 'comparison',
                content: "Experimental evaluations can't answer everything. They are bad at Macro questions, but great at Specific Mechanisms.",
                visualData: {
                    comparisonData: {
                        leftTitle: "Too Big (Macro)",
                        leftText: "\"Did foreign aid save the economy of Meowrabia?\"\n(Too many confounders!)",
                        rightTitle: "Just Right (Micro)",
                        rightText: "\"Does giving cash vs. kibble work better for food security?\"\n(Testable!)"
                    }
                }
            },
            {
                id: '1.4.5',
                title: "3. Is the Project Ready?",
                type: 'text',
                content: "**Don't evaluate a hairball.**\n\nIf the project implementation is messy or inconsistent, you aren't testing the *theory*, you are testing the *mess*. Fix the operations first.",
            },
            {
                id: '1.4.6',
                title: "Operational Flow",
                type: 'process-flow-viz',
                content: "If the 'Bank Disbursement' step is broken, an Impact Evaluation on 'Business Starts' will show Zero Impact. But the failure was operational, not theoretical.",
            },
            {
                id: '1.4.7',
                title: "4. Can we make Variants?",
                type: 'counterfactual-diagram',
                content: "The bread and butter of IE is the **Counterfactual**. Can we ethically and practically create a Control Group? Or test Variant A vs Variant B?\n\nIf we must give the program to *everyone* immediately, an RCT is impossible.",
                visualData: { labelA: "Variant A (Standard)", labelB: "Variant B (Enhanced)" }
            },
            {
                id: '1.4.8',
                title: "5. Can we get the Data?",
                type: 'sampling-viz',
                content: "Finally, do we have the budget, access, and equipment? Surveys are expensive. Access to households can be hard.\n\nWithout high-quality data (The Whisker-sharp Data), we have nothing.",
            },
            {
                id: '1.4.9',
                title: "The Feasibility Checklist",
                type: 'feasibility-checklist',
                content: "If you can answer YES to these 5 questions, you are ready for the Meow-rathon!",
                veoPrompt: "A checklist appearing on a screen with 5 green checkmarks, transitioning to a cat in running gear crossing a marathon finish line looking triumphant, animated style, 4k"
            }
        ],
        quiz: [
            {
                id: 'q1.4',
                question: "We want to know if 'Democracy' improves 'Global Happiness'. Should we run an RCT?",
                options: ["Yes, randomize countries!", "No, the question is too big (Macro) and we can't randomize countries.", "Yes, but only in Meowrabia."],
                correctIndex: 1,
                explanation: "Correct. You cannot randomize 'Democracy' across countries. This is a Macro question, not suitable for an experimental impact evaluation."
            }
        ]
      }
    ]
  },
  {
    id: 'level2',
    title: "Level 2: The Logic",
    landmark: "Module 2",
    themeColor: "bg-blue-800",
    bgGradient: "from-blue-50 to-slate-100",
    levels: [
      {
        id: '2.1',
        title: "The Counterfactual Problem",
        description: "Tuna & Human Capital",
        icon: "🏛️",
        type: 'lesson',
        slides: [
          {
            id: '2.1.1',
            title: "Human Capital & Tuna",
            type: 'text',
            content: "We want to improve Human Capital. We give *Free Tuna Lunches* to all kittens. Test scores go up. Success? Not yet. We need to know what would have happened *without* the Tuna."
          },
          {
            id: '2.1.2',
            title: "The Time Machine",
            type: 'counterfactual-slider',
            content: "To know the impact, we must compare the Kitten (With Tuna) vs. **The Same Kitten (Without Tuna)**. This parallel self is the **Counterfactual**. Use the slider below to see the alternate reality.",
            counterfactualSliderData: {
                subjectName: "Kitten #42",
                treatment: "Tuna Lunch",
                outcome: "Test Score"
            }
          },
          {
            id: '2.1.3',
            title: "The History Trap",
            type: 'history-bias-game',
            content: "Since we can't see the parallel universe, we often make bad guesses. One common mistake is comparing Before vs After. Let's play a game to see if you can spot the trap.",
            historyBiasData: {
                graphTitle: "Test Scores: 2022 vs 2023",
                revelation: "It wasn't the Tuna! It rained all year in 2023, so kittens stayed inside and studied more!"
            }
          },
          {
            id: '2.1.4',
            title: "Key Concepts",
            type: 'summary',
            content: "**Counterfactual**: What would have happened without the program. It is the core problem of Impact Evaluation."
          }
        ],
        quiz: [
            {
                id: 'q2.1',
                question: "Why is comparing 'Before vs After' unreliable?",
                options: ["It is too expensive", "External factors change over time", "We don't have historical data", "Tuna spoils quickly"],
                correctIndex: 1,
                explanation: "Correct. Other things happen in the world besides our policy. Comparing 2023 to 2022 ignores weather, economy, and other changes."
            }
        ]
      },
      {
          id: '2.2',
          title: "Selection Bias",
          description: "Participants vs Non-Participants",
          icon: "🐈",
          type: 'lesson',
          slides: [
              {
                  id: '2.2.1',
                  title: "The Recruitment Problem",
                  type: 'selection-bias-interactive',
                  content: "We run a voluntary Job Training program. Who shows up? Let's recruit some volunteers and see if we can find the hidden problem.",
                  selectionBiasData: {
                      scenario: "Job Training Recruitment"
                  }
              },
              {
                  id: '2.2.2',
                  title: "The Bias Revealed",
                  type: 'text',
                  content: "As you saw, the volunteers were already more motivated. If we compare them to the ones who stayed home, we aren't measuring the training. We are measuring their **Motivation**.\n\nThis is **Selection Bias**.",
                  skepticalInterruption: {
                      statement: "But Minister! They volunteered! That means they deserve the credit!",
                      animation: "receipts",
                      rebuttal: "They deserve credit for showing up, Auntie. But we cannot claim our *Training* caused their success if they were already going to succeed."
                  }
              },
              {
                  id: '2.2.3',
                  title: "Key Concepts",
                  type: 'summary',
                  content: "**Selection Bias**: When participants are different from non-participants (e.g., more motivated), comparing them gives wrong results."
              }
          ],
          quiz: [
              {
                  id: 'q2.2',
                  question: "Why can't we just compare volunteers to non-volunteers?",
                  options: ["Volunteers are usually more motivated (Selection Bias)", "Non-volunteers are jealous", "It's illegal", "The sample size was too small"],
                  correctIndex: 0,
                  explanation: "Correct! The 'Selection Bias' means the groups were different to begin with. The 'Effect' you see is just the difference in motivation, not the program."
              }
          ]
      }
    ]
  },
  {
    id: 'level3',
    title: "Level 3: Experimental Methods",
    landmark: "Module 3",
    themeColor: "bg-red-700",
    bgGradient: "from-red-50 to-rose-50",
    levels: [
        {
            id: '3.1',
            title: "Experimental Design",
            description: "What is an RCT?",
            icon: "🧬",
            type: 'lesson',
            slides: [
                {
                    id: '3.1.1',
                    title: "Defining the RCT",
                    type: 'text',
                    content: "An **RCT (Randomized Controlled Trial)** is the most rigorous way to measure causal impact. We take a group of eligible people and use a **Random Process** (coin flip, lottery) to divide them into two groups:\n1. **Treatment Group**: Gets the program.\n2. **Control Group**: Does not; OR when pure control is not feasible, we test different iterations, e.g. -  **Group 1**: Gets Cash + Job Training, **Group 2**: Gets Cash only.",
                    funFact: "RCTs were adapted from medicine to economics in the late 1990s, revolutionizing the field."
                },
                {
                    id: '3.1.2',
                    title: "The Main Component: Random Assignment",
                    type: 'randomization-viz',
                    content: "The core component is **Random Assignment**. It ensures that every participant has an equal chance of being in either group.\n\nThis is distinct from 'Random Sampling'. Random Assignment happens *after* you have your sample, to create the groups.",
                    visualData: {
                        balanceData: {
                            pool: ["🦁","🐱","🦁","🐱","🦁","🐱","🦁","🐱"], // Strong vs Weak cats (8 items for perfect 50/50 split)
                            treatment: [],
                            control: [],
                            stats: { trait: "Lions (Strong)", poolPct: 50, treatPct: 50, ctrlPct: 50 }
                        }
                    },
                },
                {
                    id: '3.1.3',
                    title: "Eliminating the Invisible",
                    type: 'text',
                    content: "Why do we randomize? To kill **Selection Bias**.\n\nIf we let cats *choose* to join, the motivated ones join (Bias). If we *choose* for them, we might pick our favorites (Bias).\n\nA lottery is blind. It ensures the 'Motivated' and 'Lazy' cats are distributed equally between both groups. The groups become **Statistical Twins**.",
                },
                {
                    id: '3.1.4',
                    title: "The Perfect Counterfactual",
                    type: 'counterfactual-diagram',
                    content: "Because the groups are identical at the start, the Control Group becomes a perfect **Counterfactual**.\n\nThey show us exactly what *would have happened* to the Treatment Group if the program didn't exist. We don't need a time machine; we have the Control Group.",
                    visualData: { labelA: "Treatment Group", labelB: "Control Group" }
                },
                {
                    id: '3.1.5',
                    title: "The Hierarchy of Evidence",
                    type: 'comparison',
                    content: "Not all causal evidence is equal. There is a ladder of reliability.",
                    visualData: {
                        comparisonData: {
                            leftTitle: "Usual Methods",
                            leftText: "Method: Compare Participants vs Non-Participants.\n\nProblem: High Selection Bias. Correlation ≠ Causation.",
                            middleTitle: "Quasi-Experimental",
                            middleText: "Method: RDD, DiD (Natural Experiments).\n\nProblem: Better than observational, but relies on assumptions (e.g. Parallel Trends).",
                            rightTitle: "Gold Standard (RCT)",
                            rightText: "Method: Randomized Controlled Trial.\n\nBenefit: Bias is eliminated. High confidence in Causality."
                        }
                    },
                    skepticalInterruption: {
                        statement: "Gold Standard? Sounds expensive! Do we need to buy gold jewelry for the kittens?",
                        animation: "glasses",
                        rebuttal: "No Auntie. It is 'Gold' because it is the most reliable causal evidence. It is the only way to be sure the impact is real."
                    }
                },
                {
                    id: '3.1.6',
                    title: "Key Concepts",
                    type: 'summary',
                    content: "**RCT**: A study using random assignment to create a valid counterfactual.\n**Statistical Twins**: Treatment and Control groups that are identical on average.\n**Gold Standard**: The highest level of causal proof."
                }
            ],
            quiz: [
                {
                    id: 'q3.1',
                    question: "Why is an RCT considered the 'Gold Standard'?",
                    options: ["It costs the most money", "It eliminates Selection Bias through randomization", "It uses shiny equipment", "It is the oldest method"],
                    correctIndex: 1,
                    explanation: "Correct. Randomization is the only way to ensure the groups are comparable. It creates 'Statistical Twins'."
                }
            ]
        },
        {
            id: '3.2',
            title: "The Magic of Balance",
            description: "Ag-Input Subsidy Case",
            icon: "⚖️",
            type: 'lesson',
            slides: [
                {
                    id: '3.2.1',
                    title: "Case Study: Fertilizer Subsidy",
                    type: 'case-visual',
                    content: "We want to help **Small-Scale Low-Income Farmers** with a fertilizer subsidy. We want to know if it increases crop yield.",
                    visualData: { imgA: 'farmer' },
                },
                {
                    id: '3.2.2',
                    title: "Auntie's Proposal",
                    type: 'text',
                    content: "Auntie Meowda suggests we hand-pick the farms.",
                    skepticalInterruption: {
                        statement: "Let's give it to the cats near the river! They are nice! And compare them to the cats on the dry hill!",
                        animation: "finger-wag",
                        rebuttal: "No! The River Cats have better soil. They will produce more *anyway*, even without the subsidy. If we compare them to the Hill Cats, we confuse the 'Soil Effect' with the 'Subsidy Effect'."
                    }
                },
                {
                    id: '3.2.3',
                    title: "The Bad Comparison",
                    type: 'balance-table',
                    content: "Let's look at the data of this unfair comparison. We are comparing **Rich River Farmers** (Control) vs **Poor Hill Farmers** (Treatment).\n\nThe groups are not comparable. The Control group has huge farms to begin with!",
                    visualData: {
                        balanceTable: {
                            title: "Scenario A: Observational Comparison",
                            rows: [
                                { trait: "Farm Size (Ha)", treatmentMean: "0.5", controlMean: "5.0", diff: "-4.5", pValue: "0.001", isBalanced: false },
                                { trait: "Income ($)", treatmentMean: "100", controlMean: "5000", diff: "-4900", pValue: "0.001", isBalanced: false },
                                { trait: "Crop Yield (Kg)", treatmentMean: "500", controlMean: "500", diff: "0", pValue: "1.0", isBalanced: true }
                            ],
                            conclusion: "Result: Yields look equal. You assume the program did nothing. WRONG! The subsidy helped the poor farmers match the rich ones, but bias hid the effect."
                        }
                    }
                },
                {
                    id: '3.2.4',
                    title: "The Lottery Solution",
                    type: 'randomization-viz',
                    content: "Now, we take *only* eligible small farmers and **Randomize** who gets the subsidy. Watch how the lottery creates 'Statistical Twins'.",
                    visualData: {
                         balanceData: {
                            pool: ["🚜","🏙️","🚜","🏙️","🚜","🚜"],
                            treatment: [],
                            control: [],
                            stats: { trait: "Rural (Tractor)", poolPct: 66, treatPct: 66, ctrlPct: 66 }
                        }
                    },
                },
                {
                    id: '3.2.5',
                    title: "The RCT Solution",
                    type: 'balance-table',
                    content: "Because we randomized, the groups are balanced on observable traits (Farm Size) AND unobservable traits (Motivation).",
                    visualData: {
                        balanceTable: {
                            title: "Scenario B: Randomized Experiment",
                            rows: [
                                { trait: "Farm Size (Ha)", treatmentMean: "0.5", controlMean: "0.51", diff: "-0.01", pValue: "0.85", isBalanced: true },
                                { trait: "Income ($)", treatmentMean: "100", controlMean: "102", diff: "-2", pValue: "0.91", isBalanced: true },
                                { trait: "Crop Yield (Kg)", treatmentMean: "500", controlMean: "300", diff: "+200", pValue: "0.01", isBalanced: false }
                            ],
                            conclusion: "Result: Now we see the Treatment group produced 200kg more. The impact is visible because the bias is gone."
                        }
                    }
                },
                {
                    id: '3.2.6',
                    title: "Key Concepts",
                    type: 'summary',
                    content: "**Balance**: When Treatment and Control groups are statistically identical.\n**Selection Bias**: Eliminated by Random Assignment."
                }
            ],
            quiz: [
                {
                    id: 'q3.2',
                    question: "In the Bad Comparison (Scenario A), why did the program look like a failure?",
                    options: ["The fertilizer was bad", "The Control group was naturally richer/more productive, hiding the gain", "The sample size was small", "Math error"],
                    correctIndex: 1,
                    explanation: "Correct! The Control group had an unfair advantage (Selection Bias). They would have produced more anyway, making the program look useless."
                }
            ]
        },
        {
            id: '3.3',
            title: "Sampling vs Assignment",
            description: "Distinct Concepts",
            icon: "📐",
            type: 'lesson',
            slides: [
                {
                    id: '3.3.1',
                    title: "Two Steps to Truth",
                    type: 'text',
                    content: "We use the word 'Random' twice in evaluation, which confuses people. Let's clarify the difference between **Random Sampling** and **Random Assignment**.",
                    funFact: "J-PAL founders Abhijit Banerjee, Esther Duflo, and Michael Kremer won the 2019 Nobel Prize for revolutionizing this experimental approach.",
                    skepticalInterruption: {
                        statement: "It's all the same! Just picking names out of a hat!",
                        animation: "jumpy",
                        rebuttal: "Not quite, Auntie. One is about WHO we study. The other is about WHO gets the pill."
                    }
                },
                {
                    id: '3.3.2',
                    title: "The Case: Class Sizes",
                    type: 'text',
                    content: "Imagine we want to test if **Smaller Class Sizes** improve test scores. We have budget to hire extra teachers for only 100 schools, but there are 1,000 eligible schools in the city. We need to decide who gets the teachers (Treatment) and who we measure against (Control)."
                },
                {
                    id: '3.3.3',
                    title: "Step 1: Random Sampling",
                    type: 'sampling-viz',
                    content: "Sampling answers: **To whom does this apply?** (External Validity).\n\nWe start with all schools in the City. We filter for **Eligible Public Schools**. Then we pick a **Random Sample of 200** to study."
                },
                {
                    id: '3.3.4',
                    title: "Step 2: Random Assignment",
                    type: 'rct-flow-viz',
                    content: "Assignment answers: **Does it work?** (Internal Validity).\n\nWe take our 200 schools and use a lottery. 100 get the 'Small Class' (Treatment) and 100 get 'Regular Class' (Control)."
                },
                {
                    id: '3.3.5',
                    title: "Key Concepts",
                    type: 'summary',
                    content: "**Random Sampling**: Ensures result applies to everyone (External Validity).\n**Random Assignment**: Ensures the result is caused by the program (Internal Validity)."
                }
            ],
            quiz: [
                {
                    id: 'q3.3',
                    question: "Which process ensures our results apply to the whole city?",
                    options: ["Random Assignment", "Random Sampling", "Selection Bias", "Monitoring"],
                    correctIndex: 1,
                    explanation: "Correct. Sampling ensures representativeness (External Validity). Random Assignment ensures causality (Internal Validity)."
                }
            ]
        },
        {
            id: '3.4',
            title: "Variations",
            description: "Cluster, Phase-In & Encouragement",
            icon: "🧪",
            type: 'lesson',
            slides: [
                {
                    id: '3.4.1',
                    title: "The Spillover Problem",
                    type: 'cluster-viz',
                    content: "If we give a 'Health Class' to Student A, they might teach their friend, Student B (Control). Now the Control Group is treated too! The experiment is contaminated.\n\nSolution: **Cluster Randomization**. We randomize entire *Schools*, not students. School A is all Treated. School B is all Control.",
                },
                {
                    id: '3.4.2',
                    title: "The Ethical Wait (Phase-In)",
                    type: 'phase-in-viz',
                    content: "We have budget for 100 villages, but 200 need help. It is unethical to deny help forever. We use a **Phase-In Design**.\n\nGroup A gets it now. Group B gets it later. We measure the impact of the treatment during the gap year.",
                },
                {
                    id: '3.4.3',
                    title: "The 'Voluntary' Problem",
                    type: 'text',
                    content: "We want to test a **Job Training** program. But we cannot force people to take a job class.\n\nSolution: **Encouragement Design**. We randomize a **50% Off Voucher** or a Transport Subsidy.",
                    funFact: "We measure the impact of the 'Voucher' (the Nudge), because that is the only thing we can randomly assign."
                },
                {
                    id: '3.4.4',
                    title: "Auntie's Efficiency Idea",
                    type: 'challenge',
                    content: "Auntie Meowda wants to save money on vouchers.",
                    skepticalInterruption: {
                        statement: "Why give vouchers randomly? Just give them to the smartest kittens! They will use the training best!",
                        animation: "glasses",
                        rebuttal: "That is **Cream Skimming**, Auntie. If we pick the smart ones, we are measuring their Intelligence, not the impact of the Training."
                    },
                    challengeData: {
                        statement: "If we only give vouchers to the 'Smartest' applicants, what bias do we introduce?",
                        options: [
                            { text: "Selection Bias (Cream Skimming)", isCorrect: true, feedback: "Correct! The 'Treated' group is smarter than the general population." },
                            { text: "Spillovers", isCorrect: false, feedback: "No, spillovers are about contamination." }
                        ]
                    }
                },
                {
                    id: '3.4.5',
                    title: "Key Concepts",
                    type: 'summary',
                    content: "**Cluster Randomization**: Randomize groups (Schools) to avoid spillovers.\n**Phase-In**: Controls get treated later (Ethics).\n**Encouragement Design**: Randomize the 'nudge' (Voucher), not the treatment itself."
                }
            ],
            quiz: [
                {
                    id: 'q3.4',
                    question: "When should you use Cluster Randomization (randomizing schools instead of students)?",
                    options: ["When the intervention is expensive", "When there is a risk of Spillovers (Control students learning from Treated students)", "When we have too many students", "When we want to save time"],
                    correctIndex: 1,
                    explanation: "Correct. If treated students talk to control students, the control group gets 'contaminated'. Randomizing by school (Cluster) prevents this mixing."
                }
            ]
        },
        {
            id: '3.5',
            title: "Analysis: Who Counts?",
            description: "Intention to Treat (ITT)",
            icon: "🧮",
            type: 'lesson',
            slides: [
                {
                    id: '3.5.1',
                    title: "Compliance Issues",
                    type: 'text',
                    content: "In the real world, cats don't listen. We assign them to the 'Medicine Group', but some spit out the pill (**Non-Compliers**)."
                },
                {
                    id: '3.5.2',
                    title: "Auntie's Analysis Plan",
                    type: 'text',
                    content: "Auntie wants to ignore the bad kitties.",
                    skepticalInterruption: {
                        statement: "If they didn't take the pill, they are not part of the program! Throw them out!",
                        animation: "receipts",
                        rebuttal: "If we delete them, we break the randomization! Maybe the ones who refused are 'Stubborn Cats'. We need to keep them."
                    }
                },
                {
                    id: '3.5.3',
                    title: "Intention to Treat (ITT)",
                    type: 'itt-viz',
                    content: "We must compare **Everyone Assigned to Treatment** (even if they refused) vs **Everyone Assigned to Control**. This is **Intention to Treat (ITT)**.\n\nIt tells us the impact of the *Policy*, not just the *Pill*.",
                },
                {
                    id: '3.5.4',
                    title: "Key Concepts",
                    type: 'summary',
                    content: "**Non-Compliance**: When participants don't follow the assignment.\n**ITT**: Analyzing groups based on original assignment to preserve balance."
                }
            ],
            quiz: [
                {
                    id: 'q3.5',
                    question: "If a cat in the Treatment group refuses the medicine, what do we do?",
                    options: ["Delete their data", "Move them to Control", "Keep them in the Treatment analysis (ITT)", "Force them to eat it"],
                    correctIndex: 2,
                    explanation: "Correct! ITT preserves the random balance. Deleting them introduces selection bias."
                }
            ]
        },
        {
            id: '3.6',
            title: "Case Example",
            description: "Fast Action for Floods",
            icon: "🌊",
            type: 'lesson',
            slides: [
                {
                    id: '3.6.1',
                    title: "The Challenge: Severe Weather",
                    type: 'flood-problem',
                    content: "Severe weather events (floods) affect **Bangladesh and Nepal** every year. They have devastating consequences for the most vulnerable regions and households.\n\nFamilies lose assets, health, and hope as floodwaters rise.",
                },
                {
                    id: '3.6.2',
                    title: "Innovation: Anticipatory Action",
                    type: 'flood-solution',
                    content: "**Traditional Response**: Wait for the disaster -> Assess Damage -> Respond (1-2 months late).\n\n**Anticipatory Action (Forecast-Based Financing)**: Use advanced science to Predict -> Release Funds -> Act *Before* the disaster hits.\n\nThis is a major shift in humanitarian aid: acting on probability rather than proof of damage.",
                },
                {
                    id: '3.6.3',
                    title: "The Evidence Gap",
                    type: 'flood-gap',
                    content: "Why do we need to test this? It sounds obvious!\n\nBut there are risks:\n1. **False Alarms**: What if we spend money and the flood doesn't happen?\n2. **Targeting Errors**: Is it harder to find the vulnerable *before* they are affected?\n3. **Cost**: Setting up the forecast system is expensive.",
                },
                {
                    id: '3.6.4',
                    title: "Generating Rigorous Evidence",
                    type: 'flood-rct',
                    content: "To prove it works, researchers designed a **Cluster RCT**.\n\n**154 Unions** (local areas) were identified.\n**Treatment**: 77 Unions received cash *4 days before* the flood peak.\n**Control**: 77 Unions received standard relief later.\n\nThe groups were balanced, ensuring any difference was due to the timing of the cash.",
                },
                {
                    id: '3.6.5',
                    title: "The Results",
                    type: 'flood-results',
                    content: "The impact was profound.\n\nAcross Bangladesh and Nepal, anticipatory cash delivered within days of flood onset improved food security (FCS +2.4%, rCSI −6.8%) and mental health (PHQ-4 −0.10 SD, life satisfaction +0.18 SD) relative to post-flood transfer. In Bangladesh, FbAA households also saved more (+3 USD, ~37%) and borrowed less (−9 USD, ~17%) in the short run, likely reducing costly coping strategies and stress.",
                },
                {
                    id: '3.6.6',
                    title: "Scale Up & Reference",
                    type: 'summary',
                    content: "Based on this rigorous evidence, the UN is now scaling up Anticipatory Action protocols in other countries.\n\n**Reference Paper**:\n[World Bank Policy Research Paper: Fast Action for Floods](https://documents.worldbank.org/en/publication/documents-reports/documentdetail/099524110292519772)",
                    veoPrompt: "A documentary style video showing satellite data predicting a flood in Bangladesh, followed by mobile money transfers arriving on phones, and families happily moving their goats to high ground before the water arrives, contrasting with a split screen of traditional delayed relief."
                }
            ],
            quiz: [
                {
                    id: 'q3.6',
                    question: "What was the main benefit of 'Anticipatory Action' found in the Bangladesh study?",
                    options: ["It stopped the rain", "It allowed families to protect assets and eat better during the shock", "It was cheaper to administer", "It predicted the weather perfectly"],
                    correctIndex: 1,
                    explanation: "Correct. By getting cash early, families could prepare (move livestock, buy food stocks) instead of reacting in panic."
                }
            ]
        }
    ]
  },
  {
    id: 'level4',
    title: "Level 4: Real World",
    landmark: "Module 4",
    themeColor: "bg-indigo-800",
    bgGradient: "from-indigo-50 to-slate-50",
    levels: [
        {
            id: '4.1',
            title: "Quasi-Experimental Impact Evaluation Methods",
            description: "Natural Experiments",
            icon: "🔒",
            type: 'lesson',
            locked: true,
            slides: [] // Locked content
        }
    ]
  },
  {
    id: 'level5',
    title: "Level 5: Private Sector",
    landmark: "Module 5",
    themeColor: "bg-purple-800",
    bgGradient: "from-purple-50 to-fuchsia-50",
    levels: [
        {
            id: '5.1',
            title: "A/B Testing: Learning from the Private Sector",
            description: "Facebook, Netflix, Google",
            icon: "🔒",
            type: 'lesson',
            locked: true,
            slides: [] // Locked content
        }
    ]
  },
  {
    id: 'level6',
    title: "Level 6: Government Tools",
    landmark: "Module 6",
    themeColor: "bg-slate-800",
    bgGradient: "from-slate-100 to-gray-200",
    levels: [
        {
            id: '6.1',
            title: "Artificial Intelligence (AI) and Predictive Analytics",
            description: "Modernizing Governance",
            icon: "🔒",
            type: 'lesson',
            locked: true,
            slides: []
        },
        {
            id: '6.2',
            title: "Macro SROI Tool",
            description: "Social Return on Investment",
            icon: "🔒",
            type: 'lesson',
            locked: true,
            slides: []
        },
        {
            id: '6.3',
            title: "BCR (Benefit Cost Ratio)",
            description: "Efficiency Analysis",
            icon: "🔒",
            type: 'lesson',
            locked: true,
            slides: []
        },
        {
            id: '6.4',
            title: "Service Delivery",
            description: "Last Mile Implementation",
            icon: "🔒",
            type: 'lesson',
            locked: true,
            slides: []
        },
        {
            id: '6.5',
            title: "Strategic Competitive Intelligence",
            description: "Global Benchmarking",
            icon: "🔒",
            type: 'lesson',
            locked: true,
            slides: []
        },
        {
            id: '6.6',
            title: "Estimating contribution to GDP",
            description: "Macroeconomic Impact",
            icon: "🔒",
            type: 'lesson',
            locked: true,
            slides: []
        },
        {
            id: '6.7',
            title: "Governance",
            description: "Institutions & Accountability",
            icon: "🔒",
            type: 'lesson',
            locked: true,
            slides: []
        }
    ]
  }
];

export const ACADEMY_MODULES = {
    en: MODULES_EN,
    ar: MODULES_EN, // Force English for reliability as requested
    fr: MODULES_EN  // Force English for reliability as requested
};