// Extracted data from page 6.html - Exact replica
export const levelsData = [
  {
    id: 'phases',
    level: 1,
    name: 'Phases',
    description: 'Top-level organization of the data mining process',
    className: 'phases',
    boxes: [
      { id: 'phase-1', text: 'Business Understanding' },
      { id: 'phase-2', text: 'Data Preparation' },
      { id: 'phase-3', text: 'Modeling' },
      { id: 'phase-4', text: 'Deployment' }
    ]
  },
  {
    id: 'generic-tasks',
    level: 2,
    name: 'Generic Tasks',
    description: 'Intended to be complete and stable - covering the whole process and remaining valid for future developments',
    className: 'generic-tasks',
    boxes: [
      { id: 'task-1', text: 'Determine Objectives' },
      { id: 'task-2', text: 'Collect Data' },
      { id: 'task-3', text: 'Clean Data' },
      { id: 'task-4', text: 'Build Model' },
      { id: 'task-5', text: 'Evaluate Results' }
    ]
  },
  {
    id: 'specialized-tasks',
    level: 3,
    name: 'Specialized Tasks',
    description: 'Describes how actions in generic tasks should be carried out in specific situations and contexts',
    className: 'specialized-tasks',
    specialLayout: true,
    leftBoxes: [
      { id: 'spec-1', text: 'Handle Missing' },
      { id: 'spec-2', text: 'Remove Outliers' },
      { id: 'spec-3', text: 'Feature Selection' }
    ],
    rightBoxes: [
      { id: 'spec-4', text: 'Classification' },
      { id: 'spec-5', text: 'Clustering' },
      { id: 'spec-6', text: 'Validation' }
    ]
  },
  {
    id: 'process-instances',
    level: 4,
    name: 'Process Instances',
    description: 'Represents what actually happened in a particular project',
    className: 'process-instances',
    boxes: [
      { id: 'inst-1', text: 'Fraud Detection' },
      { id: 'inst-2', text: 'Customer Segmentation' },
      { id: 'inst-3', text: 'Sales Forecast' },
      { id: 'inst-4', text: 'Churn Prediction' },
      { id: 'inst-5', text: 'Risk Assessment' },
      { id: 'inst-6', text: 'Price Optimization' }
    ]
  }
]

// Connection mapping - which boxes connect to which
export const connections = {
  'phase-1': ['task-1'],
  'phase-2': ['task-2', 'task-3'],
  'phase-3': ['task-4'],
  'phase-4': ['task-5'],
  'task-1': ['spec-1'],
  'task-2': ['spec-2'],
  'task-3': ['spec-3', 'spec-4'],
  'task-4': ['spec-5'],
  'task-5': ['spec-6'],
  'spec-1': ['inst-1', 'inst-2'],
  'spec-2': ['inst-2'],
  'spec-3': ['inst-3'],
  'spec-4': ['inst-4'],
  'spec-5': ['inst-5'],
  'spec-6': ['inst-6']
}

// Table data for the levels table
export const levelsTableData = [
  {
    level: 1,
    name: 'Phases',
    description: 'Top-level organization of the data mining process. Each phase consists of several second-level generic tasks.',
    examples: 'Business Understanding, Data Understanding, Data Preparation, Modeling, Evaluation, Deployment'
  },
  {
    level: 2,
    name: 'Generic Tasks',
    description: 'General enough to cover all possible data mining situations. Intended to be complete and stable - covering the whole process and remaining valid for future developments.',
    examples: 'Clean data, Select modeling technique, Assess data quality, Build model, Evaluate results'
  },
  {
    level: 3,
    name: 'Specialized Tasks',
    description: 'Describes how actions in generic tasks should be carried out in specific situations and contexts.',
    examples: 'Cleaning numeric values vs. categorical values, clustering vs. predictive modeling approaches'
  },
  {
    level: 4,
    name: 'Process Instances',
    description: 'Record of actions, decisions, and results of an actual data mining engagement. Represents what actually happened in a particular project.',
    examples: 'Fraud Detection Project, Customer Segmentation Analysis, Sales Forecasting Initiative'
  }
]
