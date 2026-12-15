export const myProjects = [
  {
    id: 4,
    title: "ComplaintRadar",
    description:
      "A model that scores each consumer financial complaint at intake for monetary relief and a late company response, then fills the weekly review queue by risk instead of arrival order.",
    proof: "Reviewing the riskiest 30% of each week's queue caught 85% of escalations on January to June 2026 complaints never used for fitting.",
    subDescription: {
      general: [
        "Built on 500,000 CFPB consumer complaints with narratives, January 2022 to June 2026.",
        "Compared against a text-only model, a company-history rule and first in, first out ordering on 63,631 held-out 2026 complaints.",
        "Controlled leakage: outcome fields are never features and a check recomputes 300 random feature rows with plain date filters.",
        "Reported limits openly: the dollar savings rest on assumed review costs, and the test numbers are slightly optimistic.",
      ],
      web: [
        "TF-IDF text features and LightGBM models, calibrated on 2025 data.",
        "Monetary relief champion reached 0.393 PR-AUC and 0.909 ROC-AUC on the 2026 test set.",
        "SLA breach champion reached 0.748 PR-AUC and 0.962 ROC-AUC, learning a correction on top of the company's past breach rate.",
        "SHAP summary plots, subgroup recall and drift checks (PSI), served through a FastAPI backend and a Streamlit dashboard.",
      ],
      mobile: null,
    },
    // demo = GitHub repo URL, live = hosted app URL, none yet.
    links: {
      demo: "https://github.com/fury2005-f/ComplaintRadar",
      live: null,
    },
    images: {
      web: "/assets/projects/complaintradar.png",
      mobile: null,
    },
    logo: null,
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/python.svg" },
      { id: 2, name: "LightGBM", path: "/assets/logos/algorithm.png" },
      { id: 3, name: "FastAPI", path: "/assets/logos/algorithm.png" },
      { id: 4, name: "Streamlit", path: "/assets/logos/algorithm.png" },
    ],
  },
  {
    id: 1,
    title: "Predictive Maintenance System",
    description:
      "An end-to-end predictive maintenance pipeline that forecasts equipment failure from time-series sensor data, combining engineered features with tuned classical ML and PyTorch deep learning models.",
    proof: "Tuned XGBoost reached a 0.81 F1-score on the held-out failure class.",
    subDescription: {
      general: [
        "Built a full pipeline from raw sensor ingestion to failure prediction on time-series data.",
        "Engineered custom rolling and statistical features to expose degradation patterns.",
        "Tracked experiments and model versions with Git for reproducible runs.",
      ],
      web: [
        "Trained and tuned XGBoost, LSTM, GRU, and CNN models for remaining-useful-life signals.",
        "Tuned XGBoost reached a 0.81 F1-score on the held-out failure class.",
        "Added SHAP-based explainability to surface the drivers behind each prediction.",
        "Shipped a CLI inference script for real-time failure scoring.",
      ],
      mobile: null,
    },
    links: {
      demo: "https://github.com/fury2005-f/predictive_maintenance",
      download: null,
    },
    images: {
      web: "/assets/projects/predictive-maintenance.png",
      mobile: null,
    },
    logo: null,
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/python.svg" },
      { id: 2, name: "PyTorch", path: "/assets/logos/pytorch.svg" },
      { id: 3, name: "XGBoost", path: "/assets/logos/algorithm.png" },
      { id: 4, name: "Git", path: "/assets/logos/git.svg" },
    ],
  },
  {
    id: 2,
    title: "Sentiment Analysis Dashboard",
    description:
      "A full-stack sentiment analysis dashboard with a Python/Flask REST API backend and a React + Tailwind CSS frontend that visualises live sentiment with interactive charts.",
    proof: "Scored text with NLTK VADER and exposed the results through a REST API.",
    subDescription: {
      general: [
        "Scored text with NLTK VADER and exposed the results through a REST API.",
        "Designed endpoints for post retrieval, aggregate statistics, and custom text analysis.",
        "Deployed on Vercel with an offline fallback mode for resilience.",
      ],
      web: [
        "React + Tailwind CSS frontend with live charts for sentiment trends.",
        "Flask REST API serving analysis, stats, and single-text scoring routes.",
        "Offline fallback keeps the dashboard usable when the API is unreachable.",
      ],
      mobile: null,
    },
    links: {
      demo: "https://github.com/fury2005-f/sentiment-analysis-system",
      live: "https://sentiment-analysis-system-mu.vercel.app",
      download: null,
    },
    images: {
      web: "/assets/projects/sentiment-analysis.png",
      mobile: null,
    },
    logo: null,
    tags: [
      { id: 1, name: "React", path: "/assets/logos/react.svg" },
      { id: 2, name: "Flask", path: "/assets/logos/flask.svg" },
      { id: 3, name: "Tailwind CSS", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "JavaScript", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 3,
    title: "Bank Management System",
    description:
      "A Java Swing desktop application for core banking operations, backed by a MySQL database over JDBC and built following a structured SDLC from design through testing.",
    proof: "Login authentication and balance-validation logic to prevent overdrafts.",
    subDescription: {
      general: [
        "Desktop app for account creation, balance inquiry, deposits, and withdrawals.",
        "Relational schema across customer, account, and admin tables.",
        "Login authentication and balance-validation logic to prevent overdrafts.",
      ],
      web: [
        "Java Swing UI wired to MySQL through JDBC.",
        "Structured SDLC approach: design, build, and test phases.",
        "Admin and customer roles with separate authenticated flows.",
      ],
      mobile: null,
    },
    links: {
      demo: "https://github.com/fury2005-f/bank-management-system",
      download: null,
    },
    images: {
      web: "/assets/projects/bank-management.png",
      mobile: null,
    },
    logo: null,
    tags: [
      { id: 1, name: "Java", path: "/assets/logos/java.svg" },
      { id: 2, name: "MySQL", path: "/assets/logos/mysql.svg" },
      { id: 3, name: "JDBC", path: "/assets/logos/algorithm.png" },
      { id: 4, name: "Git", path: "/assets/logos/git.svg" },
    ],
  },
];


export const mySocials = [
  {
    name: "Github",
    href: "https://github.com/fury2005-f",
    icon: "/assets/socials/github.svg",
  },
  {
    name: "Linkedin",
    href: "https://www.linkedin.com/in/bharath-s",
    icon: "/assets/socials/linkedIn.svg",
  },
  {
    name: "Gmail",
    href: "mailto:bharath2s005@gmail.com",
    icon: "/assets/socials/gmail.svg",
  },
];

export const experiences = [
  {
    title: "B.Tech, Computer Science",
    job: "Jain University, Bangalore",
    date: "2023 - 2027",
    contents: [
      "Pursuing a B.Tech in Computer Science with a CGPA of 8.75/10.",
      "Coursework across Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, DBMS, and Computer Networks.",
      "Built a grounding in the software development lifecycle (SDLC) and applied it across course and personal projects.",
      "Studied AWS cloud fundamentals: EC2, S3, IAM, Lambda, RDS, VPC basics, and CloudWatch.",
    ],
  },
  {
    title: "Smart India Hackathon (SIH)",
    job: "First Round Qualifier",
    date: "2024",
    contents: [
      "Advanced to the second round among thousands of national participants.",
      "Designed and prototyped a working solution within 24 hours in a team setting.",
      "Owned the technical build and presented the prototype to reviewers.",
    ],
  },
  {
    title: "Jain University Hackathon",
    job: "Finalist",
    date: "2024",
    contents: [
      "Selected for the finals and delivered a working prototype under strict time constraints.",
      "Rapid prototyping across frontend, API, and data layers as part of a small team.",
    ],
  },
  {
    title: "Marketing Coordinator",
    job: "Jain University",
    date: "2024 - Present",
    contents: [
      "Coordinated promotional activities across Instagram, WhatsApp, and campus events to maximise engagement.",
      "Ran multi-channel outreach campaigns and tracked their reach across student audiences.",
    ],
  },
];

export const reviews = [
  {
    name: "Arjun",
    username: "@arjun",
    body: "Bharath was our backend anchor at SIH. He had the API up and stable while the rest of us were still sketching screens.",
    img: "https://robohash.org/arjun",
  },
  {
    name: "Priya",
    username: "@priya",
    body: "Clear communicator and calm under a deadline. He broke our hackathon build into tasks and kept everyone unblocked.",
    img: "https://robohash.org/priya",
  },
  {
    name: "Rohan",
    username: "@rohan",
    body: "Paired with him on the sentiment dashboard. The Flask API was clean, documented, and just worked with the React frontend.",
    img: "https://robohash.org/rohan",
  },
  {
    name: "Sneha",
    username: "@sneha",
    body: "He actually enjoys the debugging part. Watched him trace a data leak in the ML pipeline down to a single feature.",
    img: "https://robohash.org/sneha",
  },
  {
    name: "Karthik",
    username: "@karthik",
    body: "Reliable teammate. Picks up unfamiliar tools fast and writes code the rest of the team can read.",
    img: "https://robohash.org/karthik",
  },
  {
    name: "Meera",
    username: "@meera",
    body: "Good instincts for structure. He set up our repo and SDLC flow early and it saved us in the final crunch.",
    img: "https://robohash.org/meera",
  },
  {
    name: "Aditya",
    username: "@aditya",
    body: "Asked him for help with JDBC and MySQL for a class project. Patient explanations, working code by the end of the call.",
    img: "https://robohash.org/aditya",
  },
  {
    name: "Divya",
    username: "@divya",
    body: "Ships end to end, from design to deployment. Our Vercel demo was live because he stayed on it.",
    img: "https://robohash.org/divya",
  },
];
