export type GlyphKey =
  | "sparkles"
  | "scale"
  | "presentation"
  | "shield"
  | "activity"
  | "scan"
  | "file"
  | "sprout"
  | "book"
  | "calendar"
  | "store"
  | "heart"
  | "voice";

export type ArchitectureStep = {
  label: string;
  note: string;
};

export type CaseStudy = {
  problem: string;
  approach: string[];
  architecture: ArchitectureStep[];
  contribution: string[];
  results: string[];
};

export type Project = {
  id: string;
  number: string;
  title: string;
  kicker: string;
  date: string;
  year: string;
  url: string;
  liveUrl?: string;
  description: string;
  highlights: string[];
  stack: string[];
  metric: string;
  glyph: GlyphKey;
  cover?: number;
  featured: boolean;
  note?: string;
  caseStudy?: CaseStudy;
};

export type SkillGroup = {
  id: string;
  title: string;
  kicker: string;
  description: string;
  items: string[];
  projects: string[];
  accent: "lavender" | "terracotta" | "teal";
};

export type Milestone = {
  year: string;
  title: string;
  org: string;
  body: string;
  tags: string[];
  accent: "lavender" | "terracotta" | "teal";
};

export const PROFILE = {
  name: "Ayushi Kashyap",
  firstName: "Ayushi",
  role: "AI/ML engineer",
  tagline:
    "I build AI systems that make it out of the notebook — grounded RAG, computer vision, and interfaces that people can actually use.",
  location: "Bengaluru, India",
  email: "toayushikashyap@gmail.com",
  phoneDisplay: "+91 7858849788",
  phoneTel: "+917858849788",
  github: "https://github.com/ayushikashyap1207",
  linkedin: "https://www.linkedin.com/in/ayushi1207/",
  resume: "/Ayushi-Kashyap-Resume.pdf",
  site: "https://portfolio-omega-dusky-mvlffisqcu.vercel.app/",
  availability: "Open to 2027 new-grad AI/ML roles",
  college: "VIT Bhopal",
  degree: "B.Tech CSE · AI & ML",
  graduation: "2027",
  cgpa: "8.7",
  interests: ["applied ML", "RAG systems", "computer vision", "interfaces", "side projects"],
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "toolkit", label: "Toolkit" },
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
];

export const STATS = [
  { value: "18", label: "public repositories" },
  { value: "12", label: "projects in the log" },
  { value: "08", label: "certifications" },
  { value: "8.7", label: "CGPA / 10" },
];

export const FACTS = [
  { label: "Based in", value: "Bengaluru, India" },
  { label: "Education", value: "VIT Bhopal" },
  { label: "Degree", value: "B.Tech CSE · AI & ML" },
  { label: "Graduation", value: "2027" },
  { label: "CGPA", value: "8.7 / 10" },
  { label: "Currently", value: "Building AI systems" },
];

export const TECH_LABELS: Record<string, string> = {
  python: "Python",
  java: "Java",
  javascript: "JavaScript",
  typescript: "TypeScript",
  sql: "SQL",
  c: "C",
  pytorch: "PyTorch",
  tensorflow: "TensorFlow",
  scikitlearn: "scikit-learn",
  xgboost: "XGBoost",
  catboost: "CatBoost",
  pandas: "Pandas",
  numpy: "NumPy",
  opencv: "OpenCV",
  llama: "Llama 3.1",
  langchain: "LangChain",
  chromadb: "ChromaDB",
  openai: "OpenAI",
  groq: "Groq",
  huggingface: "Hugging Face",
  gradio: "Gradio",
  ollama: "Ollama",
  fastapi: "FastAPI",
  flask: "Flask",
  nodedotjs: "Node.js",
  express: "Express",
  react: "React",
  nextdotjs: "Next.js",
  tailwindcss: "Tailwind CSS",
  vite: "Vite",
  postgresql: "PostgreSQL",
  mysql: "MySQL",
  mongodb: "MongoDB",
  redis: "Redis",
  apachekafka: "Kafka",
  docker: "Docker",
  supabase: "Supabase",
  git: "Git / GitHub",
  mediapipe: "MediaPipe",
  tesseract: "Tesseract",
  gtts: "gTTS",
  openweathermap: "OpenWeather",
  html5: "HTML5",
  css: "CSS3",
  pytest: "pytest",
  aws: "AWS",
  langsmith: "LangSmith",
  timescaledb: "TimescaleDB",
  whisper: "Whisper",
  githubactions: "GitHub Actions",
  mlflow: "MLflow",
  prefect: "Prefect",
  pydantic: "Pydantic",
  tanstackstart: "TanStack Start",
  sqlalchemy: "SQLAlchemy",
  sqlite: "SQLite",
  turso: "Turso / libSQL",
  vercel: "Vercel",
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    kicker: "The grammar of everything",
    description:
      "Python is home. Java, TypeScript, SQL, and C are the tools I reach for when the problem changes shape.",
    items: ["python", "java", "javascript", "typescript", "sql", "c"],
    projects: ["ledgermind", "presentiq", "nyaya-v2", "anomaly", "plusone", "voiceguard"],
    accent: "lavender",
  },
  {
    id: "machine-learning",
    title: "Machine learning",
    kicker: "Models that earn their keep",
    description:
      "I care about the model that survives contact with messy data — the evaluation, the failure cases, and the number I can defend.",
    items: [
      "pytorch",
      "tensorflow",
      "scikitlearn",
      "xgboost",
      "catboost",
      "pandas",
      "numpy",
      "opencv",
    ],
    projects: ["anomaly", "intentflow", "crop", "plusone"],
    accent: "terracotta",
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    kicker: "Grounded, cited, useful",
    description:
      "RAG systems that show their sources, local models that keep costs at zero, and prompts treated as part of the product.",
    items: [
      "llama",
      "langchain",
      "chromadb",
      "openai",
      "groq",
      "huggingface",
      "gradio",
      "ollama",
      "langsmith",
      "whisper",
    ],
    projects: ["ledgermind", "nyaya-v2", "presentiq", "intentflow", "plusone"],
    accent: "teal",
  },
  {
    id: "backend-web",
    title: "Backend & web",
    kicker: "The part people touch",
    description:
      "A model is only half the system. I build the API, the interface, and the small interaction details that make it usable.",
    items: [
      "fastapi",
      "flask",
      "nodedotjs",
      "express",
      "react",
      "nextdotjs",
      "tailwindcss",
      "vite",
      "pydantic",
    ],
    projects: ["ledgermind", "presentiq", "intentflow", "eventhub", "plusone", "voiceguard"],
    accent: "lavender",
  },
  {
    id: "data-infrastructure",
    title: "Data & MLOps",
    kicker: "Boring where it counts",
    description:
      "Storage, streams, containers, and traces — plus the cloud and MLOps layer that decides whether a demo becomes a system.",
    items: [
      "postgresql",
      "mysql",
      "mongodb",
      "redis",
      "apachekafka",
      "timescaledb",
      "docker",
      "aws",
      "githubactions",
      "mlflow",
      "prefect",
      "supabase",
      "git",
    ],
    projects: ["ledgermind", "anomaly", "intentflow", "bookstore", "plusone", "voiceguard"],
    accent: "terracotta",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "ledgermind",
    number: "01",
    title: "LedgerMind",
    kicker: "Grounded finance AI",
    date: "SEP 2026",
    year: "2026",
    url: "https://github.com/ayushikashyap1207/ledgermind",
    description:
      "A hybrid financial agent that routes each question to RAG, safe text-to-SQL, or both — then returns one answer with every claim cited back to a document chunk or query.",
    highlights: [
      "Read-only, allowlisted SQL is validated before it can ever execute.",
      "Pluggable LLM providers: OpenAI, Anthropic, and Groq behind one interface.",
      "FastAPI, ChromaDB, and PostgreSQL, fully dockerized and traced with LangSmith.",
    ],
    stack: [
      "python",
      "fastapi",
      "langchain",
      "chromadb",
      "postgresql",
      "docker",
      "openai",
      "aws",
      "langsmith",
    ],
    metric: "Every answer cited",
    glyph: "sparkles",
    cover: 0,
    featured: true,
    caseStudy: {
      problem:
        "Finance teams need answers they can audit. A fluent LLM answer without a source is worse than no answer at all.",
      approach: [
        "Classify each question and route it to document RAG, safe text-to-SQL, or both.",
        "Validate every SQL query against a read-only allowlist before execution.",
        "Attach a citation — a document chunk or query result — to every claim in the final answer.",
      ],
      architecture: [
        { label: "Interface", note: "React" },
        { label: "API", note: "FastAPI" },
        { label: "Orchestration", note: "LangChain" },
        { label: "Retrieval", note: "ChromaDB" },
        { label: "Warehouse", note: "PostgreSQL" },
      ],
      contribution: [
        "Owned the routing contract and the citation model.",
        "Built the retrieval layer and the SQL validation path.",
        "Dockerised the stack and added LangSmith traces.",
      ],
      results: [
        "93.3% faithfulness on a 30-question LangSmith evaluation.",
        "Every answer is source-backed.",
        "Pluggable OpenAI, Anthropic, and Groq providers behind one interface.",
        "Read-only SQL can be inspected before it ever runs.",
      ],
    },
  },
  {
    id: "nyaya-v2",
    number: "02",
    title: "Nyaya Mitra v2",
    kicker: "Legal access for rural India",
    date: "NOV 2026",
    year: "2026",
    url: "https://github.com/ayushikashyap1207/Nyaya-Mitra-v2",
    description:
      "Upload a PDF or a phone photo of a legal notice; get a plain-language case summary, every deadline, cited IPC/CrPC context, and an audio version in four languages.",
    highlights: [
      "OCR fallback chain: Tesseract → macOS Vision → EasyOCR.",
      "Local Llama 3.1 through Ollama, with a cited legal RAG layer.",
      "Mobile-first Gradio UI and gTTS audio in Hindi, Marathi, Tamil, and Telugu.",
    ],
    stack: ["python", "gradio", "llama", "ollama", "chromadb", "tesseract", "gtts"],
    metric: "4+ languages · ₹0 to run",
    glyph: "scale",
    cover: 1,
    featured: true,
    caseStudy: {
      problem:
        "Legal notices are dense, English-first, and often arrive as a phone photo. For rural users, the first barrier is simply legibility.",
      approach: [
        "Build an OCR fallback chain: Tesseract → macOS Vision → EasyOCR.",
        "Run local Llama 3.1 through Ollama with a cited legal RAG layer.",
        "Return a plain-language summary, deadlines, context, and gTTS audio in four languages.",
      ],
      architecture: [
        { label: "Interface", note: "Gradio" },
        { label: "OCR", note: "Tesseract → Vision → EasyOCR" },
        { label: "Legal RAG", note: "ChromaDB" },
        { label: "Model", note: "Llama 3.1 · Ollama" },
        { label: "Audio", note: "gTTS" },
      ],
      contribution: [
        "Designed the document-to-audio flow.",
        "Built the OCR fallback and citation layer.",
        "Shaped a mobile-first interface for first-time users.",
      ],
      results: [
        "100% classification accuracy across five legal document types.",
        "Four Indian languages supported.",
        "Zero inference cost with local models.",
        "One upload produces summary, deadlines, context, and audio.",
      ],
    },
  },
  {
    id: "presentiq",
    number: "03",
    title: "PresentIQ",
    kicker: "Roleplay practice for workplace comms",
    date: "DEC 2026",
    year: "2026",
    url: "https://github.com/ayushikashyap1207/presentIQ",
    liveUrl: "https://presentiq-web.onrender.com/",
    description:
      "Hold a turn-by-turn roleplay with a tough interviewer, skeptical client, or teammate — then get rubric-scored content feedback with transcript evidence, delivery signals, and a grounded coach.",
    highlights: [
      "Three personas with goals, opening questions, four-turn limits, and rubrics.",
      "Content judge plus faster-whisper, librosa, and on-device MediaPipe delivery signals in one report.",
      "Grounded coach chat cites turn, timestamp, and quote — and rejects citations the transcript doesn't support.",
    ],
    stack: [
      "react",
      "typescript",
      "tanstackstart",
      "tailwindcss",
      "python",
      "fastapi",
      "sqlalchemy",
      "whisper",
      "mediapipe",
      "groq",
    ],
    metric: "Rubric + evidence per turn",
    glyph: "presentation",
    cover: 2,
    featured: true,
    caseStudy: {
      problem:
        "Workplace conversations are hard to rehearse. “Be more confident” is not a usable instruction — and a generic presentation coach doesn't prepare you for a skeptical client or a tough interview.",
      approach: [
        "Run a turn-by-turn roleplay with three personas, each with a goal, a four-turn limit, and a rubric.",
        "Score delivery — WPM, fillers, pauses, eye contact, posture, head stability — alongside rubric-scored content with transcript evidence.",
        "Add a grounded coach chat that cites turn index, timestamp, and quote; reject any citation the transcript doesn't support.",
      ],
      architecture: [
        { label: "Interface", note: "React 19 + TanStack Start" },
        { label: "API", note: "FastAPI + SQLAlchemy" },
        { label: "Speech", note: "faster-whisper + librosa" },
        { label: "Vision", note: "MediaPipe Face + Pose" },
        { label: "LLM", note: "Groq / OpenAI + rubric fallback" },
      ],
      contribution: [
        "Built the roleplay loop, persona contracts, and session progression.",
        "Added rubric scoring with verbatim-quote validation and deterministic fallbacks.",
        "Implemented grounded coach chat, per-user isolation, and session reports.",
      ],
      results: [
        "Three personas with rubric-scored content and delivery in one report.",
        "Invalid LLM citations are rejected; evidence is checked against the transcript.",
        "Private, account-scoped sessions, reports, and chat history.",
      ],
    },
  },
  {
    id: "anomaly",
    number: "04",
    title: "Behavioural Anomaly Detection",
    kicker: "Cybersecurity ML",
    date: "AUG 2026",
    year: "2026",
    url: "https://github.com/ayushikashyap1207/honeywell2",
    description:
      "Models normal behaviour per user, service account, and edge device — then fuses two detectors to flag, classify, and explain sessions that break the pattern.",
    highlights: [
      "Isolation Forest for cold-start entities; LSTM autoencoder once history exists.",
      "Classifies six attack types and explains alerts with feature-level z-scores.",
      "Kafka + Redis streaming powers a live React dashboard.",
    ],
    stack: [
      "python",
      "pytorch",
      "scikitlearn",
      "apachekafka",
      "redis",
      "fastapi",
      "postgresql",
      "timescaledb",
      "react",
    ],
    metric: "87.3% precision @ top-1%",
    glyph: "shield",
    cover: 3,
    featured: true,
    caseStudy: {
      problem:
        "A security alert is only useful if an analyst can understand why it fired.",
      approach: [
        "Model normal behaviour per user, service account, and edge device.",
        "Use Isolation Forest for cold-start entities and an LSTM autoencoder once history exists.",
        "Fuse the detectors, classify six attack types, and explain alerts with feature-level z-scores.",
      ],
      architecture: [
        { label: "Stream", note: "Kafka" },
        { label: "Features", note: "Redis" },
        { label: "Detectors", note: "Isolation Forest + LSTM AE" },
        { label: "API", note: "FastAPI" },
        { label: "Dashboard", note: "React" },
      ],
      contribution: [
        "Built the detector ensemble and fusion logic.",
        "Added alert explanations and attack classification.",
        "Connected the streaming dashboard.",
      ],
      results: [
        "87.3% precision at top-1% on 18,600+ sessions.",
        "Six attack classes classified.",
        "Explainable alerts instead of black-box scores.",
      ],
    },
  },
  {
    id: "intentflow",
    number: "05",
    title: "IntentFlow",
    kicker: "Clinical rehab AI",
    date: "JUN 2026",
    year: "2026",
    url: "https://github.com/ayushikashyap1207/IntentFlow",
    description:
      "A physiotherapy assistant that watches exercise video, extracts clinical joint angles with MediaPipe, classifies eight movements, and writes a session report.",
    highlights: [
      "MediaPipe landmarks → 3D joint angles for eight rehab movements.",
      "TFLite classifier, patient/session records, and downloadable reports.",
      "Groq writes plain-language clinical summaries over the metrics.",
    ],
    stack: [
      "nextdotjs",
      "typescript",
      "fastapi",
      "tensorflow",
      "mediapipe",
      "opencv",
      "supabase",
      "groq",
    ],
    metric: "8 rehab movements",
    glyph: "activity",
    cover: 4,
    featured: true,
    caseStudy: {
      problem:
        "Physiotherapy exercises happen at home, without a clinician watching form or progress.",
      approach: [
        "Turn MediaPipe landmarks into 3D joint angles for eight rehab movements.",
        "Use a TFLite classifier for movement quality and store patient/session records.",
        "Ask Groq for plain-language clinical summaries over the metrics.",
      ],
      architecture: [
        { label: "Interface", note: "Next.js + TypeScript" },
        { label: "API", note: "FastAPI" },
        { label: "Vision", note: "MediaPipe + OpenCV" },
        { label: "Classifier", note: "TFLite" },
        { label: "Records", note: "Supabase" },
      ],
      contribution: [
        "Built the landmark-to-angle pipeline.",
        "Trained and integrated the movement classifier.",
        "Designed the session report flow.",
      ],
      results: [
        "Eight rehab movements recognised.",
        "Downloadable session reports.",
        "Clinical summaries in plain language.",
      ],
    },
  },
  {
    id: "plusone",
    number: "06",
    title: "PlusOne",
    kicker: "Plan-first dating with a safety gate",
    date: "DEC 2026",
    year: "2026",
    url: "https://github.com/ayushikashyap1207/plusone",
    liveUrl: "https://plusone-taupe-seven.vercel.app/",
    description:
      "Plan-first dating for early-career people in a new city: match over a real plan — pottery, a food walk, a comedy open mic — then pass a server-enforced safety gate before the first date.",
    highlights: [
      "A full two-user loop: plan → request → accept → chat → safety gate → confirmed date → check-in → feedback → admin review.",
      "Server-enforced gate: both people verified, public venue, guardian added, and mutual confirmation.",
      "Plan Copilot, the Same Page game, copyable guardian link, and a trust desk for moderation.",
    ],
    stack: [
      "nextdotjs",
      "react",
      "typescript",
      "tailwindcss",
      "turso",
      "python",
      "fastapi",
      "vercel",
    ],
    metric: "Safety gate before date one",
    glyph: "heart",
    cover: 6,
    featured: true,
    caseStudy: {
      problem:
        "Dating apps optimize for more swiping, not for actually meeting someone. Early-career people new to a city need a low-pressure reason to show up — and a safety net before a first date.",
      approach: [
        "Start with a real plan — a pottery class, food walk, or comedy open mic — and match around shared plans.",
        "Add Plan Copilot, the Same Page game, requests, chat, guardian links, check-ins, and private post-date feedback.",
        "Enforce the safety gate in server logic: both verified, public venue, guardian added, and mutual confirmation.",
      ],
      architecture: [
        { label: "Interface", note: "Next.js 15 + React 19" },
        { label: "Data", note: "Turso / libSQL" },
        { label: "AI service", note: "FastAPI + BM25 + BGE + RRF" },
        { label: "Safety", note: "Server-enforced gate + guardian token" },
        { label: "Deploy", note: "Vercel" },
      ],
      contribution: [
        "Built the two-user demo loop from signup through post-date feedback and admin review.",
        "Implemented Plan Copilot and the AI planning and safety service.",
        "Added the safety gate, guardian link, check-ins, and trust desk.",
      ],
      results: [
        "A clean seeded demo with Aarav, Meera, and an admin account.",
        "Safety gate enforced in server logic, not only in the UI.",
        "Plan Copilot falls back safely when no LLM key is configured.",
      ],
    },
  },
  {
    id: "voiceguard",
    number: "07",
    title: "VoiceGuard",
    kicker: "AI voice-agent safety auditor",
    date: "DEC 2026",
    year: "2026",
    url: "https://github.com/ayushikashyap1207/yubi-challenge-p4",
    description:
      "Built for Yubi's Engineering Campus Challenge, VoiceGuard audits autonomous voice-agent call logs against policy-as-code and emits PASS, VIOLATION, or UNCERTAIN verdicts with an append-only, hash-chained ledger.",
    highlights: [
      "Eight policies across temporal rules, cross-call windows, and content — each with a hash-versioned policy pack.",
      "Deterministic tier-1 rules and temporal FSMs on every call, plus a transparent lexicon baseline for tier-2 content.",
      "Idempotent SQLite verdicts, replay/conflict handling, Wilson confidence intervals, and a static HTML report.",
    ],
    stack: ["python", "pydantic", "sqlite", "docker", "pytest"],
    metric: "1,000 calls audited in ~6s",
    glyph: "voice",
    cover: 7,
    featured: true,
    caseStudy: {
      problem:
        "Autonomous voice agents can make the wrong promise, skip a disclosure, ignore a do-not-call request, or ask for account details before verification — at a scale no human team can review by hand.",
      approach: [
        "Treat policies as code and compile them into a hash-versioned pack.",
        "Run deterministic rules, temporal FSMs, and cross-call windows on every call; add a transparent content-lexicon baseline.",
        "Persist idempotent verdicts in SQLite, chain them in an append-only audit ledger, and report with Wilson confidence intervals.",
      ],
      architecture: [
        { label: "Input", note: "JSONL call records" },
        { label: "Policies", note: "YAML → hash-versioned pack" },
        { label: "Checks", note: "Temporal + cross-call + content" },
        { label: "Store", note: "SQLite + hash chain" },
        { label: "Output", note: "HTML report + metrics" },
      ],
      contribution: [
        "Built the policy compiler, normalizer, and rule/monitor pipeline.",
        "Added idempotency, replay/conflict handling, and the append-only audit hash chain.",
        "Wrote the synthetic call generator, statistical report, and tests.",
      ],
      results: [
        "1,000-call demo completes end-to-end in about 6 seconds with Docker.",
        "Eight policies across temporal, cross-call, and content checks.",
        "Every verdict records its policy hash; the audit chain can be verified.",
      ],
    },
  },
  {
    id: "nyaya-v1",
    number: "08",
    title: "NYAYA-MITRA",
    kicker: "The original legal-tech build",
    date: "FEB 2026",
    year: "2026",
    url: "https://github.com/ayushikashyap1207/NYAYA-MITRA",
    description:
      "The first open-source legal-document simplifier: OCR, translation, text-to-speech, and legal Q&A in a React + Node interface.",
    highlights: [],
    stack: [
      "react",
      "vite",
      "tailwindcss",
      "nodedotjs",
      "express",
      "tesseract",
      "javascript",
    ],
    metric: "5 stars on GitHub",
    glyph: "file",
    cover: 0,
    featured: false,
    note: "5 stars on GitHub",
  },
  {
    id: "crop",
    number: "09",
    title: "Crop Recommendation System",
    kicker: "Full-stack agriculture ML",
    date: "MAR 2025",
    year: "2025",
    url: "https://github.com/ayushikashyap1207/crop-recommendation-system",
    description:
      "A three-tier crop advisor that pairs soil chemistry with live weather data; built with a six-person team for VIT Bhopal's Project Exhibition.",
    highlights: [],
    stack: [
      "python",
      "scikitlearn",
      "flask",
      "nodedotjs",
      "express",
      "mongodb",
      "openweathermap",
    ],
    metric: "90%+ accuracy",
    glyph: "sprout",
    cover: 1,
    featured: false,
    note: "Team of six · 90%+ accuracy",
  },
  {
    id: "bookrec",
    number: "10",
    title: "Book Recommendation System",
    kicker: "Collaborative filtering",
    date: "FEB 2025",
    year: "2025",
    url: "https://github.com/ayushikashyap1207/book_recommend_system",
    description:
      "A collaborative-filtering recommender with popularity charts and item-to-item similarity, served through a small Flask app.",
    highlights: [],
    stack: ["python", "flask", "pandas", "numpy"],
    metric: "Item-to-item similarity",
    glyph: "book",
    cover: 2,
    featured: false,
  },
  {
    id: "eventhub",
    number: "11",
    title: "EventHub India",
    kicker: "Responsive event discovery",
    date: "APR 2025",
    year: "2025",
    url: "https://github.com/ayushikashyap1207/FES-NECT",
    description:
      "A responsive event-discovery front end for India — city search, category filters, and editorial event cards.",
    highlights: [],
    stack: ["html5", "css", "javascript"],
    metric: "FES-NECT",
    glyph: "calendar",
    cover: 3,
    featured: false,
    note: "FES-NECT",
  },
  {
    id: "bookstore",
    number: "12",
    title: "Book Store Management",
    kicker: "Inventory & ordering",
    date: "JAN 2024",
    year: "2024",
    url: "https://github.com/ayushikashyap1207/book-store-management",
    description:
      "A Python + MySQL storefront with accounts, inventory search, and order placement.",
    highlights: [],
    stack: ["python", "mysql"],
    metric: "Accounts · inventory · orders",
    glyph: "store",
    cover: 4,
    featured: false,
  },
];

export const CERTS = [
  {
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    date: "OCT 2026",
  },
  {
    title: "Data Labeling Job Simulation",
    issuer: "Forage",
    date: "JUL 2026",
    url: "https://theforage.com/completion-certificates/HgpPSsyQpzob6HEh9/Fnbjyox4Y4SciuEGF_HgpPSsyQpzob6HEh9_seySRvsLr59NaLJQ9_1783146875145_completion_certificate.pdf",
  },
  {
    title: "Introduction to Internet of Things",
    issuer: "NPTEL",
    date: "MAY 2026",
  },
  {
    title: "Computer Vision",
    issuer: "Vityarthi",
    date: "MAR 2026",
    url: "https://vityarthi.com/certificate/RhEJi8yONPcg",
  },
  {
    title: "Applied Machine Learning in Python",
    issuer: "University of Michigan · Coursera",
    date: "DEC 2025",
    url: "https://coursera.org/share/b02f0064747ad5e9583a9475e19970c1",
  },
  {
    title: "Graphs Camp",
    issuer: "AlgoUniversity",
    date: "JUN 2025",
  },
  {
    title: "Cloud Computing",
    issuer: "NPTEL",
    date: "MAY 2025",
  },
  {
    title: "Data Structures and Analysis",
    issuer: "Apna College",
    date: "AUG 2023",
  },
];

export const EDUCATION = {
  school: "Vellore Institute of Technology, Bhopal",
  degree: "B.Tech Computer Science",
  specialization: "AI & ML specialization",
  years: "2023 — 2027",
  cgpa: "8.7",
  coursework: ["Machine Learning", "Deep Learning", "NLP", "DBMS", "DSA"],
  schoolHistory: [
    { name: "Kendriya Vidyalaya, Katihar", detail: "XII · CBSE · 84.6%", year: "2022" },
    { name: "Scottish Public School, Katihar", detail: "X · CBSE · 92.4%", year: "2020" },
  ],
};

export const MILESTONES: Milestone[] = [
  {
    year: "2027",
    title: "Graduating into AI",
    org: "VIT Bhopal · B.Tech CSE (AI & ML)",
    body: "Expected graduation with a CGPA of 8.7/10. Looking for a 2027 new-grad AI/ML role where I can own a system from the model to the interface.",
    tags: ["8.7 CGPA", "new-grad", "AI/ML"],
    accent: "lavender",
  },
  {
    year: "2026",
    title: "Python developer at Mymegaminds",
    org: "Mymegaminds · Remote · May–Jun 2026",
    body: "Built Flask REST API endpoints for a platform serving 2,000+ monthly users, cut MySQL query time by 25%, automated weekly reporting, and wrote 15+ pytest tests.",
    tags: ["Flask", "MySQL", "pytest"],
    accent: "teal",
  },
  {
    year: "2026",
    title: "Seven systems, one build log",
    org: "LedgerMind · Nyaya Mitra · PresentIQ · PlusOne · VoiceGuard · Anomaly · IntentFlow",
    body: "A year of shipping grounded LLM systems, plan-first dating with a safety gate, voice-agent safety audits, computer vision, and streaming ML — plus new certifications in ML, IoT, computer vision, and data labeling.",
    tags: ["RAG", "computer vision", "streaming ML"],
    accent: "terracotta",
  },
  {
    year: "2025",
    title: "From notebooks to products",
    org: "Crop Recommendation · Book Recommender · EventHub",
    body: "Built full-stack ML products with real users in mind, including a six-person crop advisor that reached 90%+ accuracy and a responsive event-discovery front end.",
    tags: ["full-stack", "team of six", "90%+"],
    accent: "teal",
  },
  {
    year: "2024",
    title: "Foundations",
    org: "Book Store Management · DSA",
    body: "First proper full-stack build with Python and MySQL, alongside data structures and algorithms — the year the debugging habit stuck.",
    tags: ["Python", "MySQL", "DSA"],
    accent: "lavender",
  },
  {
    year: "2023",
    title: "The start",
    org: "VIT Bhopal",
    body: "Moved to Bhopal to study computer science with a specialization in AI & ML. Started collecting side projects almost immediately.",
    tags: ["VIT Bhopal", "AI & ML"],
    accent: "terracotta",
  },
];
