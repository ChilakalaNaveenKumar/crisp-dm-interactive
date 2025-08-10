export const referenceModelPopups = {
  'business-understanding': {
    title: 'Business Understanding',
    description: 'This initial phase focuses on understanding the project objectives and requirements from a business perspective, then converting this knowledge into a data mining problem definition and a preliminary plan designed to achieve the objectives.',
    tasks: [
      'Determine Business Objectives',
      'Assess Situation',
      'Determine Data Mining Goals',
      'Produce Project Plan'
    ],
    outputs: [
      'Background, Business Objectives, Business Success Criteria',
      'Inventory of Resources, Requirements, Assumptions, and Constraints',
      'Risks and Contingencies, Terminology, Costs and Benefits',
      'Data Mining Goals, Data Mining Success Criteria',
      'Project Plan, Initial Assessment of Tools and Techniques'
    ],
    level: 1,
    color: '#667eea'
  },

  'data-understanding': {
    title: 'Data Understanding',
    description: 'The data understanding phase starts with initial data collection and proceeds with activities that enable you to become familiar with the data, identify data quality problems, discover first insights into the data, and/or detect interesting subsets to form hypotheses regarding hidden information.',
    tasks: [
      'Collect Initial Data',
      'Describe Data',
      'Explore Data',
      'Verify Data Quality'
    ],
    outputs: [
      'Initial Data Collection Report',
      'Data Description Report',
      'Data Exploration Report',
      'Data Quality Report'
    ],
    level: 1,
    color: '#667eea'
  },

  'data-preparation': {
    title: 'Data Preparation',
    description: 'The data preparation phase covers all activities needed to construct the final dataset (data that will be fed into the modeling tool(s)) from the initial raw data. Data preparation tasks are likely to be performed multiple times and not in any prescribed order. Tasks include table, record, and attribute selection, as well as transformation and cleaning of data for modeling tools.',
    tasks: [
      'Select Data',
      'Clean Data',
      'Construct Data',
      'Integrate Data',
      'Format Data'
    ],
    outputs: [
      'Rationale for Inclusion/Exclusion',
      'Data Cleaning Report',
      'Derived Attributes, Generated Records',
      'Merged Data',
      'Reformatted Data, Dataset, Dataset Description'
    ],
    level: 1,
    color: '#667eea'
  },

  'modeling': {
    title: 'Modeling',
    description: 'In this phase, various modeling techniques are selected and applied, and their parameters are calibrated to optimal values. Typically, there are several techniques for the same data mining problem type. Some techniques have specific requirements on the form of data. Therefore, going back to the data preparation phase is often necessary.',
    tasks: [
      'Select Modeling Techniques',
      'Generate Test Design',
      'Build Model',
      'Assess Model'
    ],
    outputs: [
      'Modeling Technique, Modeling Assumptions',
      'Test Design',
      'Parameter Settings, Models, Model Descriptions',
      'Model Assessment, Revised Parameter Settings'
    ],
    level: 1,
    color: '#667eea'
  },

  'evaluation': {
    title: 'Evaluation',
    description: 'At this stage in the project, you have built a model (or models) that appears to have high quality from a data analysis perspective. Before proceeding to final deployment of the model, it is important to thoroughly evaluate it and review the steps executed to create it, to be certain the model properly achieves the business objectives. A key objective is to determine if there is some important business issue that has not been sufficiently considered. At the end of this phase, a decision on the use of the data mining results should be reached.',
    tasks: [
      'Evaluate Results',
      'Review Process',
      'Determine Next Steps'
    ],
    outputs: [
      'Assessment of Data Mining Results w.r.t. Business Success Criteria',
      'Approved Models',
      'Review of Process',
      'List of Possible Actions, Decision'
    ],
    level: 1,
    color: '#667eea'
  },

  'deployment': {
    title: 'Deployment',
    description: 'Creation of the model is generally not the end of the project. Even if the purpose of the model is to increase knowledge of the data, the knowledge gained will need to be organized and presented in a way that the customer can use it. It often involves applying "live" models within an organization\'s decision making processes—for example, real-time personalization of Web pages or repeated scoring of marketing databases. Depending on the requirements, the deployment phase can be as simple as generating a report or as complex as implementing a repeatable data mining process across the enterprise. In many cases, it is the customer, not the data analyst, who carries out the deployment steps. However, even if the analyst will carry out the deployment effort, it is important for the customer to understand up front what actions need to be carried out in order to actually make use of the created models.',
    tasks: [
      'Plan Deployment',
      'Plan Monitoring and Maintenance',
      'Produce Final Report',
      'Review Project'
    ],
    outputs: [
      'Deployment Plan',
      'Monitoring and Maintenance Plan',
      'Final Report, Final Presentation',
      'Experience Documentation'
    ],
    level: 1,
    color: '#667eea'
  }
}
