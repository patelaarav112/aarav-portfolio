/* ==========================================================================
   AARAV PATEL — PORTFOLIO DATA
   Verified profile, skills, projects, research, and timeline milestones.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Aarav Patel",
    shortName: "Aarav",
    eyebrow: "AI & ML Undergraduate · Builder",
    location: "Gandhinagar, Gujarat",
    timezone: "Asia/Kolkata",
    email: "aaravpatel3420@gmail.com",
    phone: "+91 91045 89323",
    github: "https://github.com/aaravpatel34",
    leetcode: "https://leetcode.com/u/patel_aarav_m/",
    university: "Unitedworld Institute of Technology, Karnavati University",
    degree: "B.Tech, CSE (AI & ML)",
    graduation: "2025 – 2029 (Expected)",
    availability: "OPEN FOR AI INTERNSHIPS",
    workMode: "GANDHINAGAR · REMOTE-FIRST",
    roles: [
      "AI & ML Engineer",
      "Computer Vision Dev",
      "Full-Stack Builder",
      "Hackathon Winner",
      "ML Researcher",
    ],
    abilityStats: [
      { label: "AI & Machine Learning", value: 92, dots: 9 },
      { label: "Computer Vision", value: 90, dots: 9 },
      { label: "Full-Stack Web", value: 86, dots: 9 },
      { label: "IoT & Systems", value: 82, dots: 8 },
    ],
    abilityMeta: [
      { k: "BASED", v: "India" },
      { k: "WORKS", v: "Remotely" },
      { k: "REPLIES", v: "< 5 hours" },
    ],
  },

  preloaderPills: [
    { label: "Aarav Patel", bg: "#262222", fg: "#E8E4E0" },
    { label: "AI & Machine Learning", bg: "#22304a", fg: "#E8E4E0" },
    { label: "Computer Vision", bg: "#4a3540", fg: "#E8E4E0" },
    { label: "Full-Stack Web", bg: "#7a8670", fg: "#F8F6F3" },
    { label: "Hackathons & IoT", bg: "#a4552c", fg: "#FAF6F2" },
    { label: "ML Research", bg: "#35302d", fg: "#E8E4E0" },
  ],

  doors: [
    {
      id: "ai-ml",
      slug: "ai-ml",
      plaque: "AI & ML\nENGINEER",
      title: "AI & Machine Learning",
      tagline: "FROM DATA PIPELINES TO OPTIMIZATION ENGINES",
      bullets: [
        "Predictive modeling (XGBoost, Bi-LSTM, Random Forest, SVM)",
        "Combinatorial & swarm optimization (OR-Tools CP-SAT, QPSO)",
        "Explainable AI & energy benchmarking (SHAP, CodeCarbon)",
        "Model serving via FastAPI & Flask REST APIs",
        "End-to-end training, evaluation & live dashboards",
      ],
      intro:
        "Machine learning systems, optimization solvers, and research benchmarks built end to end: from feature engineering and model training to explainability and real-time deployment.",
      projects: [
        {
          eyebrow: "AI · OPTIMIZATION · SIH",
          title: "RailMind AI / RailSync AI",
          subtitle: "Indian Railways Automatic Block Planning System",
          description:
            "Integrates TMS, SMMS, TDMS, and COA feeds with Google OR-Tools CP-SAT constraint optimization and XGBoost predictive failure scoring (with SHAP importance) to schedule railway maintenance blocks while maximizing corridor availability.",
          tags: ["FastAPI", "OR-Tools CP-SAT", "XGBoost + React"],
          linkText: "View on GitHub",
          linkUrl: "https://github.com/aaravpatel34",
          localPath: "C:\\train · C:\\RailMind-AI-GitHub-Upload",
          mockupType: "railmind",
        },
        {
          eyebrow: "MARITIME AI · 10 MODULES",
          title: "QuantumFleet AI",
          subtitle: "Quantum-Inspired Fuel Prediction & Green Fleet Optimization",
          description:
            "A 10-module maritime analytics platform combining Bi-LSTM fuel consumption prediction, SHAP feature attribution, and Quantum-Behaved Particle Swarm Optimization (QPSO) for green multi-objective route planning.",
          tags: ["TensorFlow.js", "Bi-LSTM & QPSO", "SHAP"],
          linkText: "Explore repository",
          linkUrl: "https://github.com/aaravpatel34",
          localPath: "C:\\logistic\\quantum",
          mockupType: "quantum",
        },
        {
          eyebrow: "AGRITECH · ML SURVEILLANCE",
          title: "PashuRaksha AI",
          subtitle: "Intelligent Livestock Disease Surveillance",
          description:
            "Early detection and outbreak management platform for farmers and field veterinarians across India, pairing a trained scikit-learn/joblib diagnostic API with a multilingual Leaflet risk map.",
          tags: ["Flask ML API", "Leaflet.js", "Multilingual UI"],
          linkText: "View on GitHub",
          linkUrl: "https://github.com/aaravpatel34",
          localPath: "C:\\animal",
          mockupType: "pashu",
        },
        {
          eyebrow: "RESEARCH · NOV 2026",
          title: "Green AI: Accuracy vs. Energy Cost",
          subtitle: "Co-authored NLP Efficiency Benchmark",
          description:
            "Benchmarked DistilBERT against Twitter-RoBERTa across 1,000 IMDb sentiment inferences using CodeCarbon, identifying a configuration with 8 points higher accuracy and 32.5% lower energy consumption.",
          tags: ["DistilBERT", "CodeCarbon", "NLP Benchmark"],
          note: "Co-authored research study · Nov 2026",
          localPath: "Research Paper",
          mockupType: "greenai",
        },
        {
          eyebrow: "ACOUSTIC ML · 3D LAYOUT",
          title: "AI Home Theater Designer",
          subtitle: "Room Acoustics & Speaker Placement Predictor",
          description:
            "Trained Random Forest classifiers and regressors on synthetic 10k-room acoustic datasets to recommend speaker hardware, wattage, and optimal 3D floorplan layouts.",
          tags: ["Random Forest", "Pandas", "3D Visualization"],
          note: "Generates 3D & floorplan renders",
          localPath: "C:\\home theater",
          mockupType: "theater",
        },
      ],
    },

    {
      id: "computer-vision",
      slug: "computer-vision",
      plaque: "COMPUTER\nVISION",
      title: "Computer Vision",
      tagline: "REAL-TIME DETECTION, TRACKING & SURVEILLANCE",
      bullets: [
        "Real-time RTSP / webcam video stream ingestion",
        "License plate detection & OCR (YOLOv9, CCT OCR, FastALPR)",
        "Facial recognition & access control (YuNet, SFace, CompreFace)",
        "Hand landmark & emotion recognition (MediaPipe, CNNs)",
        "Watchlist alerting, SQLite audit logs & control dashboards",
      ],
      intro:
        "Production-minded computer vision pipelines for live cameras and edge streams: face identification, automatic number plate recognition, gesture-to-speech, and multi-service CCTV analytics.",
      projects: [
        {
          eyebrow: "ANPR / ALPR · SURVEILLANCE",
          title: "SURVEIL-AI",
          subtitle: "Road CCTV Vehicle Number Plate Detection",
          description:
            "End-to-end ANPR pipeline using YOLOv9 plate detection, CLAHE + perspective de-skew preprocessing, Compact Convolutional Transformer (CCT) OCR, multi-frame centroid/IoU consensus tracking, and hotlist alerts.",
          tags: ["YOLOv9 + ONNX", "CCT OCR", "OpenCV + SQLite"],
          note: "Live RTSP, webcam & video dashboard",
          localPath: "C:\\number plate",
          mockupType: "surveil",
        },
        {
          eyebrow: "CCTV ACCESS CONTROL",
          title: "CompreFace Real-Time CCTV System",
          subtitle: "Live Face ID, IN/OUT State Machine & Intruder Alerts",
          description:
            "Built around CompreFace with OpenCV YuNet + SFace 128D embeddings, FastAPI MJPEG/WebSocket streaming, WAL-mode SQLite check-in/out logs, Windows siren/TTS voice alerts, and a 36-point automated test suite.",
          tags: ["YuNet + SFace", "FastAPI + WS", "36/36 Tests Pass"],
          note: "Docker + Windows 1-click launcher",
          localPath: "C:\\CompreFace_1.2.0",
          mockupType: "cctv",
        },
        {
          eyebrow: "ACCESSIBILITY · 90%+ ACCURACY",
          title: "Face, Emotion & Hand Sign Recognition",
          subtitle: "Real-Time Sign-to-Speech & Affective Vision",
          description:
            "Mapped MediaPipe hand landmarks with text-to-speech for 90%+ gesture classification accuracy, paired with a CNN + OpenCV pipeline delivering 95%+ face detection and 85–90% 5-class emotion recognition.",
          tags: ["TensorFlow", "MediaPipe", "OpenCV + Flask"],
          linkText: "View on GitHub",
          linkUrl: "https://github.com/aaravpatel34",
          localPath: "C:\\ai gp c\\face-detection",
          mockupType: "handsign",
        },
        {
          eyebrow: "MICROSERVICES · K8S",
          title: "Enterprise CCTV Intelligence",
          subtitle: "Multi-Camera Distributed Recognition Platform",
          description:
            "7-phase microservices stack orchestrated via Docker Compose and Kubernetes featuring MediaMTX RTSP ingestion, Redis streams, Qdrant vector similarity search, NGINX gateway, and Prometheus + Grafana monitoring.",
          tags: ["Qdrant + Redis", "Docker & K8s", "Prometheus"],
          note: "Multi-camera ingestion & tracking architecture",
          localPath: "C:\\face identifayar tech lead",
          mockupType: "enterprise",
        },
        {
          eyebrow: "ALPR STREAMING",
          title: "FastALPR Live Web Server & FaceGuard",
          subtitle: "Custom ONNX Plate Streamer & Watchlist Guard",
          description:
            "Extended FastALPR with a threaded Flask live-camera web server (`web_app.py`), alongside FaceGuard — a lightweight Dockerized Flask + OpenCV watchlist detection and snapshot alerting tool.",
          tags: ["FastALPR", "Flask Streaming", "Docker"],
          note: "Real-time browser HUD & snapshots",
          localPath: "C:\\fast-alpr · C:\\skills\\face-guard",
          mockupType: "alpr",
        },
      ],
    },

    {
      id: "full-stack",
      slug: "full-stack",
      plaque: "FULL-STACK\nWEB DEV",
      title: "Full-Stack Web",
      tagline: "END TO END, FROM ARCHITECTURE TO LIVE APP",
      bullets: [
        "Modern React 19, Next.js 15 & TypeScript interfaces",
        "Node.js, Express 5, FastAPI & Firebase Cloud Functions",
        "Relational & vector databases (SQLite, PostgreSQL, MySQL, Firestore)",
        "Authentication, JWT sessions & real-time WebSockets",
        "Geospatial mapping (Leaflet.js) & interactive data charts",
      ],
      intro:
        "Full-stack web applications engineered from database schema and REST/WebSocket APIs to responsive, interactive frontends — covering marketplaces, portals, navigation, and remote system tools.",
      projects: [
        {
          eyebrow: "FULL-STACK · REACT 19 + NODE 24",
          title: "RentPartner",
          subtitle: "Flatmate & Shared-Housing Platform for India",
          description:
            "Built with React 19, Vite, Express 5, and built-in node:sqlite with scrypt HttpOnly sessions. Features live lifestyle compatibility %, city/budget/diet filters, bookmarking, and threaded messaging across Indian cities.",
          tags: ["React 19", "Express 5", "node:sqlite"],
          linkText: "View on GitHub",
          linkUrl: "https://github.com/aaravpatel34",
          localPath: "C:\\rantpartner",
          mockupType: "rentpartner",
        },
        {
          eyebrow: "ODOO HACKATHON · FULL-STACK",
          title: "VendorBridge",
          subtitle: "Vendor Procurement & Analytics Suite",
          description:
            "Built for the Odoo hackathon with a React 19 + Recharts + jsPDF frontend and an Express + JWT + SQLite backend for vendor onboarding, invoice tracking, and exportable PDF reports.",
          tags: ["React 19", "JWT + SQLite", "Recharts + jsPDF"],
          note: "Odoo Hackathon submission",
          localPath: "C:\\odoo_temp",
          mockupType: "vendorbridge",
        },
        {
          eyebrow: "GEOSPATIAL · REACT + LEAFLET",
          title: "Night Navigation",
          subtitle: "Dark-Mode Smart Traffic Route Planner",
          description:
            "CartoDB dark-tile navigator powered by OSRM multi-modal routing (driving, cycling, walking) and Nominatim geocoding, offering click-to-pin routing, live traffic estimates, and turn-by-turn directions with zero API keys.",
          tags: ["React + Vite", "Leaflet + OSRM", "Node.js"],
          note: "Zero-key open routing stack",
          localPath: "C:\\AI\\night-navigation",
          mockupType: "nightnav",
        },
        {
          eyebrow: "REMOTE SYSTEMS · TELEGRAM + WS",
          title: "LaptopControl & TechLead Portal",
          subtitle: "Remote Device Telemetry & Firebase Workspace",
          description:
            "LaptopControl combines Node.js, WebSockets, systeminformation, and Telegram Bot API for phone-to-laptop control; TechLead pairs an engineering portal UI with Firebase Cloud Functions & Firestore APIs.",
          tags: ["WebSockets", "Telegram API", "Firebase + Express"],
          note: "Windows autostart + cloud APIs",
          localPath: "C:\\laptop-control · C:\\Users\\DELL\\techlead-backend",
          mockupType: "laptop",
        },
        {
          eyebrow: "DATABASE · MYSQL 3NF",
          title: "Movie Ticket Management DB & AIML Portfolio",
          subtitle: "Normalized 9-Table SQL Schema & Next.js 15 Showcase",
          description:
            "Designed a 3NF MySQL booking database across 9 tables with triggers, stored procedures, and indexing to eliminate redundancy, alongside a Next.js 15 + TypeScript case-study portfolio.",
          tags: ["MySQL 3NF", "Triggers & SPs", "Next.js 15"],
          linkText: "View on GitHub",
          linkUrl: "https://github.com/aaravpatel34",
          localPath: "C:\\portfolio",
          mockupType: "db",
        },
      ],
    },

    {
      id: "hackathons-iot",
      slug: "hackathons-iot",
      plaque: "HACKATHONS\n& IOT",
      title: "Hackathons & IoT",
      tagline: "HARDWARE SENSORS, DISASTER TECH & RAPID SPRINTS",
      bullets: [
        "1st Place, 36-Hour University Hackathon (Apr 2026)",
        "Top 100 Team, Smart India Hackathon Internal Round (Oct 2026)",
        "ISRO Bharatiya Antariksh Hackathon Participant (2026)",
        "ESP32 firmware, WiFi CSI & flow/vibration sensor telemetry",
        "Interactive geospatial & educational web experiences",
      ],
      intro:
        "36-hour hackathon winners, hardware-meets-ML prototypes using ESP32 microcontrollers, disaster logistics dashboards, and creative interactive tools built under tight sprint deadlines.",
      projects: [
        {
          eyebrow: "HARDWARE + RF SENSING · ESP32",
          title: "WiFi Human Scanner",
          subtitle: "X-Ray Vision CSI-Based Human Detection",
          description:
            "Streams Channel State Information (CSI) from custom ESP32 firmware over SerialPort into a Node.js + Socket.IO server to render a real-time X-ray heatmap and people-counter dashboard in the browser.",
          tags: ["ESP32 Firmware", "Socket.IO", "SerialPort + CSI"],
          note: "Supports live hardware & demo mode",
          localPath: "C:\\wifi-scanner",
          mockupType: "wifi",
        },
        {
          eyebrow: "IOT + ML · STREAMLIT",
          title: "Smart Water Leakage Detection",
          subtitle: "Dual-Sensor Anomaly Classifier",
          description:
            "Prototyped real-time pipe leakage detection using ESP32 flow and vibration sensors, training Random Forest and SVM classifiers and streaming live anomaly telemetry to a Streamlit dashboard.",
          tags: ["ESP32", "Random Forest & SVM", "Streamlit"],
          linkText: "View on GitHub",
          linkUrl: "https://github.com/aaravpatel34",
          localPath: "Resume Featured Project",
          mockupType: "water",
        },
        {
          eyebrow: "DISASTER LOGISTICS · 15 DISTRICTS",
          title: "NER SALIIP Logistics Platform",
          subtitle: "North-East India Accessibility & Risk Intelligence",
          description:
            "Interactive Leaflet.js disaster logistics command center covering 15 districts across North-East India with highway risk indices, convoy telemetry, and landslide/flood disruption alerts.",
          tags: ["JavaScript", "Leaflet.js", "Risk Telemetry"],
          note: "15-district corridor coverage",
          localPath: "C:\\logistic",
          mockupType: "saliip",
        },
        {
          eyebrow: "INTERACTIVE TOOLS · STATIC WEB",
          title: "KaliAI Tutor & ManagBot",
          subtitle: "Interactive Terminal Simulator & AI Career Manager",
          description:
            "KaliAI is a browser-based ethical hacking tutor with guided missions and an interactive terminal simulator; ManagBot structures a 6-month AI/ML Engineer roadmap and daily action tracker.",
          tags: ["HTML / CSS / JS", "Interactive UI", "Netlify Deploy"],
          note: "Zero-backend static web apps",
          localPath: "C:\\hack · C:\\managBot",
          mockupType: "kaliai",
        },
      ],
    },
  ],

  milestones: [
    {
      year: "2026",
      range: "NOV 2026 — PRESENT",
      current: true,
      title: "AI & ML Researcher & Independent Builder",
      org: "Green AI Study · Computer Vision & Full-Stack Systems",
      glow: "peach",
      points: [
        "Co-authored 'Green AI: Accuracy vs. Energy Cost', finding DistilBERT achieved 8 points higher accuracy with 32.5% less energy than Twitter-RoBERTa across 1,000 IMDb inferences.",
        "Building real-time CV & full-stack apps including SURVEIL-AI (YOLOv9 ANPR), CompreFace CCTV access control, RentPartner, and WiFi Human Scanner.",
      ],
    },
    {
      year: "2026",
      range: "OCT 2026",
      current: false,
      title: "Top 100 Team — Smart India Hackathon",
      org: "Internal Round · Karnavati University",
      glow: "sage",
      points: [
        "Engineered RailMind AI / RailSync AI for Indian Railways automatic maintenance block planning (SIH26027).",
        "Combined Google OR-Tools CP-SAT constraint optimization with XGBoost predictive failure scoring and SHAP explainability.",
      ],
    },
    {
      year: "2026",
      range: "APR 2026",
      current: false,
      title: "1st Place — 36-Hour University Hackathon",
      org: "Karnavati University · Gandhinagar",
      glow: "periwinkle",
      points: [
        "Won 1st place in a 36-hour engineering sprint, shipping an end-to-end AI application from architecture to live demo.",
        "Built rapid full-stack prototypes across Odoo VendorBridge, QuantumFleet AI, and PashuRaksha AI.",
      ],
    },
    {
      year: "2026",
      range: "MID 2026",
      current: false,
      title: "Participant — ISRO Bharatiya Antariksh Hackathon",
      org: "Geospatial & Applied AI Engineering",
      glow: "amber",
      points: [
        "Developed NER SALIIP, a 15-district disaster logistics & highway risk intelligence platform for North-East India using Leaflet.js.",
        "Prototyped ESP32 + Scikit-Learn hardware-ML pipelines for Smart Water Leakage Detection and WiFi CSI sensing.",
      ],
    },
    {
      year: "2025",
      range: "2025 — 2029 (EXPECTED)",
      current: false,
      title: "B.Tech, Computer Science & Engineering (AI & ML)",
      org: "Unitedworld Institute of Technology, Karnavati University",
      glow: "gold",
      points: [
        "Second-year undergraduate focusing on Machine Learning, Algorithms, OOP (Java), DBMS, Operating Systems, and Linear Algebra.",
        "Actively seeking an AI / ML Engineering internship to apply computer vision, deep learning, and full-stack skills in production.",
      ],
    },
  ],
};
