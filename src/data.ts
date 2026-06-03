import { Experience, SkillCategory, Certification } from './types';

export const personalInfo = {
  name: 'Pragyan Sharma',
  title: 'Senior Data Engineer',
  phone: '+1 (469) 249-2669',
  location: 'Dallas, TX',
  email: 'pragyansharma985@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pragyansma/',
  summary: [
    'Results-driven Data Engineer with 8+ years of experience building scalable data platforms and analytics solutions across healthcare and banking domains.',
    'Experienced in designing cloud-native data solutions across AWS, Azure, and GCP using modern big data and distributed processing technologies.',
    'Developed high-performance ETL/ELT and real-time streaming pipelines using PySpark, Scala, Kafka, Airflow, and Databricks for multi-terabyte datasets.',
    'Optimized Spark workloads, SQL transformations, and distributed data pipelines, improving processing efficiency and reducing reporting latency by 30%+.'
  ]
};

export const experiences: Experience[] = [
  {
    company: 'MetLife',
    location: 'New York City, NY',
    role: 'Senior Data Engineer',
    period: 'Jun 2024 – Present',
    logoBg: 'bg-blue-600',
    bullets: [
      'Architected enterprise healthcare and insurance Lakehouse solutions using Azure Data Lake Storage Gen2, Databricks, Azure Synapse Analytics, Microsoft Fabric, and Snowflake, enabling scalable analytics for claims, provider, member, and clinical datasets with ~40% improvement in data accessibility.',
      'Developed scalable ETL/ELT pipelines using Azure Data Factory (ADF) and PySpark to ingest and transform multi-terabyte healthcare and insurance data from internal systems, EHR platforms, APIs, and vendors, reducing manual processing efforts.',
      'Implemented Medallion Architecture (Bronze, Silver, Gold) in Azure Databricks, improving data quality, lineage, and downstream reporting performance.',
      'Integrated healthcare and payer data using FHIR APIs, REST APIs, and flat files into Azure SQL Database, Synapse SQL Pools, and analytics platforms, improving data delivery timeliness for actuarial reporting by 30%+.',
      'Optimized Spark jobs, partitioning strategies, and Delta Lake performance tuning, reducing pipeline execution time and improving query efficiency for enterprise reporting.',
      'Established enterprise-grade security, privacy, and compliance frameworks using Azure Key Vault, Managed Identities, RBAC, and Private Endpoints, ensuring secure access control and end-to-end protection of PHI/PII data in alignment with HIPAA, GDPR, and internal regulatory standards, achieving fully compliant healthcare data processing across all environments.',
      'Implemented enterprise data governance using Microsoft Purview (Azure Purview) for metadata cataloging, lineage tracking, and PHI/PII classification, improving data discoverability and compliance visibility.',
      'Designed centralized monitoring and observability using Azure Monitor and Log Analytics, reducing production issue detection and resolution time.',
      'Automated infrastructure provisioning and CI/CD using Terraform, ARM Templates, Azure DevOps, and GitHub Actions, standardizing deployments and reducing release cycle time.',
      'Delivered real-time dashboards using Power BI, DAX, and Synapse/Fabric views, enabling business teams to track patient risk, utilization trends, and operational KPIs with near real-time insights.',
      'Applied AI/ML and Generative AI solutions using Python, scikit-learn, Azure OpenAI, OpenAI APIs, and LangChain, improving clinical text processing and predictive modeling accuracy for healthcare workflows.',
      'Worked with Snowflake, Microsoft Fabric, and Apache Atlas for enterprise metadata management and data lineage tracking, improving cross-platform governance and traceability.',
      'Collaborated with actuarial, clinical, and compliance teams to build data models supporting risk stratification, fraud detection, and care gap analysis, improving decision-making speed.',
      'Led Agile delivery practices including sprint planning, backlog grooming, code reviews, and mentoring engineers, improving team delivery efficiency and reducing onboarding time for new members.'
    ],
    environment: [
      'Azure Data Lake Gen2', 'Delta Lake', 'Azure Synapse SQL Pools', 'Azure Databricks', 'PySpark', 
      'Azure Data Factory', 'Azure SQL Database', 'FHIR APIs', 'Power BI', 'DAX', 'Azure Key Vault', 
      'Managed Identities', 'RBAC', 'Azure Monitor', 'Log Analytics', 'Terraform', 'ARM Templates', 
      'Azure Purview', 'Agile', 'HIPAA', 'GDPR', 'PII'
    ]
  },
  {
    company: 'Capital One',
    location: 'New York City, NY',
    role: 'Data Engineer',
    period: 'August 2022 – March 2024',
    logoBg: 'bg-red-600',
    bullets: [
      'Developed scalable data pipelines using Apache Spark (PySpark, Scala) on AWS and GCP, processing large-scale financial transactions and customer datasets for analytics and reporting, improving processing efficiency by ~30%.',
      'Built batch and near real-time ingestion pipelines using AWS Glue, Apache Airflow, and Kafka, ensuring reliable and timely data movement across enterprise systems.',
      'Designed and optimized cloud data platforms using Databricks, Snowflake, Amazon S3, BigQuery, and Amazon EMR, supporting financial reporting, credit analytics, fraud monitoring, and regulatory reporting needs.',
      'Implemented ETL/ELT workflows using Spark and Python, leveraging partitioning, caching, and query optimization techniques to reduce pipeline runtime by up to 30%.',
      'Designed and maintained dimensional data models (Star and Snowflake schemas) to support credit card analytics, customer segmentation, transaction reporting, and risk analysis.',
      'Built and implemented data quality frameworks including validation rules, reconciliation checks, and automated monitoring, improving data accuracy and reducing reporting defects by 25%.',
      'Established secure data engineering practices using AWS IAM, RBAC, encryption at rest/in transit, and data masking, ensuring compliance with PCI DSS and SOX standards.',
      'Automated infrastructure provisioning and deployment using Terraform, Docker, Kubernetes, and CI/CD pipelines (GitHub Actions/Jenkins), enabling consistent and repeatable multi-cloud environments.',
      'Developed reporting datasets and curated data marts consumed by Power BI and Tableau, enabling insights into fraud trends, transaction behavior, credit performance, and customer analytics.',
      'Integrated enterprise data sources using Kafka, AWS services, and GCP Pub/Sub/BigQuery pipelines, enabling scalable ingestion across distributed systems.',
      'Monitored and supported production data pipelines using logging, alerting, and performance tuning, ensuring high availability and faster issue resolution.',
      'Collaborated with data analysts, risk, and compliance teams to support fraud detection, credit risk reporting, and regulatory reporting initiatives with high data reliability.'
    ],
    environment: [
      'AWS (S3, Glue, EMR, Lambda, IAM, RDS)', 'GCP (BigQuery, Pub/Sub, Dataflow)', 'Databricks', 'Snowflake', 
      'Apache Spark', 'Kafka', 'Apache Airflow', 'Terraform', 'Docker', 'Kubernetes', 'GitHub Actions', 
      'Jenkins', 'Python', 'SQL', 'Scala', 'REST APIs', 'Power BI', 'Tableau', 'Git', 'PCI DSS', 'Agile'
    ]
  },
  {
    company: 'Guardian Life Insurance',
    location: 'New York City, NY',
    role: 'Data Engineer',
    period: 'January 2021 – July 2022',
    logoBg: 'bg-green-700',
    bullets: [
      'Developed and maintained scalable ETL pipelines using Apache Spark and Hive to process large-scale healthcare and insurance datasets for reporting and analytics.',
      'Built and managed batch data workflows using Apache Oozie, ensuring reliable scheduling, dependency management, and failure recovery for enterprise ETL jobs.',
      'Migrated legacy SQL-based ETL processes to Spark-SQL, enabling improved performance and supporting large-scale distributed data processing.',
      'Implemented incremental data processing and CDC-style logic to reduce full-load dependencies and improve pipeline efficiency for daily insurance data feeds.',
      'Used Apache Sqoop to ingest structured data from Oracle and MySQL into HDFS, enabling centralized processing for downstream analytics.',
      'Built near real-time ingestion pipelines using Apache Kafka and Flume, enabling streaming of logs and transactional events into Hadoop ecosystems.',
      'Designed and optimized Hive data models with partitioning and bucketing strategies, improving query performance for large-scale reporting workloads.',
      'Developed Star Schema data models supporting claims analysis, policy lifecycle tracking, underwriting, and actuarial reporting requirements.',
      'Built and maintained data quality frameworks using Python and Shell scripts, implementing validation rules, reconciliation checks, and schema consistency verification.',
      'Tuned Spark workloads by optimizing partitioning strategy, executor configuration, and join performance, achieving ~30% improvement in job execution time.',
      'Designed and maintained HDFS-based data lake architecture, organizing raw, staged, and curated zones with controlled data flow across pipelines.',
      'Supported production data pipelines with monitoring and troubleshooting, ensuring SLA adherence and quick resolution of pipeline failures.',
      'Collaborated with BI teams to deliver curated datasets for Tableau dashboards, supporting operational reporting and business decision-making.'
    ],
    environment: [
      'AWS (S3, Glue, Lambda, Redshift, Kinesis, IAM, Lake Formation)', 'Apache Spark', 'PySpark', 'Spark SQL', 
      'Apache Airflow', 'Kafka', 'Hive', 'Oozie', 'Sqoop', 'Flume', 'HDFS', 'Oracle', 'MySQL', 'Python', 
      'SQL', 'Great Expectations', 'Tableau', 'Jira'
    ]
  },
  {
    company: 'Signify Health',
    location: 'Dallas, TX',
    role: 'Big Data Developer',
    period: 'August 2018 – January 2021',
    logoBg: 'bg-teal-600',
    bullets: [
      'Developed and maintained scalable ETL pipelines using Apache Spark and Hive to process large volumes of healthcare data.',
      'Built end-to-end data workflows using Apache Oozie for scheduling, error handling, and managing job dependencies.',
      'Migrated legacy SQL-based ETL jobs to Spark SQL, optimizing performance for large-scale data processing.',
      'Used Apache Sqoop to ingest structured data from RDBMS sources such as Oracle and MySQL into HDFS.',
      'Implemented near real-time data ingestion using Apache Kafka and Flume, integrating streaming logs and event data into HDFS.',
      'Built dimensional data models using Star Schema design principles to support downstream reporting and analytics.',
      'Designed and deployed Hive tables with optimized partitioning and bucketing strategies to improve query performance.',
      'Developed custom UDFs in Java and Python to extend transformation capabilities in Hive and Pig workflows.',
      'Leveraged AWS EC2 and S3 for distributed processing and intermediate storage of transformed datasets.',
      'Built automated data quality checks using Shell scripting and Python to validate data integrity across HDFS layers.',
      'Collaborated with BI teams to deliver curated data extracts for Tableau dashboards and ad-hoc reporting.',
      'Tuned Spark jobs by optimizing executor memory and parallelism configurations, achieving ~30% improvement in job performance.',
      'Participated in Agile ceremonies including daily stand-ups and sprint planning, using JIRA for task tracking and workflow documentation.'
    ],
    environment: [
      'Hadoop', 'Hive', 'Pig', 'Spark', 'Sqoop', 'Kafka', 'Flume', 'Oozie', 'HDFS', 'AWS EC2', 'AWS S3', 
      'Python', 'Java', 'MySQL', 'Oracle', 'Shell Scripting', 'Tableau', 'JIRA', 'Agile'
    ]
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: 'Cloud Platforms',
    skills: [
      'Microsoft Azure (ADF, Synapse, ADLS Gen2, Azure SQL, Databricks, Purview, Monitor, DevOps, Event Hubs)',
      'AWS (Glue, Redshift, S3, RDS, Lambda, EMR, IAM, CodePipeline)',
      'GCP (BigQuery, Cloud Storage, Dataflow, Cloud Composer, Pub/Sub)'
    ],
    iconName: 'Cloud'
  },
  {
    category: 'Data Engineering & Streaming',
    skills: [
      'Apache Spark (PySpark, Scala)', 'Apache Kafka', 'Apache Airflow', 'Delta Lake', 'Databricks', 
      'Medallion Architecture', 'Apache Flume', 'Apache Sqoop', 'Real-time & Batch ETL development'
    ],
    iconName: 'GitMerge'
  },
  {
    category: 'Databases & Warehousing',
    skills: [
      'Snowflake', 'SQL Server', 'Oracle', 'PostgreSQL', 'MySQL', 'MongoDB', 'HBase', 'Microsoft Fabric'
    ],
    iconName: 'Database'
  },
  {
    category: 'Programming & Languages',
    skills: [
      'Python', 'SQL (T-SQL, PL/SQL)', 'Scala', 'Java', 'Bash', 'REST API Integrations'
    ],
    iconName: 'Code'
  },
  {
    category: 'DevOps & CI/CD',
    skills: [
      'Terraform', 'Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'GitLab CI/CD', 'ARM Templates'
    ],
    iconName: 'Cpu'
  },
  {
    category: 'AI/ML & Generative AI',
    skills: [
      'Azure OpenAI', 'OpenAI APIs', 'LangChain', 'LLMs', 'RAG Pipelines', 'Vector Databases', 
      'scikit-learn', 'TensorFlow', 'PyTorch', 'Keras', 'XGBoost'
    ],
    iconName: 'BrainCircuit'
  },
  {
    category: 'BI, Governance & Compliance',
    skills: [
      'Power BI (DAX, Power Apps)', 'Tableau', 'Looker', 'HIPAA', 'GDPR', 'SOC2', 'PCI DSS', 
      'Azure Key Vault', 'Azure Purview / Microsoft Purview', 'Apache Atlas'
    ],
    iconName: 'ShieldCheck'
  },
  {
    category: 'Data Formats',
    skills: [
      'Parquet', 'Delta', 'JSON', 'CSV', 'XML', 'AVRO'
    ],
    iconName: 'Binary'
  }
];

export const certifications: Certification[] = [
  {
    title: 'Microsoft Certified: Azure Data Engineer Associate (DP-203)',
    issuer: 'Microsoft',
    iconName: 'Award'
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    iconName: 'Award'
  },
  {
    title: 'Google Professional Machine Learning Engineer',
    issuer: 'Google Cloud',
    iconName: 'Award'
  },
  {
    title: 'Snowpro Core Certification',
    issuer: 'Snowflake',
    iconName: 'Award'
  }
];

export interface ResearchWork {
  title: string;
  status: string;
  link: string;
  displayLink: string;
}

export const researchWorks: ResearchWork[] = [
  {
    title: 'Agentic AI for Autonomous Marketing Campaign Execution: A Comprehensive Survey and Open-Source Implementation',
    status: 'Accepted at 2026 6th International Conference on Internet of Things and Machine Learning (IoTML 2026)',
    link: 'https://ssrn.com/abstract=6137546',
    displayLink: 'ssrn.com/abstract=6137546'
  },
  {
    title: 'ART-HPO: Adaptive Random Testing for Efficient Hyperparameter Optimization',
    status: 'Accepted at IAIC, 2026',
    link: 'https://ssrn.com/abstract=5836282',
    displayLink: 'ssrn.com/abstract=5836282'
  },
  {
    title: 'Do Ensemble Models Always Win? Comparative Analysis of ML Methods for Stock Price Prediction',
    status: 'Accepted at 2026 6th International Conference on Internet of Things and Machine Learning (IoTML 2026) SSRN Electronic Journal, 2024',
    link: 'https://ssrn.com/abstract=5638930',
    displayLink: 'ssrn.com/abstract=5638930'
  },
  {
    title: 't-Recourse: Actionable Counterfactual Explanations for Customer Churn via t-Way Sampling with IPOG',
    status: 'Accepted at IAIC, 2026',
    link: 'https://ssrn.com/abstract=5441694',
    displayLink: 'ssrn.com/abstract=5441694'
  }
];

export const education = {
  degree: 'Masters in Computer Science',
  university: 'Texas A&M University, Commerce, TX',
  iconName: 'GraduationCap'
};
