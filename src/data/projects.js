export const PROJECT_CATEGORIES = [
  'All Projects',
  'Data Science',
  'Machine Learning',
  'Artificial Intelligence / NLP',
  'Computer Vision',
];

export const PROJECTS_DATA = [
  {
    id: 'databuddy',
    slug: 'databuddy',
    name: 'DataBuddy',
    category: 'Data Science',
    featured: true,
    shortDescription:
      'An interactive data analysis and machine learning application with dataset exploration, data quality analysis, cleaning, visualization and export capabilities.',
    detailedDescription:
      'DataBuddy is an end-to-end interactive data science web application built with Streamlit. It streamlines exploratory data analysis (EDA), automated missing-value and outlier diagnostics, configurable data preprocessing pipelines, interactive Plotly charts, baseline Scikit-learn model training, and clean dataset/report exports.',
    technologies: ['Python', 'Streamlit', 'Pandas', 'Scikit-learn', 'Plotly'],
    githubUrl: 'https://github.com/mishrasaurabh1211-ai/databuddy',
    liveDemoUrl: 'https://databuddy-shak53bm2sf9r5zoztqv4j.streamlit.app/',
    thumbnail: {
      src: '/images/projects/databuddy.png',
      accentGradient: 'linear-gradient(135deg, #1d4ed8 0%, #0f172a 100%)',
      badge: 'EDA & AutoML App',
    },
    overview: {
      problemStatement:
        'Initial dataset auditing, missing-value handling, feature encoding, and baseline model validation often require repetitive boilerplate code before domain-specific modeling can even begin.',
      objectives: [
        'Provide a unified interactive interface for rapid exploratory data analysis and data quality auditing.',
        'Enable configurable, reproducible data cleaning and preprocessing without manual script rewrites.',
        'Allow users to visualize feature distributions, train baseline Scikit-learn models, and export cleaned datasets.',
      ],
      motivation:
        'Developed to accelerate early-stage tabular data workflows and make structured data profiling, visual diagnostics, and baseline experimentation accessible in one modular application.',
    },
    technicalImplementation: {
      workflow:
        'Dataset Upload & Schema Detection → Automated Data Quality & Missingness Audit → Interactive Cleaning & Feature Transformation → Plotly Visual Exploration → Baseline Scikit-learn Training & Export.',
      dataPreparation:
        'Supports CSV/tabular ingestion with automated column type inference (numerical vs. categorical), missing-value imputation strategies, duplicate removal, outlier inspection, and feature scaling/encoding.',
      modelsAndAlgorithms:
        'Integrates Scikit-learn classification and regression pipelines with train/test splitting and standardized evaluation reporting alongside interactive Plotly diagnostics.',
    },
    keyFeatures: [
      'Automated dataset profiling, schema inspection, and missing-value diagnostics',
      'Interactive data cleaning, encoding, and scaling workflows',
      'Dynamic Plotly visual exploration across distributions and correlations',
      'Baseline Scikit-learn model evaluation and cleaned dataset export',
    ],
    contributions: [
      'Architected the modular multi-stage Streamlit application separating data ingestion, preprocessing, visualization, and modeling.',
      'Implemented interactive Plotly visualization modules and downloadable cleaned dataset exports.',
    ],
    results: [
      'Published as an open-source, modular Streamlit application on GitHub and deployed live on Streamlit Community Cloud.',
    ],
    media: [],
  },
  {
    id: 'bengali-llm-evaluation',
    slug: 'bengali-llm-evaluation',
    name: 'Bengali LLM Evaluation',
    category: 'Artificial Intelligence / NLP',
    featured: true,
    shortDescription:
      'Research project evaluating large language models on Bengali academic and technical question answering across five STEM subjects.',
    detailedDescription:
      'A systematic natural language processing benchmark study evaluating Large Language Models and Small Language Models on Bengali academic and technical question answering across five STEM subjects. Built structured evaluation pipelines to measure reasoning, domain comprehension, and generation fidelity in low-resource Bengali technical contexts.',
    technologies: ['Python', 'NLP', 'LLMs', 'Gemini API', 'Pandas'],
    githubUrl: null,
    liveDemoUrl: null,
    thumbnail: {
      src: '/images/projects/bengali-llm.png',
      accentGradient: 'linear-gradient(135deg, #0369a1 0%, #0f172a 100%)',
      badge: 'NLP Research Benchmark',
    },
    overview: {
      problemStatement:
        'While modern language models perform strongly on English STEM benchmarks, rigorous subject-level evaluation for Bengali academic and technical question answering remains underrepresented.',
      objectives: [
        'Construct a structured Bengali technical question-answering benchmark spanning five STEM subjects.',
        'Evaluate and compare LLM reasoning, terminology accuracy, and explanatory clarity in Bengali.',
        'Identify subject-specific failure modes across low-resource technical prompts.',
      ],
      motivation:
        'Created to systematically assess how well contemporary language models handle academic STEM concepts in Bengali and to provide reproducible subject-wise benchmarking.',
    },
    technicalImplementation: {
      workflow:
        'Subject-wise Bengali STEM Q&A Curation → Standardized Prompt Formatting → Automated Inference via Gemini API & Python → Structured Response Logging & Pandas Comparative Analysis.',
      dataPreparation:
        'Organized academic and technical questions across five STEM domains in Bengali, standardizing prompt templates, Unicode text normalization, and ground-truth reference mappings.',
      modelsAndAlgorithms:
        'Evaluated Large Language Models using controlled zero-shot/structured prompting via the Gemini API and Python evaluation scripts, analyzing outputs across subject categories in Pandas.',
    },
    keyFeatures: [
      'Curated Bengali academic and technical Q&A benchmark spanning five STEM subjects',
      'Automated prompt orchestration and response evaluation via Gemini API and Python',
      'Comparative error analysis across model architectures and subject domains',
      'Structured Pandas evaluation reporting for reproducible academic benchmarking',
    ],
    contributions: [
      'Designed the five-subject Bengali STEM evaluation schema and automated inference pipeline.',
      'Built Pandas-based evaluation notebooks to aggregate cross-subject performance and error patterns.',
    ],
    results: [
      'Developed structured multi-subject Bengali STEM evaluation dataset and benchmark framework.',
    ],
    media: [],
  },
  {
    id: 'flipkart-csat-prediction',
    slug: 'flipkart-csat-prediction',
    name: 'Flipkart CSAT Prediction',
    category: 'Machine Learning',
    featured: true,
    shortDescription:
      'Machine learning project focused on predicting customer satisfaction using customer interaction and order-related information.',
    detailedDescription:
      'End-to-end supervised machine learning pipeline designed to predict customer satisfaction (CSAT) scores from customer support interaction logs, channel metadata, response turnaround times, and order attributes. Incorporates VADER sentiment feature engineering, SMOTE class-imbalance handling, and gradient-boosted classification with XGBoost.',
    technologies: ['Python', 'Pandas', 'XGBoost', 'SMOTE', 'VADER'],
    githubUrl: null,
    liveDemoUrl: null,
    thumbnail: {
      src: '/images/projects/flipkart-csat.png',
      accentGradient: 'linear-gradient(135deg, #1e40af 0%, #111827 100%)',
      badge: 'Tabular & Sentiment ML',
    },
    overview: {
      problemStatement:
        'E-commerce support teams need proactive visibility into customer dissatisfaction drivers across high-volume support tickets, where satisfaction ratings are often heavily skewed and influenced by operational delays.',
      objectives: [
        'Predict customer satisfaction outcomes using pre-rating interaction, operational, and order features.',
        'Engineer leakage-safe text and temporal features from customer support logs.',
        'Address severe class imbalance across CSAT score tiers during model training.',
      ],
      motivation:
        'Built to apply structured tabular feature engineering, NLP sentiment scoring, and imbalance-aware gradient boosting to real-world customer support operations data.',
    },
    technicalImplementation: {
      workflow:
        'Raw Support & Order Log Cleaning → Temporal & VADER Sentiment Feature Engineering → Leakage Prevention Audit → Train/Test Split & SMOTE Resampling → XGBoost Training & Feature Importance Analysis.',
      dataPreparation:
        'Cleaned missing support timestamps, computed response-time deltas, extracted VADER sentiment polarity scores from interaction text, encoded categorical support channels, and applied SMOTE strictly within training folds.',
      modelsAndAlgorithms:
        'Trained XGBoost gradient-boosted decision trees alongside baseline classifiers to handle mixed tabular operational features and engineered sentiment signals.',
    },
    keyFeatures: [
      'Feature engineering across support turnaround times, interaction channels, and order metadata',
      'VADER sentiment polarity extraction on customer support text fields while preventing target leakage',
      'Class-imbalance mitigation using SMOTE resampling on minority CSAT tiers',
      'Gradient-boosted classification and feature importance analysis using XGBoost',
    ],
    contributions: [
      'Engineered temporal turnaround metrics and VADER sentiment features from support records.',
      'Implemented leakage-safe SMOTE resampling and XGBoost hyperparameter tuning.',
    ],
    results: [
      'Built leakage-safe preprocessing and multi-class CSAT prediction workflow.',
    ],
    media: [],
  },
  {
    id: 'edge-ai-pothole-detection',
    slug: 'edge-ai-pothole-detection',
    name: 'Edge AI Pothole Detection',
    category: 'Computer Vision',
    featured: true,
    shortDescription:
      'Computer vision project exploring pothole detection and model inference on an edge device.',
    detailedDescription:
      'Real-time road surface anomaly and pothole detection system engineered for resource-constrained edge deployment on Raspberry Pi hardware. Focuses on object detection model optimization, ONNX runtime export, and low-latency inference pipelines for embedded road monitoring.',
    technologies: ['Python', 'Computer Vision', 'Raspberry Pi', 'ONNX'],
    githubUrl: null,
    liveDemoUrl: null,
    thumbnail: {
      src: '/images/projects/edge-pothole.png',
      accentGradient: 'linear-gradient(135deg, #1d4ed8 0%, #090d18 100%)',
      badge: 'Edge Vision & ONNX',
    },
    overview: {
      problemStatement:
        'Cloud-dependent road inspection systems suffer from network latency and bandwidth constraints, requiring lightweight computer vision models capable of running locally on embedded edge hardware.',
      objectives: [
        'Detect road potholes accurately from camera frames using an object detection pipeline.',
        'Convert and optimize trained vision weights into ONNX format for portable edge execution.',
        'Validate end-to-end inference execution on Raspberry Pi hardware.',
      ],
      motivation:
        'Explored to bridge deep-learning object detection with constrained edge deployment, focusing on runtime portability and efficient frame inference.',
    },
    technicalImplementation: {
      workflow:
        'Road Image Dataset Preparation → Object Detection Training → ONNX Graph Export & Optimization → Raspberry Pi Runtime Deployment → Live Frame Inference Pipeline.',
      dataPreparation:
        'Prepared annotated road-surface imagery with bounding-box normalization, input resolution resizing, and frame preprocessing aligned with edge compute constraints.',
      modelsAndAlgorithms:
        'Utilized deep-learning object detection exported to ONNX Runtime for lightweight CPU inference on Raspberry Pi.',
    },
    keyFeatures: [
      'Real-time road anomaly and pothole object detection pipeline in Python',
      'Model export and runtime optimization via ONNX for edge CPU execution',
      'Deployment and inference benchmarking on Raspberry Pi hardware',
      'Lightweight frame preprocessing for continuous road-monitoring feeds',
    ],
    contributions: [
      'Built the Python inference pipeline executing ONNX models on Raspberry Pi.',
      'Streamlined frame preprocessing and bounding-box postprocessing for edge execution.',
    ],
    results: [
      'Engineered an ONNX-optimized computer vision inference pipeline tailored for Raspberry Pi.',
    ],
    media: [],
  },
];
