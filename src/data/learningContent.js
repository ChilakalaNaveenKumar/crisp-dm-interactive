export const learningBoxes = {
  // Phase Level (Level 1)
  'phase-1': {
    id: 'phase-1',
    level: 1,
    position: 'Phase 1',
    primary_answer: "Business Understanding",
    alternatives: [
      "business analysis", "understanding business", "business requirements",
      "business objectives", "stakeholder analysis", "problem definition",
      "business planning", "project scoping", "business intelligence",
      "business needs", "requirements gathering", "business goals"
    ],
    keywords: ["business", "understand", "objective", "requirement", "stakeholder", "problem"],
    hints: [
      "What's the first thing you do in any project?",
      "Think about understanding the... what?",
      "Every project starts with understanding the _____ needs",
      "Business Understanding"
    ],
    validation_weight: {
      exact_match: 1.0,
      keyword_match: 0.8,
      semantic_match: 0.7
    }
  },
  'phase-2': {
    id: 'phase-2',
    level: 1,
    position: 'Phase 2',
    primary_answer: "Data Preparation",
    alternatives: [
      "data preprocessing", "prepare data", "data cleaning", "data collection",
      "data gathering", "data processing", "data transformation", "data setup",
      "data preparation", "preparing data", "data prep"
    ],
    keywords: ["data", "prepare", "clean", "collect", "process", "transform"],
    hints: [
      "After understanding business needs, what do you need to work with?",
      "Getting the _____ ready for analysis",
      "Data _______",
      "Data Preparation"
    ]
  },
  'phase-3': {
    id: 'phase-3',
    level: 1,
    position: 'Phase 3',
    primary_answer: "Modeling",
    alternatives: [
      "model building", "create models", "build model", "modeling phase",
      "model development", "predictive modeling", "data modeling", "analysis",
      "modeling", "model creation", "algorithm development"
    ],
    keywords: ["model", "modeling", "build", "create", "develop", "analysis", "predict"],
    hints: [
      "With clean data, what do you build to solve the business problem?",
      "Creating algorithms and ______",
      "The core analytical phase",
      "Modeling"
    ]
  },
  'phase-4': {
    id: 'phase-4',
    level: 1,
    position: 'Phase 4',
    primary_answer: "Deployment",
    alternatives: [
      "deploy model", "implementation", "production", "model deployment",
      "going live", "operationalization", "rollout", "launch",
      "deployment", "implementing", "production deployment"
    ],
    keywords: ["deploy", "implement", "production", "live", "operational", "launch"],
    hints: [
      "After building models, what's the final step?",
      "Putting models into ______",
      "Making it available to users",
      "Deployment"
    ]
  },

  // Generic Tasks Level (Level 2)
  'task-1': {
    id: 'task-1',
    level: 2,
    position: 'Generic Task 1',
    primary_answer: "Determine Objectives",
    alternatives: [
      "define objectives", "set objectives", "establish goals", "define goals",
      "determine goals", "objective setting", "goal definition", "requirements analysis",
      "determining objectives", "setting objectives", "objective determination"
    ],
    keywords: ["objective", "goal", "determine", "define", "establish", "requirements"],
    hints: [
      "First step in business understanding phase",
      "_____ the project goals",
      "Determine Objectives",
      "Determine Objectives"
    ],
    parent: 'phase-1'
  },
  'task-2': {
    id: 'task-2',
    level: 2,
    position: 'Generic Task 2',
    primary_answer: "Collect Data",
    alternatives: [
      "data collection", "gather data", "acquire data", "obtain data",
      "collect information", "data acquisition", "data gathering", "source data",
      "collecting data", "gathering data", "data sourcing"
    ],
    keywords: ["collect", "gather", "acquire", "obtain", "data", "information"],
    hints: [
      "First step in data preparation phase",
      "_____ the raw data",
      "Collect Data",
      "Collect Data"
    ],
    parent: 'phase-2'
  },
  'task-3': {
    id: 'task-3',
    level: 2,
    position: 'Generic Task 3',
    primary_answer: "Clean Data",
    alternatives: [
      "data cleaning", "cleanse data", "data cleansing", "clean dataset",
      "data preparation", "preprocess data", "data preprocessing", "data quality",
      "cleaning data", "cleansing data", "data cleanup"
    ],
    keywords: ["clean", "cleanse", "preprocess", "prepare", "quality", "data"],
    hints: [
      "Making data ready for analysis",
      "_____ the dataset",
      "Clean Data",
      "Clean Data"
    ],
    parent: 'phase-2'
  },
  'task-4': {
    id: 'task-4',
    level: 2,
    position: 'Generic Task 4',
    primary_answer: "Build Model",
    alternatives: [
      "model building", "create model", "construct model", "develop model",
      "build algorithm", "model development", "model creation", "train model",
      "building model", "creating model", "model construction"
    ],
    keywords: ["build", "create", "develop", "model", "algorithm", "train"],
    hints: [
      "Creating the analytical solution",
      "_____ the predictive model",
      "Build Model",
      "Build Model"
    ],
    parent: 'phase-3'
  },
  'task-5': {
    id: 'task-5',
    level: 2,
    position: 'Generic Task 5',
    primary_answer: "Evaluate Results",
    alternatives: [
      "evaluate model", "assess results", "model evaluation", "validate results",
      "test model", "measure performance", "result analysis", "model assessment",
      "evaluating results", "assessing results", "result evaluation"
    ],
    keywords: ["evaluate", "assess", "validate", "test", "measure", "results", "performance"],
    hints: [
      "Testing the model performance",
      "_____ the model quality",
      "Evaluate Results",
      "Evaluate Results"
    ],
    parent: 'phase-4'
  },

  // Specialized Tasks Level (Level 3)
  'spec-1': {
    id: 'spec-1',
    level: 3,
    position: 'Specialized Task 1',
    primary_answer: "Handle Missing",
    alternatives: [
      "handle missing data", "missing data", "handle missing values", "missing values",
      "deal with missing", "missing data handling", "handle nulls", "null handling",
      "handling missing", "missing value treatment", "imputation"
    ],
    keywords: ["missing", "handle", "null", "impute", "values", "data"],
    hints: [
      "What do you do when data is not available?",
      "Dealing with _____ data",
      "Handle Missing",
      "Handle Missing"
    ],
    parent: 'task-3'
  },
  'spec-2': {
    id: 'spec-2',
    level: 3,
    position: 'Specialized Task 2',
    primary_answer: "Remove Outliers",
    alternatives: [
      "outlier removal", "remove outliers", "outlier detection", "handle outliers",
      "outlier treatment", "anomaly detection", "remove anomalies", "outlier handling",
      "removing outliers", "outlier elimination", "anomaly removal"
    ],
    keywords: ["outlier", "remove", "anomaly", "detection", "handle", "eliminate"],
    hints: [
      "What do you do with extreme values that don't fit?",
      "_____ unusual data points",
      "Remove Outliers",
      "Remove Outliers"
    ],
    parent: 'task-3'
  },
  'spec-3': {
    id: 'spec-3',
    level: 3,
    position: 'Specialized Task 3',
    primary_answer: "Feature Selection",
    alternatives: [
      "select features", "feature selection", "variable selection", "attribute selection",
      "feature engineering", "select variables", "choose features", "feature choice",
      "selecting features", "feature picking", "variable choosing"
    ],
    keywords: ["feature", "select", "variable", "attribute", "choose", "engineering"],
    hints: [
      "Which variables are most important for your model?",
      "Choose the best _____",
      "Feature Selection",
      "Feature Selection"
    ],
    parent: 'task-3'
  },
  'spec-4': {
    id: 'spec-4',
    level: 3,
    position: 'Specialized Task 4',
    primary_answer: "Classification",
    alternatives: [
      "classify", "classification", "categorization", "class prediction",
      "supervised learning", "predict class", "classify data", "classification model",
      "classifying", "categorical prediction", "class assignment"
    ],
    keywords: ["classify", "classification", "class", "category", "predict", "supervised"],
    hints: [
      "Predicting categories or classes",
      "_____ data into groups",
      "Classification",
      "Classification"
    ],
    parent: 'task-4'
  },
  'spec-5': {
    id: 'spec-5',
    level: 3,
    position: 'Specialized Task 5',
    primary_answer: "Clustering",
    alternatives: [
      "cluster", "clustering", "grouping", "segmentation",
      "unsupervised learning", "group data", "cluster analysis", "data clustering",
      "clustering data", "group similar", "segment data"
    ],
    keywords: ["cluster", "group", "segment", "unsupervised", "similar", "analysis"],
    hints: [
      "Grouping similar data points together",
      "_____ similar items",
      "Clustering",
      "Clustering"
    ],
    parent: 'task-4'
  },
  'spec-6': {
    id: 'spec-6',
    level: 3,
    position: 'Specialized Task 6',
    primary_answer: "Validation",
    alternatives: [
      "validate", "validation", "model validation", "cross validation",
      "test validation", "validate model", "validation testing", "model testing",
      "validating", "cross validate", "performance validation"
    ],
    keywords: ["validate", "validation", "test", "cross", "performance", "verify"],
    hints: [
      "Testing if your model works correctly",
      "_____ the model performance",
      "Validation",
      "Validation"
    ],
    parent: 'task-5'
  },

  // Process Instances Level (Level 4)
  'inst-1': {
    id: 'inst-1',
    level: 4,
    position: 'Process Instance 1',
    primary_answer: "Fraud Detection",
    alternatives: [
      "fraud detection", "detect fraud", "fraud analysis", "fraud prevention",
      "fraud identification", "anti-fraud", "fraud monitoring", "fraud screening",
      "detecting fraud", "fraud recognition", "fraudulent detection"
    ],
    keywords: ["fraud", "detect", "prevention", "identification", "monitor", "screen"],
    hints: [
      "Real-world example: Identifying suspicious transactions",
      "_____ Detection",
      "Fraud Detection",
      "Fraud Detection"
    ],
    parent: 'spec-4'
  },
  'inst-2': {
    id: 'inst-2',
    level: 4,
    position: 'Process Instance 2',
    primary_answer: "Customer Segmentation",
    alternatives: [
      "customer segmentation", "segment customers", "customer clustering", "customer groups",
      "market segmentation", "customer analysis", "customer profiling", "client segmentation",
      "segmenting customers", "customer grouping", "customer classification"
    ],
    keywords: ["customer", "segment", "market", "group", "profile", "analysis"],
    hints: [
      "Real-world example: Grouping customers by behavior",
      "_____ Segmentation",
      "Customer Segmentation",
      "Customer Segmentation"
    ],
    parent: 'spec-5'
  },
  'inst-3': {
    id: 'inst-3',
    level: 4,
    position: 'Process Instance 3',
    primary_answer: "Sales Forecast",
    alternatives: [
      "sales forecasting", "forecast sales", "sales prediction", "revenue forecast",
      "demand forecasting", "sales projection", "predict sales", "sales estimation",
      "forecasting sales", "sales predicting", "revenue prediction"
    ],
    keywords: ["sales", "forecast", "predict", "revenue", "demand", "projection"],
    hints: [
      "Real-world example: Predicting future sales numbers",
      "_____ Forecast",
      "Sales Forecast",
      "Sales Forecast"
    ],
    parent: 'spec-4'
  },
  'inst-4': {
    id: 'inst-4',
    level: 4,
    position: 'Process Instance 4',
    primary_answer: "Churn Prediction",
    alternatives: [
      "churn prediction", "predict churn", "customer churn", "churn analysis",
      "retention analysis", "churn modeling", "attrition prediction", "customer retention",
      "predicting churn", "churn forecasting", "retention modeling"
    ],
    keywords: ["churn", "predict", "retention", "attrition", "customer", "analysis"],
    hints: [
      "Real-world example: Predicting which customers will leave",
      "_____ Prediction",
      "Churn Prediction",
      "Churn Prediction"
    ],
    parent: 'spec-4'
  },
  'inst-5': {
    id: 'inst-5',
    level: 4,
    position: 'Process Instance 5',
    primary_answer: "Risk Assessment",
    alternatives: [
      "risk assessment", "assess risk", "risk analysis", "risk evaluation",
      "risk modeling", "credit risk", "risk prediction", "risk management",
      "assessing risk", "risk scoring", "risk calculation"
    ],
    keywords: ["risk", "assess", "evaluation", "credit", "management", "scoring"],
    hints: [
      "Real-world example: Evaluating loan default probability",
      "_____ Assessment",
      "Risk Assessment",
      "Risk Assessment"
    ],
    parent: 'spec-4'
  },
  'inst-6': {
    id: 'inst-6',
    level: 4,
    position: 'Process Instance 6',
    primary_answer: "Price Optimization",
    alternatives: [
      "price optimization", "optimize price", "pricing strategy", "dynamic pricing",
      "price modeling", "revenue optimization", "pricing analysis", "optimal pricing",
      "optimizing price", "price setting", "pricing optimization"
    ],
    keywords: ["price", "optimize", "pricing", "revenue", "strategy", "dynamic"],
    hints: [
      "Real-world example: Finding the best price for maximum profit",
      "_____ Optimization",
      "Price Optimization",
      "Price Optimization"
    ],
    parent: 'spec-4'
  }
}

// Answer validation engine
export class AnswerValidator {
  static validateAnswer(userInput, boxData) {
    const input = userInput.toLowerCase().trim()
    if (!input) return { score: 0, feedback: "Please enter an answer", type: "EMPTY" }

    // Exact match
    if (input === boxData.primary_answer.toLowerCase()) {
      return {
        score: 1.0,
        feedback: "Perfect! Exactly right! 🎉",
        type: "PERFECT"
      }
    }

    // Alternative answers
    const alternativeMatch = boxData.alternatives?.find(alt =>
      input === alt.toLowerCase() ||
      input.includes(alt.toLowerCase()) ||
      alt.toLowerCase().includes(input)
    )
    if (alternativeMatch) {
      return {
        score: 0.9,
        feedback: `Excellent! "${alternativeMatch}" is absolutely correct! ✨`,
        type: "EXCELLENT"
      }
    }

    // Keyword matching
    const keywordScore = this.calculateKeywordScore(input, boxData.keywords)
    if (keywordScore > 0.6) {
      return {
        score: keywordScore,
        feedback: `You're on the right track! Think about "${boxData.primary_answer}"`,
        type: "CLOSE",
        hint: this.getProgressiveHint(boxData, 1)
      }
    }

    // Semantic similarity (basic implementation)
    const semanticScore = this.calculateSemanticScore(input, boxData)
    if (semanticScore > 0.4) {
      return {
        score: semanticScore,
        feedback: "You're thinking in the right area...",
        type: "PARTIAL",
        hint: this.getProgressiveHint(boxData, 2)
      }
    }

    return {
      score: 0,
      feedback: "Not quite right. Try again!",
      type: "INCORRECT",
      hint: this.getProgressiveHint(boxData, 0)
    }
  }

  static calculateKeywordScore(input, keywords) {
    if (!keywords) return 0
    const matchedKeywords = keywords.filter(keyword =>
      input.includes(keyword.toLowerCase())
    )
    return matchedKeywords.length / keywords.length
  }

  static calculateSemanticScore(input, boxData) {
    // Simple semantic matching based on common words
    const inputWords = input.split(' ')
    const answerWords = boxData.primary_answer.toLowerCase().split(' ')

    let matches = 0
    inputWords.forEach(word => {
      if (answerWords.some(answerWord =>
        answerWord.includes(word) || word.includes(answerWord)
      )) {
        matches++
      }
    })

    return matches / Math.max(inputWords.length, answerWords.length)
  }

  static getProgressiveHint(boxData, level) {
    if (!boxData.hints || level >= boxData.hints.length) {
      return boxData.hints?.[boxData.hints.length - 1] || "Think about the context..."
    }
    return boxData.hints[level]
  }
}

// Learning modes configuration
export const learningModes = {
  GUIDED: {
    id: 'GUIDED',
    name: "Guided Learning",
    description: "Hints and highlights show you the way",
    icon: "🎯",
    color: "#3498db",
    features: [
      "Progressive hints",
      "Mistake forgiveness",
      "Auto-progression",
      "Learning support"
    ],
    hints: true,
    mistakes_allowed: true,
    auto_progression: true,
    timer: false
  },
  PRACTICE: {
    id: 'PRACTICE',
    name: "Practice Mode",
    description: "Test your knowledge with immediate feedback",
    icon: "💪",
    color: "#e67e22",
    features: [
      "Immediate feedback",
      "Multiple attempts",
      "Progress tracking",
      "Self-paced learning"
    ],
    hints: false,
    mistakes_allowed: true,
    auto_progression: false,
    timer: false
  },
  ASSESSMENT: {
    id: 'ASSESSMENT',
    name: "Assessment Mode",
    description: "Complete mastery test - build the entire methodology",
    icon: "🏆",
    color: "#e74c3c",
    features: [
      "Timed challenge",
      "No hints allowed",
      "Certification ready",
      "Mastery validation"
    ],
    hints: false,
    mistakes_allowed: false,
    timer: true,
    time_limit: 900 // 15 minutes
  }
}
