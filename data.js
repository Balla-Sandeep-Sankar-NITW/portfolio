
const SITE = {
  /* ---------- Identity ---------- */
  name: "Sandeep Sankar",
  fullName: "Balla Sandeep Sankar",
  logoLetter: "S",
  pageTitle: "Sandeep Sankar — AI/ML & Full-Stack Developer",

  photoHome: "images/me-home.webp",       // hero + About page
  photoContact: "images/me-contact.webp", // Contact page
  lightPalette: "indigo", // light theme colours: indigo | sage | sand | slate  (or try live with index.html?palette=sage)

  nav: [
    { label: "Home", page: "home" },
    { label: "Projects", page: "projects" },
    { label: "Experience", page: "experience" },
    { label: "About", page: "about" },
  ],
  ctaLabel: "Let's Talk", // top-right button (opens the contact page)

  /* Links (also used on the contact page and in the hero) */
  email: "ballasandeepsankar@gmail.com",
  github: "https://github.com/Balla-Sandeep-Sankar-NITW",
  linkedin: "https://www.linkedin.com/in/balla-sandeep-sankar",
  resume: "SandeepSankarResume.pdf", // file must sit next to index.html

  /* ---------- Home ---------- */
  home: {
    greeting: "Hi, I'm",
    headline: "Building *intelligent systems*\nfor a better tomorrow.",
    intro:
      "A B.Tech Computer Science and Engineering (AI & Data Science) student at NIT Warangal, passionate about machine learning, full-stack development and solving real-world problems through technology.",
    primaryButton: "View My Work",
    secondaryButton: "Download Resume",
    // the handwritten note next to your photo (one line each)
    note: ["AI/ML,", "Full-Stack,", "Problem Solving"],
  },

  /* ---------- Projects page ---------- */
  projectsPage: {
    eyebrow: "PROJECTS",
    title: "Projects that turn *ideas* into *impact.*",
    subtitle:
      "A showcase of selected projects I've built, combining AI, engineering and problem solving.",
    viewAllLabel: "More on GitHub",
    viewAllLink: "https://github.com/Balla-Sandeep-Sankar-NITW?tab=repositories",
  },

  projects: [

        /* ───────────── API NEXUS ───────────── */
    {
      id: "api-nexus",
      title: "API Nexus",
      short:
        "Collaborative platform that turns OpenAPI specs into dependency graphs and shows what a breaking change will affect.",
      summary:
        "A collaborative API dependency mapping and impact analysis platform. Import OpenAPI specs, get interactive dependency graphs, work on them with your team, and see what a change will break before it reaches production.",
      tags: ["FastAPI", "React", "PostgreSQL", "OpenAPI"],
      image: "images/apinexus01.webp",
      preview: "chat", // only used if image is empty
      links: {
        demo: "https://apinexus.vercel.app/",
        code: "https://github.com/Balla-Sandeep-Sankar-NITW/API_Nexus",
        report: "",
      },
      tabs: [
        {
          name: "Overview",
          heading: "Overview",
          text:
            "API Nexus tackles the microservice dependency black box. When an API architecture grows complex, it is hard to know what a breaking change will affect. By parsing OpenAPI specifications, API Nexus builds an interactive dependency graph, lets teams work on it together, and shows what a change will affect before deployment.",
          listTitle: "Key Features",
          list: [
            "JWT authentication with email verification, password reset and roles (Leader, Member, Viewer)",
            "OpenAPI (Swagger) import with version history and version comparison",
            "Team collaboration with comments, @mentions and suggested changes",
            "Impact analysis and freezing to highlight everything a change affects",
            "What-If simulation for removing or taking down a node",
            "Risk scores, security view and findings",
            "Snapshots with time travel to replay how the architecture changed",
            "API Explorer to send real requests to your endpoints, Swagger-style",
            "Export as JSON, CSV, SVG or an HTML report",
            "Activity log and notifications",
          ],
        },
        {
          name: "How It Works",
          heading: "How it works",
          text:
            "A specification goes in, a graph of services and endpoints comes out, and the team works on that graph together.",
          listTitle: "Flow",
          list: [
            "Import an OpenAPI spec, which is validated and previewed",
            "The spec is converted into a dependency graph of nodes and links",
            "Teammates add, edit or delete nodes and links and discuss them inline",
            "Impact analysis and freezing highlight every dependency a change touches",
            "What-If simulation shows the effect of removing or taking down a node before anything changes",
          ],
        },
        {
          name: "Tech Stack",
          heading: "Tech stack",
          text: "A React and Vite frontend, a FastAPI backend and PostgreSQL, deployed across Vercel and Render.",
          listTitle: "Tools & Technologies",
          list: [
            "React 19, Vite, React Router",
            "Custom SVG graph canvas and layout engine, plain CSS",
            "FastAPI (Python), SQLAlchemy, Pydantic",
            "JWT, bcrypt, httpx, PyYAML",
            "PostgreSQL",
            "Vercel, Render",
          ],
        },
        {
          name: "Challenges",
          heading: "Challenges",
          text: "The hard parts were turning specs into something people can reason about, and letting a team work on it safely.",
          listTitle: "What I had to solve",
          list: [
            "Turning OpenAPI specs into a clear graph of dependencies",
            "Tracing impact across many levels of downstream services",
            "Handling roles and permissions for different team members",
            "Sending test requests from the server without exposing internal networks",
            "Keeping an interactive graph usable as it grows",
          ],
        },
        {
          name: "Future Improvements",
          heading: "Future improvements",
          text: "Ideas I want to explore next.",
          listTitle: "Next steps",
          list: [
            "Import specs directly from a Git repository",
            "Run impact checks automatically in CI before a deploy",
            "Update the graph when a spec is re-imported instead of adding to it",
            "Slack or email alerts for risky changes",
          ],
        },
      ],
    },


    {
      id: "insightforge",
      title: "InsightForge",
      short:
        "A workspace where analysts clean, explore, test, model and report on their data without writing the code.",
      summary:
        "A multi-agent data science workspace. Upload a table and agents profile it, clean it with your approval, explore it, run statistical analysis, train and compare models, and write the report. Python does all the computing, and the language model only decides and explains.",
      tags: ["FastAPI", "React", "LangGraph", "scikit-learn"],
      image: "images/insightforge01.webp",
      preview: "chat",
      links: {
        demo: "https://insightforge1.vercel.app/",
        code: "https://github.com/Balla-Sandeep-Sankar-NITW/InsightForge",
        report: "",
      },
      tabs: [
        {
          name: "Overview",
          heading: "Overview",
          text:
            "Analysts spend too much of their time writing code to train models and draw charts, and too little on the analysis itself. InsightForge covers the whole tabular workflow in one guided workspace. Agents do the repetitive work, every change to your data needs your approval, and every answer is explained in plain language.",
          listTitle: "Key Features",
          list: [
            "CSV, TSV and Excel upload, sample datasets, and versioned data with version comparison",
            "Automatic profiling and AI-guided cleaning and Preprocessing, where nothing changes until you approve it",
            "Explore with auto-generated charts, plain-English charts and questions, and a scatter-matrix pair plot",
            "Statistics with a plain-language verdict: t-test, ANOVA, chi-square, correlation, normality, and linear and logistic regression",
            "Dimensionality reduction with PCA, Kernel PCA, SVD, ICA, Factor analysis, LDA, t-SNE, UMAP and Isomap, shown as scree plots, 2D and 3D maps, loadings and biplots",
            "Feature selection, time-series forecasting with backtests, and anomaly detection with reasons",
            "Classification, regression and clustering with AutoML, Optuna tuning and live training curves",
            "Evaluation with over-fitting checks, threshold tuning, calibration, lift, SHAP and partial dependence",
            "Prediction playground, scoring a new file, and model download",
            "Agent monitor that shows every agent decision as it happens",
          ],
        },
        {
          name: "How It Works",
          heading: "How it works",
          text:
            "A LangGraph supervisor hands each task to a specialist agent. The agents share only references, never the data itself, and deterministic Python tools do the real work.",
          listTitle: "Flow",
          list: [
            "Upload a file. The Profiling Agent checks types, missing values, outliers and likely targets",
            "The Cleaning Agent proposes fixes with reasons, and you approve or reject each one. Every change creates a new data version",
            "EDA and Visualization agents build charts. A plain-English request becomes a small spec, which Python validates against your real columns and draws",
            "Analyze tools run statistical tests, reduce dimensions, rank features, forecast and find anomalies",
            "Training runs in a background worker and streams live progress. The Evaluation Agent then compares the models and flags over-fitting",
            "The Insights and Report agents explain the results and write a PDF of everything you did",
          ],
        },
        {
          name: "Tech Stack",
          heading: "Tech stack",
          text: "A React and Vite frontend, a FastAPI backend, and a LangGraph agent layer on top of the scikit-learn ecosystem.",
          listTitle: "Tools & Technologies",
          list: [
            "React 18, Vite, React Router, Plotly.js, Lucide icons",
            "FastAPI (Python), Pydantic, Server-Sent Events",
            "LangGraph, LangChain, Groq (Llama 3.3)",
            "scikit-learn, XGBoost, LightGBM, Optuna, SHAP",
            "statsmodels, SciPy, UMAP, imbalanced-learn",
            "pandas, pyarrow, SQLite, MLflow",
            "ReportLab, matplotlib",
            "Brevo email API",
          ],
        },
        {
          name: "Challenges",
          heading: "Challenges",
          text: "The hard parts were keeping the language model honest, protecting results from mistakes, and keeping a powerful tool easy to use.",
          listTitle: "What I had to solve",
          list: [
            "Stopping the language model from inventing numbers by letting it return only small specs that Python validates and executes",
            "Preventing data leakage by fitting all preprocessing inside the model pipeline and checking features for hidden answers",
            "Training models in the background while still showing live loss curves and progress",
            "Letting users type formulas safely, using a strict whitelist instead of running any code",
            "Keeping cleaning plans consistent when the user edits the data midway",
            "Making sign-in work with streaming updates and file downloads across separate frontend and backend servers",
            "Hiding technical detail so non-coders can follow a seven-step guided journey",
          ],
        },
        {
          name: "Future Improvements",
          heading: "Future improvements",
          text: "Ideas I want to explore next.",
          listTitle: "Next steps",
          list: [
            "Export the whole workflow as a Python script or notebook",
            "Share datasets between users with roles",
            "Support for text and image data",
          ],
        },
      ],
    },

   {
      id: "vaultmind",
      title: "VaultMind",
      short:
        "Chat with your company's documents: a full-stack RAG platform with department-based access, admin approval workflows and page-level citations.",
      summary:
        "A full-stack RAG platform where employees ask questions about internal documents in plain English. Retrieval is limited to their department, and every answer cites the source document and page.",
      tags: ["RAG", "FastAPI", "Pinecone", "PostgreSQL", "React"],
      image: "images/vaultmind01.webp",
      preview: "chat",
      links: {
        demo: "https://vaultmind-green.vercel.app/",
        code: "https://github.com/Balla-Sandeep-Sankar-NITW/Enterprices-KB",
      },
      tabs: [
        {
          name: "Overview",
          heading: "Overview",
          text:
            "VaultMind lets employees ask questions about company documents and get cited answers. Admins upload documents, approve new users and manage departments, and each employee only sees answers from their own department's documents.",
          listTitle: "Key Features",
          list: [
            "Chat with documents in plain English, with persistent chat history",
            "Answers cite the source document and page number",
            "Department-based role-based access control (Admin / Employee)",
            "Email verification and admin approval before a new user gets access",
            "Document upload for PDF, DOCX, TXT and XLSX files",
            "Admin dashboard, department management and department-change requests",
            "JWT authentication (access and refresh tokens) with bcrypt password hashing",
            "Audit log of every document retrieval",
          ],
        },
        {
          name: "How It Works",
          heading: "How it works",
          text:
            "Uploaded documents are chunked, embedded and stored in Pinecone with their department. Each question goes through a four-step pipeline.",
          listTitle: "Flow",
          list: [
            "The question is rewritten into a standalone query using the chat history",
            "The query is embedded with Voyage AI (1024-dimensional vectors)",
            "Pinecone returns the top 3 matching chunks, filtered by the user's department",
            "An LLM (Groq / OpenRouter) writes the answer with citations, then the answer, citations and an access log entry are saved",
          ],
        },
        {
          name: "Retrieval",
          heading: "Retrieval",
          text:
            "Retrieval is designed for follow-up questions, and access control is part of the vector query itself.",
          listTitle: "Highlights",
          list: [
            "Follow-ups like \"What did they decide?\" are rewritten into standalone questions using the chat history",
            "The department filter is applied inside the Pinecone query, so other departments' chunks are never retrieved",
            "Citations (document, page, chunk) are stored with each message",
          ],
        },
        {
          name: "Tech Stack",
          heading: "Tech stack",
          text:
            "A FastAPI backend with PostgreSQL for relational data and Pinecone for vector search, plus a React frontend.",
          listTitle: "Tools & Technologies",
          list: [
            "FastAPI",
            "Pydantic",
            "SQLAlchemy",
            "Neon PostgreSQL",
            "Pinecone",
            "Voyage AI",
            "Groq",
            "JWT",
            "bcrypt",
            "SMTP",
            "React - Vite",
            "Tailwind CSS"
          ],
        },
        {
          name: "Challenges",
          heading: "Challenges",
          text: "Security and answer quality had to work together.",
          listTitle: "What I had to solve",
          list: [
            "Keeping documents private between departments",
            "Answering follow-up questions that depend on earlier messages",
            "Making citations accurate and easy to verify",
            "Controlling who gets access through email verification and admin approval",
          ],
        },
        {
          name: "Future Improvements",
          heading: "Future improvements",
          text: "Ideas I want to explore next.",
          listTitle: "Next steps",
          list: [
            "Semantic chunking",
            "Re-ranking of retrieved results",
            "Richer usage analytics beyond the current admin dashboard",
          ],
        },
      ],
    },


    {
      id: "freshsense-ai",
      title: "FreshSense AI",
      short:
        "Computer vision pipeline that detects fruits and vegetables, classifies their freshness stage and estimates remaining shelf life in days.",
      summary:
        "A two-stage computer vision pipeline. A YOLOv8s detector identifies produce, then a per-fruit regression model estimates the days of shelf life left. The results drive spoilage alerts and recipe suggestions to help reduce food waste.",
      tags: ["Computer Vision", "YOLOv8", "TensorFlow", "OpenCV"],
      image: "images/freshsence01.webp",
      preview: "vision",
      links: {
        demo: "",
        code: "https://github.com/Balla-Sandeep-Sankar-NITW/FreshSense-AI",
        report: "",
      },
      tabs: [
        {
          name: "Overview",
          heading: "Overview",
          text:
            "FreshSense AI uses a YOLOv8s model to detect and identify fruits and vegetables. An EfficientNet-B0 regression model then estimates how many days of shelf life remain. The results feed spoilage alerts and recipe suggestions, so food gets used before it goes to waste.",
          listTitle: "Key Features",
          list: [
            "Detection of 9 produce types (apple, banana, bell pepper, carrot, cucumber, mango, orange, peach, potato)",
            "Fast inference: about 4.8 ms per image on a Tesla T4",
            "Per-fruit regression of remaining shelf life in days",
            "Automated spoilage alerts",
            "Recipe recommendations to reduce food waste",
          ],
        },
        {
          name: "How It Works",
          heading: "How it works",
          text:
            "Every image passes through two models in sequence. Their outputs then drive the alert and recipe logic.",
          listTitle: "Pipeline",
          list: [
            "YOLOv8s detects and identifies each produce item",
            "Each detection is cropped and passed to that fruit's regression model",
            "The regression model predicts the remaining shelf life in days",
            "Spoilage alerts are raised and recipes are recommended",
          ],
        },
        {
          name: "Model & Results",
          heading: "Model & results",
          text:
            "Detection and shelf-life estimation are separate models, so each can be improved without touching the other.",
          listTitle: "Highlights",
          list: [
            "Detector: YOLOv8s trained for 20 epochs on about 12,250 images and validated on 2,435 images",
            "Detection results: mAP50 0.854, mAP50-95 0.620, precision 0.772, recall 0.824",
            "Strongest classes: good_to_go_orange (mAP50 0.985) and good_to_go_apple (0.968)",
            "Weakest classes: discard_carrot (mAP50 0.539) and discard_potato (0.704)",
            "Regression: EfficientNet-B0 predicts remaining days directly. The grapes model reached a validation MAE of 0.31 days and a test MAE of 0.35 days",
          ],
        },
        {
          name: "Tech Stack",
          heading: "Tech stack",
          text: "Built in Python with a TensorFlow-based deep learning and computer vision toolchain.",
          listTitle: "Tools & Technologies",
          list: ["Python", "TensorFlow", "Ultralytics YOLOv8s", "EfficientNet-B0", "OpenCV", "NumPy"],
        },
        {
          name: "Challenges",
          heading: "Challenges",
          text:
            "The hardest parts were building a consistent dataset and getting two models to work together reliably.",
          listTitle: "What I had to solve",
          list: [
            "Merging multiple datasets, including mixed box and segmentation labels, into one detection dataset",
            "Class imbalance: use_today classes have far fewer examples than good_to_go and discard",
            "Weak recall on visually subtle classes such as discard_carrot and discard_potato",
            "Training a separate regression model for each fruit",
          ],
        },
        {
          name: "Future Improvements",
          heading: "Future improvements",
          text: "Ideas I want to explore next.",
          listTitle: "Next steps",
          list: [
            "Collect more data for use_today and for weak classes like carrot and potato",
            "Extend shelf-life regression to more fruits and vegetables",
            "Adjust shelf-life predictions based on storage conditions (room temperature vs. refrigerated)",
            "Recipe suggestions based on what is already in the kitchen",
          ],
        },
      ],
    },


    {
      id: "legal-language-compiler",
      title: "Legal Risk Intelligence System",
      short:
        "A privacy-first, rule-based system that reads legal documents, flags explicit and potential risks, and explains them in plain English and Indian regional languages, with audio.",
      summary:
        "A local-first legal analysis platform. It extracts text from PDFs and images, splits documents into clauses, classifies them and detects risks using human-defined rules. An LLM is used only to explain clauses in plain language and to translate. Users get clause-level risk reasoning, audio narration in seven languages and a PDF risk summary, without any document being stored.",
      tags: [
        "Legal Tech",
        "Rule-Based Systems",
        "Explainable AI",
        "NLP",
        "OCR",
        "Text-to-Speech",
        "Privacy-First"
      ],
      image: "images/legalrisk01.webp",
      preview: "legal-compiler",
      links: {
        demo: "",
        code: "https://github.com/Balla-Sandeep-Sankar-NITW/LEGAL-AI-RAG-PLATFORM",
        report: "",
      },
      tabs: [
        {
          name: "Overview",
          heading: "Overview",
          text:
            "This system helps people understand dense legal documents without legal expertise. It breaks a document into clauses, flags risky ones using auditable rules, and explains each clause in plain language, in text and audio. It is not a chatbot: risk decisions come from deterministic rules, and the LLM only helps interpret meaning.",
          listTitle: "Key Features",
          list: [
            "Analysis of contracts, rental and lease agreements, property sale agreements, court orders, FIRs, insurance policies and employment contracts",
            "Automatic clause segmentation and categorization",
            "Detection of explicit risks and potential future risks, with severity scoring",
            "Plain-English explanations translated into Hindi, Telugu, Tamil, Malayalam, Kannada and Marathi",
            "Clause-wise and full-document audio narration",
            "Exportable PDF legal risk summary",
          ],
        },
        {
          name: "How It Works",
          heading: "How it works",
          text:
            "A document moves through a fixed sequence of stages. Rules handle structure and risk decisions, and the LLM is used only for explanation and translation.",
          listTitle: "Pipeline",
          list: [
            "Extract text from the uploaded PDF or image using OCR, then clean and normalize it",
            "Detect the document type and split it into clauses",
            "Categorize each clause using rules",
            "Use an LLM to interpret clause intent and ambiguity",
            "Detect explicit and potential risks and score their severity using rules",
            "Generate plain-English explanations and translate them into the chosen language",
            "Produce audio narration and a PDF risk summary",
          ],
        },
        {
          name: "Rules vs LLM",
          heading: "Rules vs LLM",
          text:
            "Every decision that affects risk is made by human-defined rules, so results are repeatable and can be audited. The LLM never decides risk.",
          listTitle: "Division of Work",
          list: [
            "Rules: document type detection, clause splitting, categorization, risk detection and severity scoring",
            "LLM: plain-English explanations, ambiguity and intent understanding, and translation",
            "Every flagged risk shows the exact clause, the rule that triggered it, an explanation and a severity level with reasoning",
            "The same input always produces the same risk output",
          ],
        },
        {
          name: "Privacy & Accessibility",
          heading: "Privacy & accessibility",
          text:
            "Designed to keep documents private while making legal information easier to understand for more people.",
          listTitle: "Core Principles",
          list: [
            "Local, on-premise processing: documents are not sent to cloud storage",
            "No document retention",
            "Explanations in English, Hindi, Telugu, Tamil, Malayalam, Kannada and Marathi",
            "Audio narration with regional-language text-to-speech",
            "Aimed at senior citizens, rural users and visually impaired users",
          ],
        },
        {
          name: "Risk Detection",
          heading: "Risk detection",
          text:
            "Risks are grouped by urgency, and each one comes with its reasoning, so users can see what is risky, why and how serious it is.",
          listTitle: "Risk Levels",
          list: [
            "High risk: an immediate legal concern",
            "Medium risk: needs attention",
            "Potential risk: may become a problem later",
            "An overall document risk score alongside clause-level reasoning",
          ],
        },
        {
          name: "Tech Stack",
          heading: "Tech stack",
          text: "Built in Python with a rule-based risk engine and a limited LLM layer.",
          listTitle: "Tools & Technologies",
          list: [
            "Python",
            "Streamlit",
            "OCR for PDFs and images",
            "Rule-based risk engine",
            "Large language models (semantic layer only)",
            "Text-to-Speech (TTS)",
          ],
        },
        {
          name: "Future Improvements",
          heading: "Future improvements",
          text: "Planned extensions to the system.",
          listTitle: "Next steps",
          list: [
            "Continuous document narration",
            "Judge-mode reasoning output",
            "Comparative contract analysis",
            "Clause similarity detection",
          ],
        },
      ],
    },

    {
      id: "expense-tracker",
      title: "Expense Tracker",
      short:
        "Full-stack expense tracker: a FastAPI backend, Neon PostgreSQL, Docker and a React dashboard with charts.",
      summary:
        "A full-stack app for tracking expenses and seeing where the money goes. A FastAPI REST API backed by PostgreSQL on Neon, containerized with Docker Compose, with a React dashboard on top.",
      tags: ["FastAPI", "PostgreSQL", "Docker", "React"],
      image: "images/expencetracker01.webp",
      preview: "chart",
      links: {
        code: "https://github.com/Balla-Sandeep-Sankar-NITW/ExpenseTracker",
      },
      tabs: [
        {
          name: "Overview",
          heading: "Overview",
          text:
            "Expense Tracker started as hands-on practice with a backend stack I hadn't combined before: FastAPI, PostgreSQL and Docker, with a separate React frontend. The domain is small on purpose, so the focus stays on routing, validation, database access, containerization and CORS.",
          listTitle: "Key Features",
          list: [
            "Create, list, update and delete expenses",
            "Filter expenses by year, month, day or category",
            "Analytics endpoints for spend by month, by day and by category (current month)",
            "React dashboard with an expense table, pie chart, bar chart and line chart",
            "Auto-generated API docs with Swagger UI and ReDoc",
            "Backend and frontend containerized with Docker Compose",
          ],
        },
        {
          name: "How It Works",
          heading: "How it works",
          text:
            "The React app talks to the FastAPI backend over HTTP. The backend reads and writes a managed PostgreSQL database hosted on Neon.",
          listTitle: "Flow",
          list: [
            "The React dashboard sends requests to the REST API under /api/v1",
            "FastAPI validates requests with Pydantic schemas",
            "SQLAlchemy models read and write expenses in Neon PostgreSQL",
            "Analytics endpoints group spend by month, day and category in the database",
            "The dashboard draws its charts from those aggregated results",
          ],
        },
        {
          name: "API & Dashboard",
          heading: "API & dashboard",
          text:
            "The core of the project is the API design and the dashboard built on top of it.",
          listTitle: "Highlights",
          list: [
            "Separate routers for expenses and analytics",
            "Aggregate queries (group by month, day, category) shaped for charts",
            "Pie chart of spend by category",
            "Bar chart of spend by month",
            "Line chart of spend by day for the current month",
          ],
        },
        {
          name: "Tech Stack",
          heading: "Tech stack",
          text: "A Python backend, a serverless Postgres database and a Vite-based React frontend.",
          listTitle: "Tools & Technologies",
          list: [
            "FastAPI",
            "SQLAlchemy",
            "Pydantic",
            "PostgreSQL (Neon)",
            "React",
            "Vite",
            "Recharts",
            "Docker",
          ],
        },
        {
          name: "Challenges",
          heading: "Challenges",
          text: "Most of the learning came from connecting the pieces so they worked together.",
          listTitle: "What I had to solve",
          list: [
            "Connecting FastAPI to a managed Postgres instance instead of a local one",
            "Writing aggregate queries and shaping the responses for charts",
            "Setting up CORS and environment-based config between frontend and backend",
            "Running the backend and frontend together with Docker Compose",
          ],
        },
        {
          name: "Future Improvements",
          heading: "Future improvements",
          text: "Ideas I want to explore next.",
          listTitle: "Next steps",
          list: [
            "User accounts so each person sees only their own expenses",
            "Monthly budgets with overspending alerts",
            "An agent that summarizes cash outflows and suggests ways to reduce them",
          ],
        },
      ],
    },


    {
      id: "datalink-layer-simulation",
      title: "Data Link Layer Simulation",
      short:
        "Discrete-event C++17 and Python simulator of Stop-and-Wait ARQ, CRC-16-CCITT and CSMA/CA with RTS/CTS, with every mechanism verified from PCAP traces using PyShark.",
      summary:
        "A discrete-event network simulator in C++17 that implements a complete Data Link Layer: error control, flow control and medium access. It exports every frame to PCAP files, and an independent Python/PyShark pipeline re-derives the statistics, checks protocol invariants and shows packet-level detail. It was tested on 9 scenarios across 30 deterministic random seeds.",
      tags: ["C++17", "Networking", "CSMA/CA", "CRC", "PyShark"],
      image: "images/dll01.webp",
      preview: "diagram",
      links: {
        demo: "https://balla-sandeep-sankar-nitw.github.io/DataLinkLayer_Simulation/index.html",
        code: "https://github.com/Balla-Sandeep-Sankar-NITW/DataLinkLayer_Simulation",
        report: "",
      },
      tabs: [
        {
          name: "Overview",
          heading: "Overview",
          text:
            "This project simulates reliable, in-order data transfer over an unreliable shared medium with noise, bit flips, frame losses and collisions. The C++17 engine exports raw traffic to standard PCAP files, and a separate PyShark toolchain analyzes those files to show packet movement, error handling, flow control and medium access in detail.",
          listTitle: "Key Features",
          list: [
            "Error control: CRC-16-CCITT over both the 5-byte header and the payload. Corrupted frames are discarded without an ACK",
            "Flow and reliability control: Stop-and-Wait ARQ with a 1-bit alternating sequence number (0 or 1). The receiver can withhold ACKs to throttle a fast sender",
            "Medium access (CSMA/CA): carrier sensing, DIFS (50 ms) and SIFS (10 ms) timing, backoff freezing while the channel is busy, and contention window doubling (7 → 15 → 31 …)",
            "Virtual carrier sensing: optional RTS/CTS handshake with Network Allocation Vector (NAV) reservation",
            "Independent analysis: PyShark scripts re-derive CRC failures, retransmissions, duplicates, collisions and goodput from the PCAP files",
          ],
        },
        {
          name: "How It Works",
          heading: "How it works",
          text:
            "Each frame has a 5-byte header (src, dst, type, seq, len), a variable-length payload and a 2-byte CRC-16-CCITT trailer. Frames are sent over a simulated shared medium that logs every event to PCAP.",
          listTitle: "Pipeline",
          list: [
            "The sender waits for the channel to be idle for DIFS, then counts down a random backoff, pausing whenever the channel becomes busy",
            "It transmits DATA (or first does an RTS → CTS handshake) and starts the ACK timeout timer",
            "The receiver checks the CRC and destination address. A corrupted or misaddressed frame is dropped without an ACK",
            "For a valid frame with the expected sequence number, the receiver delivers the payload and sends an ACK after SIFS. For a duplicate, it discards the payload and re-sends the ACK",
            "On a timeout or invalid ACK, the sender doubles its contention window and retransmits, up to the retry limit (1 + 3 retries), then reports failure",
            "All frames are exported to PCAP, and PyShark scripts re-derive the metrics and generate plots",
          ],
        },
        {
          name: "Feature Demonstration",
          heading: "Feature demonstration",
          text:
            "Each required mechanism is shown with its own scenario and checked at packet level with PyShark.",
          listTitle: "What each scenario shows",
          list: [
            "In-order delivery: scenario 1 is the baseline on an ideal channel",
            "Error control: scenario 2 flips bits in payload, header and ACK frames, and scenario 3 drops DATA and ACK frames. Both show silent discard, retransmission and duplicate detection",
            "Flow control: scenario 5 holds ACKs to simulate a slow receiver. Scenario 6 shows a premature timeout, where the duplicate is discarded and the stale ACK is ignored",
            "Multiple access: scenario 7 has 3 stations contending, scenario 8 uses RTS/CTS, and scenario 9 combines 2 senders with noise and random loss",
            "Failure handling: scenario 4 hits the retry limit and reports failure",
          ],
        },
        {
          name: "Verification & Results",
          heading: "Verification & results",
          text:
            "Every PCAP trace is audited independently with PyShark across 9 scenarios and 30 deterministic random seeds.",
          listTitle: "Key Outcomes",
          list: [
            "All test cases pass the in-order delivery checks across the 30 seeds, without data corruption or loss",
            "Mean DATA-to-ACK delay rises from 10 ms (SIFS) to about 130–160 ms in the flow-controlled scenarios (5 and 6)",
            "In scenario 7, two stations that transmit at the same moment both detect the missing ACK, double their contention windows and re-contend without deadlock",
            "Automatic generation of a flowchart, frame anatomy diagram, CSMA/CA channel timeline and a results chart showing CRC failures, retransmissions, duplicates, stale ACKs, collisions, frame counts, flow-control delay and goodput",
          ],
        },
        {
          name: "Tech Stack",
          heading: "Tech stack",
          text: "A C++17 simulation core with a Python analysis and visualization layer.",
          listTitle: "Tools & Technologies",
          list: [
            "C++17 and CMake (simulation engine and PCAP writer)",
            "Python 3 and PyShark (PCAP parsing and verification)",
            "Matplotlib and Pandas (timelines, ladder diagrams and plots)",
            "Protocols: Stop-and-Wait ARQ, CSMA/CA, RTS/CTS, CRC-16-CCITT",
          ],
        },
        {
          name: "Challenges",
          heading: "Challenges",
          text: "Getting timing-sensitive medium access and recovery edge cases to work without deadlocks.",
          listTitle: "What I had to solve",
          list: [
            "Handling a sender timeout that fires while a slow receiver is still holding its ACK, without delivering the payload twice or accepting a stale ACK",
            "Freezing and resuming backoff timers correctly when other stations occupy the channel",
            "Verifying results independently by re-deriving CRC checks and metrics only from the exported PCAP files",
          ],
        },
        {
          name: "Future Improvements",
          heading: "Future improvements",
          text: "Ideas to extend the simulator.",
          listTitle: "Next steps",
          list: [
            "Sliding window protocols (Go-Back-N and Selective Repeat)",
            "Multi-hop wireless topologies to test hidden and exposed terminal cases",
            "Adaptive rate control and RTT-based timeout estimation",
          ],
        },
      ],
    },

    {
      id: "iqi-gwo-vision",
      title: "IQI-GWO Vision",
      short:
        "Quantum-inspired Grey Wolf Optimization for feature selection that cut features by 66% while improving accuracy.",
      summary:
        "A metaheuristic feature selection framework built on an Improved Quantum-Inspired Grey Wolf Optimizer, tested on three image classification datasets.",
      tags: ["ML", "Optimization", "Scikit-learn"],
      image: "images/iqi01.webp",
      preview: "chart",
      links: {
        demo: "",
        code: "https://github.com/Balla-Sandeep-Sankar-NITW/IQI-GWO-Feature-Selection-for-Image-Classification",
        report: "images/IQI-GWO_Project_Report.pdf",
      },
      tabs: [
        {
          name: "Overview",
          heading: "Overview",
          text:
            "IQI-GWO Vision selects the most useful image features with an improved quantum-inspired version of the Grey Wolf Optimizer. A Random Forest then classifies the images using only those features.",
          listTitle: "Key Features",
          list: [
            "Improved Quantum-Inspired Grey Wolf Optimization (IQI-GWO)",
            "Feature dimensionality reduced by 27–66%",
            "Random Forest classification on the selected features",
            "Evaluated on three benchmark datasets",
          ],
        },
        {
          name: "How It Works",
          heading: "How it works",
          text:
            "The optimizer searches for a small set of features that still classifies well, then the classifier is trained on that set.",
          listTitle: "Pipeline",
          list: [
            "Extract features from the images",
            "IQI-GWO searches for the best feature subset",
            "Train a Random Forest on the selected features",
            "Compare against using all features",
          ],
        },
        {
          name: "Model & Results",
          heading: "Model & results",
          text:
            "Applying IQI-GWO improved accuracy across all three datasets while substantially reducing feature dimensionality.",
          listTitle: "Results by Dataset",
          list: [
            "LC25000: Baseline 96.3% → 99.70 ± 0.09% accuracy (Features reduced to 172 / 512)",
            "Plant-type-Dataset: Baseline 72.45% → 97.63 ± 0.02% accuracy (Features reduced to 255 / 512)",
            "IIITDMJ_Smoke: Baseline 89.23% → 96.25 ± 0.04% accuracy (Features reduced to 372 / 512)",
          ],
        },
        {
          name: "Tech Stack",
          heading: "Tech stack",
          text: "A classic machine learning toolchain in Python.",
          listTitle: "Tools & Technologies",
          list: [
            "Python",
            "Scikit-learn",
            "Random Forest",
            "Metaheuristic optimization (Grey Wolf Optimizer)",
            "Quantum-inspired algorithms",
            "Image processing",
          ],
        },
        {
          name: "Challenges",
          heading: "Challenges",
          text: "Balancing a smaller feature set against accuracy.",
          listTitle: "What I had to solve",
          list: [
            "Avoiding premature convergence in the optimizer",
            "Keeping results consistent across very different datasets",
            "Measuring the trade-off between feature count and accuracy",
          ],
        },
        {
          name: "Future Improvements",
          heading: "Future improvements",
          text: "Ideas I want to explore next.",
          listTitle: "Next steps",
          list: [
            "Try the method with deep learning features",
            "Test on larger image datasets",
            "Compare against other metaheuristic optimizers",
          ],
        },
      ],
    }
  ],

  /* ---------- Experience page ---------- */
  experience: {
    eyebrow: "EXPERIENCE",
    title: "Experience & Learning Timeline.",
    subtitle: "A journey of continuous learning, building and growing.",
    quote: "The best way to predict the future is to invent it.",
    quoteAuthor: "Alan Kay",
    // groups of: date | title | subtitle | tags (comma separated, optional) | project (optional id)
    groups: [
      { label: "Education", items: [
        { date: "2022", title: "Class X (Secondary School)", subtitle: "Board of Secondary Education, Andhra Pradesh · 97.33%" },
        { date: "2024", title: "Class XII (Intermediate Education)", subtitle: "Board of Intermediate Education, Andhra Pradesh · 97.7%" },
        { date: "2024", title: "Competitive Engineering Examinations", subtitle: "JEE Mains 99.74%ile · JEE Advanced AIR 6137 · AP-EAPCET Rank 312" },
        { date: "2024 – Present", title: "B.Tech in CSE (AI & Data Science)", subtitle: "NIT Warangal · CGPA 9.00/10" },
      ]},
      { label: "Experience", items: [
        { date: "May – Jun 2027", title: "SDE Intern", subtitle: "Salesforce (World's #1 CRM)", tags: "Software Engineering" },
        { date: "Ongoing", title: "Competitive Programming on LeetCode", subtitle: "620+ problems solved · Peak contest rating 1717 · Global rank 2654 of 40,636 in Weekly Contest 496", tags: "Data Structures & Algorithms, C++" },
      ]},
    ],
  },

  /* ---------- About page ---------- */
  about: {
    eyebrow: "ABOUT ME",
    title: "The engineer behind the *projects.*",
    text:
      "I'm Sandeep Sankar, a B.Tech student at NIT Warangal in Computer Science and Engineering (AI & Data Science). I enjoy working at the intersection of machine learning, and full-stack development. I'm passionate about building useful, real-world applications and continuously learning new technologies.",
    button: "Download Resume",
    // icon: education | location | interests | currently | open
    facts: [
      { icon: "education", label: "Education", value: "B.Tech in CSE (AI & Data Science)\nNIT Warangal" },
      { icon: "location", label: "Location", value: "Vizianagaram, Andhra Pradesh" },
      { icon: "interests", label: "Interests", value: "Generative AI, AI Agents, Full-Stack Applications" },
      { icon: "currently", label: "Currently", value: "Computer Networks, and practising DSA" },
      { icon: "open", label: "Open to", value: "Internships and collaboration" },
    ],
  },

  /* ---------- Contact page ---------- */
  contact: {
    eyebrow: "GET IN TOUCH",
    title: "Let's build something amazing *together.*",
    text: "I'm always open to discussing new opportunities, interesting projects, or just talking about technology.",
    cards: [
      { icon: "mail", title: "ballasandeepsankar@gmail.com", sub: "Drop me an email anytime", href: "mailto:ballasandeepsankar@gmail.com" },
      { icon: "linkedin", title: "linkedin.com/in/balla-sandeep-sankar", sub: "Let's connect", href: "https://www.linkedin.com/in/balla-sandeep-sankar" },
      { icon: "github", title: "github.com/Balla-Sandeep-Sankar-NITW", sub: "Check out my work", href: "https://github.com/Balla-Sandeep-Sankar-NITW" },
    ],
  },

  /* ---------- Footer ---------- */

  footer: {
    links: [
      { label: "Home", page: "home" },
      { label: "Projects", page: "projects" },
      { label: "Experience", page: "experience" },
      { label: "About", page: "about" },
    ],
  },
};
