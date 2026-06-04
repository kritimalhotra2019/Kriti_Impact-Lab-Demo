
export type ViewState = 'landing' | 'login' | 'avatar-selection' | 'intro' | 'dashboard' | 'lesson' | 'quiz' | 'completed' | 'leaderboard';

export type Language = 'en' | 'ar' | 'fr';

export interface AvatarProfile {
  id: string;
  name: string; // Pun name
  realName: string; // Real economist name
  origin: string; // Where they are from
  image: string; // Emoji fallback
  avatarPrompt: string; // Prompt for AI generation
  description: string;
  famousWork: string;
  award: string;
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  avatar: string;
  isUser?: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string; // Explanation for why the answer is correct/incorrect
}

export interface CaseStudy {
    id: string;
    title: string;
    location: string;
    partners: string; // e.g. "WFP, World Bank"
    tags: string[];
    context: string;
    intervention: string;
    design: string; // The RCT setup
    results: string;
    policyInfluence: string; // How it scaled
}

export interface SectorData {
    id: string;
    name: string;
    icon: string;
    color: string; // Tailwind class like 'bg-emerald-500'
    studies: CaseStudy[];
}

export interface SlideContent {
  id: string;
  title: string;
  content: string; // Markdown supported (**bold**)
  type: 'text' | 'comparison' | 'case-study' | 'strategic-funnel' | 'challenge' | 'matching-game' | 'rdd-chart' | 'did-chart' | 'counterfactual-diagram' | 'selection-bias-diagram' | 'randomization-viz' | 'nutrition-viz' | 'summary' | 'balance-table' | 'csp-viz' | 'phase-in-viz' | 'itt-viz' | 'motivated-mouser-viz' | 'case-visual' | 'sampling-viz' | 'rct-flow-viz' | 'impact-stat-viz' | 'correlation-viz' | 'confounder-viz' | 'hawthorne-viz' | 'comic-strip' | 'process-flow-viz' | 'meowcro-viz' | 'feasibility-checklist' | 'selection-bias-interactive' | 'counterfactual-slider' | 'history-bias-game' | 'cluster-viz' | 'flood-problem' | 'flood-solution' | 'flood-gap' | 'flood-rct' | 'flood-results' | 'sector-explorer';
  funFact?: string; 
  backgroundMusic?: 'factory-beat';
  
  // Methodological Rigor
  requirements?: string[]; 
  limitations?: string[]; 
  
  // Veo Integration (Video)
  veoPrompt?: string; 
  
  // Nano Banana Integration (Image)
  illustrationPrompt?: string;

  // Auntie Meowda's Skepticism
  skepticalInterruption?: {
    statement: string;
    animation: 'shake' | 'tap' | 'glasses' | 'finger-wag' | 'jumpy' | 'receipts' | 'confused';
    rebuttal: string; // How MeowBS responds
  };

  // Sector Explorer Data for Level 3.6
  sectorData?: {
      sectors: SectorData[];
  };

  visualData?: {
    labelA?: string;
    labelB?: string;
    valueA?: number;
    valueB?: number;
    imgA?: string; 
    imgB?: string;
    
    // For Funnel
    funnelData?: {
        top: string;
        middle: string;
        bottom: string;
    };

    // For Comparisons
    comparisonData?: {
        leftTitle: string;
        leftText: string;
        middleTitle?: string;
        middleText?: string;
        rightTitle: string;
        rightText: string;
    };

    // For DiD
    trendData?: { t1: number; t2: number; c1: number; c2: number; t2_counterfactual: number };
    
    // For Randomization Balance Viz
    balanceData?: {
        pool: string[]; 
        treatment: string[]; 
        control: string[]; 
        stats: { trait: string; poolPct: number; treatPct: number; ctrlPct: number }; 
    };

    // For Scientific Balance Table
    balanceTable?: {
        title: string;
        rows: BalanceRow[];
        conclusion: string;
    };
    
    // For Impact Stat
    impactStat?: {
        mainValue: string;
        label: string;
        subtext: string;
        color: string;
    };
  };

  // Interactive Level 2 Data Structures
  selectionBiasData?: {
      scenario: string; // e.g. "Job Training Recruitment"
  };

  counterfactualSliderData?: {
      subjectName: string;
      treatment: string;
      outcome: string;
  };

  historyBiasData?: {
      graphTitle: string;
      revelation: string;
  };

  matchingData?: {
      pairs: MatchingPair[];
  };

  challengeData?: {
    statement: string;
    options: { text: string; isCorrect: boolean; feedback: string }[];
  };

  comicData?: {
      panels: ComicPanel[];
  };
}

export interface ComicPanel {
    speaker: 'Meowsal' | 'Auntie';
    text: string;
    expression: 'idle' | 'happy' | 'skeptical' | 'talking' | 'shocked' | 'confused' | 'smug' | 'glasses';
}

export interface MatchingPair {
  id: string;
  left: string; 
  right: string; 
}

export interface BalanceRow {
  trait: string; 
  treatmentMean: string; 
  controlMean: string; 
  diff: string; 
  pValue: string; 
  isBalanced: boolean;
}

export interface LevelData {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: 'lesson' | 'quiz';
  slides: SlideContent[];
  quiz?: QuizQuestion[]; // End of lesson quiz
  stars?: number; // 0-3
  locked?: boolean;
}

export interface ChapterData {
  id: string;
  title: string;
  landmark: string; // Landmark name (e.g., Level 1)
  themeColor: string; // Tailwind class
  bgGradient: string; // For the section background
  levels: LevelData[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
