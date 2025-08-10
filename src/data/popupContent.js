export const popupContent = {
  // Phase Level
  'phase-1': {
    title: 'Business Understanding',
    subtitle: 'Phase 1 - Foundation',
    description: 'Understand business objectives and define data mining goals',
    keyPoints: [
      'Determine business objectives',
      'Assess current situation',
      'Define data mining goals',
      'Produce project plan'
    ],
    realWorldExample: 'A retail company wants to understand customer churn patterns to improve retention strategies.',
    nextSteps: 'This phase leads to → Determine Objectives task',
    tips: 'Start with stakeholder interviews to understand true business needs before diving into technical solutions.',
    level: 1,
    color: '#3498db'
  },
  'phase-2': {
    title: 'Data Preparation',
    subtitle: 'Phase 2 - Data Foundation',
    description: 'Collect, clean, and prepare data for modeling',
    keyPoints: [
      'Data collection from sources',
      'Data cleaning and quality',
      'Feature engineering',
      'Data transformation'
    ],
    realWorldExample: 'Cleaning customer transaction data, handling missing values, and creating meaningful features for analysis.',
    nextSteps: 'This phase leads to → Collect Data and Clean Data tasks',
    tips: 'Data preparation often takes 60-80% of project time - plan accordingly.',
    level: 1,
    color: '#27ae60'
  },
  'phase-3': {
    title: 'Modeling',
    subtitle: 'Phase 3 - Core Analysis',
    description: 'Select and apply modeling techniques to prepared data',
    keyPoints: [
      'Select modeling technique',
      'Build and train models',
      'Parameter optimization',
      'Model validation'
    ],
    realWorldExample: 'Testing different algorithms (Random Forest, SVM, Neural Networks) to predict customer behavior.',
    nextSteps: 'This phase leads to → Build Model task',
    tips: 'Try multiple modeling approaches - the first one rarely gives the best results.',
    level: 1,
    color: '#e74c3c'
  },
  'phase-4': {
    title: 'Deployment',
    subtitle: 'Phase 4 - Implementation',
    description: 'Deploy model and monitor its performance in production',
    keyPoints: [
      'Deploy model to production',
      'Monitor model performance',
      'Maintain and update model',
      'Document learnings'
    ],
    realWorldExample: 'Implementing the churn prediction model in the CRM system with real-time monitoring dashboard.',
    nextSteps: 'This phase leads to → Evaluate Results task',
    tips: 'Plan for model monitoring and retraining from day one - models degrade over time.',
    level: 1,
    color: '#9b59b6'
  },

  // Generic Tasks Level
  'task-1': {
    title: 'Determine Objectives',
    subtitle: 'Generic Task - Strategic Planning',
    description: 'Define clear, measurable business and data mining objectives',
    keyPoints: [
      'Business success criteria',
      'Data mining success criteria',
      'Risk assessment',
      'Resource planning'
    ],
    realWorldExample: 'Objective: Reduce customer churn by 15% within 6 months by identifying at-risk customers with 85% accuracy.',
    nextSteps: 'This task leads to → Handle Missing (data quality assessment)',
    tips: 'Make objectives SMART: Specific, Measurable, Achievable, Relevant, Time-bound.',
    level: 2,
    color: '#3498db'
  },
  'task-2': {
    title: 'Collect Data',
    subtitle: 'Generic Task - Data Acquisition',
    description: 'Gather relevant data from various sources',
    keyPoints: [
      'Identify data sources',
      'Data extraction methods',
      'Data integration strategy',
      'Initial data assessment'
    ],
    realWorldExample: 'Collecting customer data from CRM, transaction history from database, and web analytics from Google Analytics.',
    nextSteps: 'This task leads to → Remove Outliers (data cleaning)',
    tips: 'Document data lineage - you\'ll need to trace data origins later.',
    level: 2,
    color: '#27ae60'
  },
  'task-3': {
    title: 'Clean Data',
    subtitle: 'Generic Task - Data Quality',
    description: 'Improve data quality through cleaning and preprocessing',
    keyPoints: [
      'Handle missing values',
      'Remove duplicates',
      'Correct inconsistencies',
      'Standardize formats'
    ],
    realWorldExample: 'Removing duplicate customer records, standardizing date formats, and imputing missing age values.',
    nextSteps: 'This task leads to → Feature Selection and Classification',
    tips: 'Keep track of all cleaning steps - reproducibility is crucial.',
    level: 2,
    color: '#e67e22'
  },
  'task-4': {
    title: 'Build Model',
    subtitle: 'Generic Task - Model Creation',
    description: 'Construct and train predictive or descriptive models',
    keyPoints: [
      'Algorithm selection',
      'Model training',
      'Parameter tuning',
      'Cross-validation'
    ],
    realWorldExample: 'Training a Random Forest classifier to predict customer churn with hyperparameter optimization.',
    nextSteps: 'This task leads to → Clustering (model refinement)',
    tips: 'Start simple, then increase complexity - baseline models are valuable.',
    level: 2,
    color: '#e74c3c'
  },
  'task-5': {
    title: 'Evaluate Results',
    subtitle: 'Generic Task - Performance Assessment',
    description: 'Assess model performance and business value',
    keyPoints: [
      'Model performance metrics',
      'Business impact assessment',
      'Statistical significance',
      'Deployment readiness'
    ],
    realWorldExample: 'Evaluating churn model with precision/recall metrics and calculating ROI from retention campaigns.',
    nextSteps: 'This task leads to → Validation (final verification)',
    tips: 'Evaluate both technical performance and business impact.',
    level: 2,
    color: '#9b59b6'
  },

  // Specialized Tasks Level
  'spec-1': {
    title: 'Handle Missing',
    subtitle: 'Specialized Task - Data Quality',
    description: 'Specific techniques for dealing with missing data',
    keyPoints: [
      'Missing data patterns analysis',
      'Imputation strategies',
      'Deletion criteria',
      'Impact assessment'
    ],
    realWorldExample: 'Using KNN imputation for missing customer income data while analyzing if missingness correlates with churn.',
    nextSteps: 'Enables → Fraud Detection and Customer Segmentation projects',
    tips: 'Understand WHY data is missing before deciding how to handle it.',
    level: 3,
    color: '#16a085'
  },
  'spec-2': {
    title: 'Remove Outliers',
    subtitle: 'Specialized Task - Data Cleaning',
    description: 'Identify and handle outliers appropriately',
    keyPoints: [
      'Outlier detection methods',
      'Statistical thresholds',
      'Domain expertise integration',
      'Impact on model performance'
    ],
    realWorldExample: 'Identifying customers with unusually high transaction amounts - are they VIPs or data errors?',
    nextSteps: 'Enables → Customer Segmentation (clean profiles)',
    tips: 'Outliers might be your most interesting data points - investigate before removing.',
    level: 3,
    color: '#27ae60'
  },
  'spec-3': {
    title: 'Feature Selection',
    subtitle: 'Specialized Task - Feature Engineering',
    description: 'Select most relevant features for modeling',
    keyPoints: [
      'Feature importance ranking',
      'Correlation analysis',
      'Dimensionality reduction',
      'Domain knowledge integration'
    ],
    realWorldExample: 'Selecting top 20 features from 200+ customer attributes using mutual information and business expertise.',
    nextSteps: 'Enables → Sales Forecast (optimized features)',
    tips: 'More features doesn\'t always mean better models - focus on quality.',
    level: 3,
    color: '#f39c12'
  },
  'spec-4': {
    title: 'Classification',
    subtitle: 'Specialized Task - Supervised Learning',
    description: 'Predict categorical outcomes using labeled data',
    keyPoints: [
      'Algorithm selection',
      'Class imbalance handling',
      'Evaluation metrics',
      'Threshold optimization'
    ],
    realWorldExample: 'Predicting whether customers will churn (Yes/No) using logistic regression or random forest.',
    nextSteps: 'Enables → Churn Prediction (classification application)',
    tips: 'Pay attention to class imbalance - accuracy alone can be misleading.',
    level: 3,
    color: '#e74c3c'
  },
  'spec-5': {
    title: 'Clustering',
    subtitle: 'Specialized Task - Unsupervised Learning',
    description: 'Group similar data points without labels',
    keyPoints: [
      'Distance metrics selection',
      'Optimal cluster number',
      'Cluster interpretation',
      'Validation methods'
    ],
    realWorldExample: 'Grouping customers into segments based on purchasing behavior using K-means clustering.',
    nextSteps: 'Enables → Risk Assessment (risk groups)',
    tips: 'Clustering results should make business sense - involve domain experts.',
    level: 3,
    color: '#9b59b6'
  },
  'spec-6': {
    title: 'Validation',
    subtitle: 'Specialized Task - Model Verification',
    description: 'Verify model performance and reliability',
    keyPoints: [
      'Cross-validation strategies',
      'Hold-out testing',
      'Performance stability',
      'Bias detection'
    ],
    realWorldExample: 'Testing churn model on unseen data from different time periods to ensure temporal stability.',
    nextSteps: 'Enables → Price Optimization (validated models)',
    tips: 'Validation should simulate real-world deployment conditions.',
    level: 3,
    color: '#34495e'
  },

  // Process Instances Level
  'inst-1': {
    title: 'Fraud Detection',
    subtitle: 'Process Instance - Financial Security',
    description: 'Real-world implementation of fraud detection system',
    keyPoints: [
      'Transaction monitoring',
      'Real-time scoring',
      'False positive management',
      'Regulatory compliance'
    ],
    realWorldExample: 'Implemented at XYZ Bank: 40% reduction in fraud losses, 99.95% transaction processing accuracy.',
    nextSteps: 'Success metrics: Fraud detection rate, false positive rate, processing time',
    tips: 'Balance security with customer experience - too many false alarms hurt UX.',
    level: 4,
    color: '#c0392b'
  },
  'inst-2': {
    title: 'Customer Segmentation',
    subtitle: 'Process Instance - Marketing Strategy',
    description: 'Actual customer segmentation project implementation',
    keyPoints: [
      'Behavioral segmentation',
      'Campaign personalization',
      'Segment profiling',
      'ROI measurement'
    ],
    realWorldExample: 'Retail project: 5 distinct customer segments, 25% increase in campaign effectiveness.',
    nextSteps: 'Success metrics: Segment distinctiveness, campaign response rates, revenue impact',
    tips: 'Segments should be actionable - if you can\'t treat them differently, why segment?',
    level: 4,
    color: '#16a085'
  },
  'inst-3': {
    title: 'Sales Forecast',
    subtitle: 'Process Instance - Business Planning',
    description: 'Production sales forecasting system',
    keyPoints: [
      'Demand prediction',
      'Seasonal adjustments',
      'Inventory optimization',
      'Forecast accuracy tracking'
    ],
    realWorldExample: 'Manufacturing company: 15% improvement in forecast accuracy, $2M inventory reduction.',
    nextSteps: 'Success metrics: Forecast accuracy (MAPE), inventory turnover, stockout reduction',
    tips: 'Communicate forecast uncertainty - point estimates are rarely enough.',
    level: 4,
    color: '#27ae60'
  },
  'inst-4': {
    title: 'Churn Prediction',
    subtitle: 'Process Instance - Customer Retention',
    description: 'Live churn prediction and intervention system',
    keyPoints: [
      'Early warning system',
      'Intervention strategies',
      'Success measurement',
      'Model refresh cycles'
    ],
    realWorldExample: 'Telecom implementation: 20% churn reduction, $5M annual savings in retention costs.',
    nextSteps: 'Success metrics: Churn rate reduction, retention campaign ROI, customer satisfaction',
    tips: 'Focus on actionable insights - knowing who will churn is only half the battle.',
    level: 4,
    color: '#8e44ad'
  },
  'inst-5': {
    title: 'Risk Assessment',
    subtitle: 'Process Instance - Risk Management',
    description: 'Operational risk assessment system',
    keyPoints: [
      'Risk scoring models',
      'Portfolio monitoring',
      'Regulatory reporting',
      'Decision automation'
    ],
    realWorldExample: 'Bank credit risk: 30% improvement in risk prediction, 12% reduction in default rates.',
    nextSteps: 'Success metrics: Prediction accuracy, default rate reduction, regulatory compliance',
    tips: 'Risk models need regular recalibration - economic conditions change.',
    level: 4,
    color: '#d35400'
  },
  'inst-6': {
    title: 'Price Optimization',
    subtitle: 'Process Instance - Revenue Management',
    description: 'Dynamic pricing optimization system',
    keyPoints: [
      'Demand elasticity modeling',
      'Competitor pricing analysis',
      'Revenue optimization',
      'Market response monitoring'
    ],
    realWorldExample: 'E-commerce platform: 8% revenue increase, 15% improvement in profit margins.',
    nextSteps: 'Success metrics: Revenue growth, margin improvement, market share impact',
    tips: 'Consider customer perception - optimal mathematical prices may not be optimal strategically.',
    level: 4,
    color: '#2c3e50'
  }
}
