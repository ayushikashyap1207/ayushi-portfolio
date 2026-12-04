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
  | "store";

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
  description: string;
  highlights: string[];
  stack: string[];
  metric: string;
  glyph: GlyphKey;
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
  { value: "16", label: "public repositories" },
  { value: "11", label: "projects in the log" },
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
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages",
    kicker: "The grammar of everything",
    description:
      "Python is home. Java, TypeScript, SQL, and C are the tools I reach for when the problem changes shape.",
    items: ["python", "java", "javascript", "typescript", "sql", "c"],
    projects: ["ledgermind", "presentiq", "nyaya-v2", "anomaly"],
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
    projects: ["anomaly", "intentflow", "pothole", "crop"],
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
    projects: ["ledgermind", "nyaya-v2", "presentiq", "intentflow"],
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
    projects: ["ledgermind", "presentiq", "intentflow", "eventhub"],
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
    projects: ["ledgermind", "anomaly", "intentflow", "bookstore"],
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
    kicker: "RAG presentation coach",
    date: "JUL 2026",
    year: "2026",
    url: "https://github.com/ayushikashyap1207/presentIQ",
    description:
      "Records a talk, extracts eight speech and body-language signals, retrieves coaching research, and returns specific feedback with the sources it used.",
    highlights: [
      "faster-whisper, librosa, and MediaPipe feed eight measurable signals.",
      "Coaching research is retrieved from ChromaDB with MMR — and shown.",
      "Highly rated sessions become LoRA training pairs for a future local model.",
    ],
    stack: [
      "react",
      "typescript",
      "fastapi",
      "chromadb",
      "mediapipe",
      "postgresql",
      "docker",
    ],
    metric: "8 signals → 1 action plan",
    glyph: "presentation",
    featured: true,
    caseStudy: {
      problem:
        "Presentation feedback is usually vague. “Be more confident” is not a measurable instruction.",
      approach: [
        "Extract eight speech and body-language signals with faster-whisper, librosa, and MediaPipe.",
        "Retrieve coaching research from ChromaDB with MMR, and show the sources.",
        "Translate the signals into one specific, actionable plan.",
      ],
      architecture: [
        { label: "Interface", note: "React + TypeScript" },
        { label: "API", note: "FastAPI" },
        { label: "Signals", note: "faster-whisper · librosa · MediaPipe" },
        { label: "Research", note: "ChromaDB + MMR" },
        { label: "Storage", note: "PostgreSQL" },
      ],
      contribution: [
        "Built the signal pipeline and feedback contract.",
        "Designed the retrieved-research layer.",
        "Set up session storage, reporting, and the rating loop.",
      ],
      results: [
        "Eight measurable signals become one action plan.",
        "Feedback cites the coaching research behind it.",
        "High-rated sessions become LoRA training pairs.",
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
    id: "pothole",
    number: "06",
    title: "Pothole & Road Damage Detector",
    kicker: "Computer vision for public roads",
    date: "MAR 2026",
    year: "2026",
    url: "https://github.com/ayushikashyap1207/pothole-detector",
    description:
      "A GPU-free CV pipeline that finds potholes, cracks, and surface damage in photos or video, grades severity, and exports annotated images plus machine-readable reports.",
    highlights: [
      "CLAHE, Canny, Otsu thresholding, and local texture variance — no GPU.",
      "Grades potholes, cracks, and surface damage by severity.",
      "Exports annotated images, masks, JSON, and plain-text reports.",
    ],
    stack: ["python", "opencv", "numpy", "pytest"],
    metric: "3 damage classes",
    glyph: "scan",
    featured: true,
    caseStudy: {
      problem:
        "Road damage is visible everywhere and reported nowhere. The pipeline had to run without a GPU.",
      approach: [
        "Preprocess with CLAHE, Canny, Otsu thresholding, and local texture variance.",
        "Grade potholes, cracks, and surface damage by severity.",
        "Export annotated images, masks, JSON, and plain-text reports.",
      ],
      architecture: [
        { label: "Input", note: "Photo or video" },
        { label: "Preprocess", note: "CLAHE" },
        { label: "Detect", note: "Canny · Otsu · texture" },
        { label: "Grade", note: "Severity rules" },
        { label: "Output", note: "Masks · JSON · reports" },
      ],
      contribution: [
        "Owned the CV pipeline and severity rules.",
        "Built the report exports and test suite.",
        "Kept the whole thing CPU-only.",
      ],
      results: [
        "Three damage classes.",
        "No GPU required.",
        "Machine-readable and human-readable outputs.",
      ],
    },
  },
  {
    id: "nyaya-v1",
    number: "07",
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
    featured: false,
    note: "5 stars on GitHub",
  },
  {
    id: "crop",
    number: "08",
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
    featured: false,
    note: "Team of six · 90%+ accuracy",
  },
  {
    id: "bookrec",
    number: "09",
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
    featured: false,
  },
  {
    id: "eventhub",
    number: "10",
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
    featured: false,
    note: "FES-NECT",
  },
  {
    id: "bookstore",
    number: "11",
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
    title: "Six systems, one build log",
    org: "LedgerMind · Nyaya Mitra · PresentIQ · Anomaly · IntentFlow · Pothole",
    body: "A year of shipping grounded LLM systems, computer vision, and streaming ML — plus four new certifications in ML, IoT, computer vision, and data labeling.",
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
