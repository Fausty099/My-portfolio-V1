export const PROJECTS = [
  {
    slug: "llmops-rag-telemetry-pipeline",
    title: "LLMOps RAG Telemetry Pipeline",
    year: "2026",
    category: "Data & LLMOps",
    featured: true,
    metric: "Medallion · DuckDB · Docker",
    summary:
      "End-to-end observability and telemetry pipeline for Retrieval-Augmented Generation systems, featuring PII redaction, automated quality checks, and a Streamlit analytics layer.",
    stack: ["Python", "DuckDB", "Pydantic v2", "Docker", "Streamlit", "GitHub Actions"],
    repoUrl: "https://github.com/Fausty099/llmops-rag-telemetry-pipeline",
    problem:
      "Production RAG applications often fail silently through retrieval drift, latency spikes, or leaked PII. Teams need structured telemetry that links retrieval quality directly to user feedback.",
    approach:
      "Designed a Bronze-Silver-Gold Medallion architecture containerized with Docker. Raw inference logs are validated with Pydantic v2, scrubbed for PII, transformed in DuckDB, and surfaced in a Streamlit dashboard with CI checks.",
    outcome:
      "Open-sourced with an MIT license and contributor guide. Surface-level telemetry uncovered clear retrieval-threshold breakpoints driving negative user feedback.",
  },
  {
    slug: "fintech-mobile-money-ingestion",
    title: "Multi-Channel FinTech Mobile Money Ingestion Pipeline",
    year: "2026",
    category: "Data & LLMOps",
    featured: true,
    metric: "4,739 clean rows · 13/13 checks",
    summary:
      "Multi-source financial data ingestion and reconciliation pipeline harmonizing JSON API logs, POS CSVs, Excel fee schedules, and SQLite KYC records into an audit-ready ledger.",
    stack: ["Python", "Pandas", "SQLite", "SQL", "Data Validation"],
    repoUrl: "https://github.com/Fausty099/Multi-Channel-FinTech-Mobile-Money-Ingestion-Pipeline",
    problem:
      "Mobile money operations generate fragmented records across APIs, point-of-sale terminals, and static spreadsheets, causing ledger mismatches and manual reconciliation delays.",
    approach:
      "Built a deterministic ingestion workflow that normalizes schemas across four distinct file formats, applies fee-schedule lookups, joins KYC metadata, and runs 13 automated reconciliation assertions.",
    outcome:
      "Harmonized 5,000 raw multi-channel records into 4,739 clean, deduplicated ledger rows with a 100% pass rate across all 13 automated audit checks.",
  },
  {
    slug: "silo-conflict-escalation-modeling",
    title: "SILO — Spatiotemporal Conflict & Socio-Environmental Modeling",
    year: "2026",
    category: "Machine Learning",
    featured: true,
    metric: "5 ML models · 2012–2023",
    summary:
      "Spatiotemporal modeling pipeline benchmarking five machine learning architectures across a 24-feature socio-environmental dataset spanning 2012 to 2023.",
    stack: ["Python", "Scikit-Learn", "XGBoost", "Pandas", "SHAP", "Matplotlib"],
    repoUrl: "https://github.com/Fausty099/SILO-oil-community-risk",
    problem:
      "Forecasting conflict escalation from socio-environmental indicators is constrained by small, high-dimensional datasets where complex models easily overfit.",
    approach:
      "Structured a 63-row, 24-feature spatiotemporal dataset and benchmarked Logistic Regression, Random Forest, XGBoost, SVM, and MLP under strict cross-validation with feature-importance interpretability.",
    outcome:
      "Established a reproducible baseline comparing linear, tree-based, and neural approaches for low-sample socio-environmental risk modeling.",
  },
  {
    slug: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection Pipeline",
    year: "2026",
    category: "Machine Learning",
    featured: false,
    metric: "96.10% Precision · 0.8517 MCC",
    summary:
      "Imbalanced classification pipeline designed to detect fraudulent transactions while minimizing false positives.",
    stack: ["Python", "Scikit-Learn", "XGBoost", "SMOTE", "Seaborn"],
    repoUrl: "https://github.com/Fausty099/Fraud-detection.py",
    problem:
      "Standard accuracy metrics are misleading on heavily imbalanced fraud datasets where legitimate transactions vastly outnumber fraudulent ones.",
    approach:
      "Applied stratified splitting, class-imbalance handling, and threshold tuning evaluated against Precision, Recall, F1-score, and Matthews Correlation Coefficient (MCC).",
    outcome:
      "Achieved 0.9995 accuracy, 0.9610 precision, 0.7551 recall, 0.8457 F1-score, and 0.8517 MCC.",
  },
  {
    slug: "automated-fake-news-classification",
    title: "Automated Fake News Classification",
    year: "2026",
    category: "Machine Learning",
    featured: false,
    metric: "90% Accuracy · 0.93 F1",
    summary:
      "End-to-end NLP classification workflow using TF-IDF vectorization and supervised linear models to flag misinformation.",
    stack: ["Python", "NLTK", "Scikit-Learn", "TF-IDF", "Logistic Regression"],
    repoUrl: "https://github.com/Fausty099/Fake-News-Prediction-Model",
    problem:
      "High-volume text streams require fast, interpretable NLP pipelines that can separate credible reporting from fabricated claims without heavy GPU overhead.",
    approach:
      "Built a text preprocessing pipeline (tokenization, stopword removal, lemmatization) paired with TF-IDF feature extraction and Logistic Regression.",
    outcome:
      "Delivered 90% overall accuracy and a 0.93 F1-score on fake news detection.",
  },
  
];

export const CATEGORIES = ["All", "Data & LLMOps", "Machine Learning", "Software"];