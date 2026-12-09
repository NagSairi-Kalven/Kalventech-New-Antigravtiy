/**
 * KalvenTech Careers — Single Editable Data Source for Public Job Openings & LCA Notices
 *
 * HR / Recruiting Team:
 * - Add, edit, or close positions in `v04JobOpenings` below.
 * - Each listing includes Req ID, Posting Date, Location, Requirements, and Duties
 *   to support transparent public recruitment and DOL/PERM compliance documentation.
 */

export interface V04JobOpening {
  reqId: string;
  title: string;
  department: 'Software Engineering' | 'Applied AI & Data' | 'Enterprise Integration' | 'Cloud & DevOps';
  location: string;
  workMode: string;
  employmentType: 'Full-Time' | 'Contract / Full-Time';
  postedDate: string;
  compensationRange?: string;
  sponsorshipNote: string;
  summary: string;
  responsibilities: string[];
  minimumRequirements: string[];
  preferredSkills: string[];
}

export interface V04LcaNotice {
  caseNumber: string;
  jobTitle: string;
  worksiteLocation: string;
  wageOffered: string;
  employmentPeriod: string;
  postedFrom: string;
  postedUntil: string;
}

export const CAREERS_CONTACT = {
  companyLegalName: 'Kalven Technologies, Inc.',
  recruitingEmail: 'careers@kalventech.com',
  generalEmail: 'info@kalventech.com',
  phoneDisplay: '(847) 364-0455 / 0486',
  phoneHref: 'tel:+18473640455',
  postalAddressLine1: '1701 E. Woodfield Rd, Suite 300',
  postalAddressLine2: 'Schaumburg, IL 60173, United States',
};

export const v04JobOpenings: V04JobOpening[] = [
  {
    reqId: 'KT-2026-SE01',
    title: 'Senior Full-Stack Software Engineer',
    department: 'Software Engineering',
    location: 'Schaumburg, IL (Travel/relocation to unanticipated U.S. client sites may be required)',
    workMode: 'Hybrid / Client-Site',
    employmentType: 'Full-Time',
    postedDate: '2026-12-09',
    compensationRange: '$115,000 – $145,000 / year',
    sponsorshipNote: 'Open to all qualified U.S. workers; visa sponsorship (e.g., H-1B / PERM) may be considered where applicable.',
    summary:
      'Design, build, and modernize mission-critical enterprise web applications, APIs, and operational portals for industrial, manufacturing, and healthcare clients.',
    responsibilities: [
      'Architect and develop scalable backend services and responsive frontend interfaces using TypeScript, React, Node.js, Java, or .NET.',
      'Integrate enterprise web platforms with existing ERP, CRM, and relational/cloud data stores.',
      'Implement automated testing, CI/CD pipelines, role-based access controls, and production observability.',
      'Collaborate directly with client engineering leads and product owners to scope features and deliver predictable milestones.',
    ],
    minimumRequirements: [
      "Bachelor's degree in Computer Science, Software Engineering, Information Systems, or a closely related field (or foreign equivalent).",
      '5+ years of progressive experience in full-stack enterprise software engineering.',
      'Demonstrated proficiency with modern web frameworks (React/TypeScript), REST/GraphQL APIs, and SQL databases.',
      'Strong fundamentals in secure coding practices, version control (Git), and cloud deployment.',
    ],
    preferredSkills: ['Azure / AWS', 'PostgreSQL / SQL Server', 'Microservices', 'ERP / CRM APIs'],
  },
  {
    reqId: 'KT-2026-AI02',
    title: 'Applied AI & Workflow Automation Engineer',
    department: 'Applied AI & Data',
    location: 'Schaumburg, IL (Travel/relocation to unanticipated U.S. client sites may be required)',
    workMode: 'Hybrid / Client-Site',
    employmentType: 'Full-Time',
    postedDate: '2026-12-09',
    compensationRange: '$125,000 – $155,000 / year',
    sponsorshipNote: 'Open to all qualified U.S. workers; visa sponsorship (e.g., H-1B / PERM) may be considered where applicable.',
    summary:
      'Build production-grade document intelligence pipelines, agentic workflow orchestrators, and measurable AI evaluation harnesses with explicit human-in-the-loop controls.',
    responsibilities: [
      'Design and implement LLM-powered document extraction, triage, and workflow automation systems in Python and TypeScript.',
      'Develop structured validation schemas, confidence thresholds, and human approval checkpoints for high-stakes business processes.',
      'Construct golden benchmark datasets and automated evaluation suites to measure precision, recall, and drift prior to deployment.',
      'Connect AI services securely into enterprise ERP, email, and ticketing systems with full audit logging.',
    ],
    minimumRequirements: [
      "Bachelor's or Master's degree in Computer Science, Data Science, Engineering, or a closely related quantitative field.",
      '3+ years of production software or ML/AI engineering experience using Python and cloud APIs.',
      'Hands-on experience with document parsing/OCR pipelines, structured LLM outputs, and evaluation methodologies.',
      'Ability to translate complex operational workflows into maintainable, testable software.',
    ],
    preferredSkills: ['Python / FastAPI', 'Document OCR', 'RAG & Evaluation', 'Enterprise Security'],
  },
  {
    reqId: 'KT-2026-EI03',
    title: 'Enterprise Integration & Data Engineer',
    department: 'Enterprise Integration',
    location: 'Schaumburg, IL (Travel/relocation to unanticipated U.S. client sites may be required)',
    workMode: 'Hybrid / Client-Site',
    employmentType: 'Full-Time',
    postedDate: '2026-12-09',
    compensationRange: '$110,000 – $140,000 / year',
    sponsorshipNote: 'Open to all qualified U.S. workers; visa sponsorship (e.g., H-1B / PERM) may be considered where applicable.',
    summary:
      'Engineer resilient APIs, event-driven middleware, and governed ETL/ELT data pipelines connecting ERP, WMS, CRM, and analytical reporting platforms.',
    responsibilities: [
      'Build and maintain bidirectional integrations between ERP (SAP, NetSuite, Dynamics), CRM, and custom operational databases.',
      'Design governed data pipelines, transformation layers, and data-quality validation gates.',
      'Troubleshoot integration latency, schema drift, and retry/dead-letter error handling in production environments.',
      'Document data lineage, interface contracts, and operational runbooks for client IT teams.',
    ],
    minimumRequirements: [
      "Bachelor's degree in Computer Science, Information Technology, Engineering, or a related field.",
      '4+ years of experience in enterprise data engineering, ETL/ELT pipelines, or systems integration.',
      'Strong SQL proficiency and experience with Python, Java, or C# for API and pipeline development.',
      'Experience with cloud data platforms (Snowflake, Databricks, Azure Data Factory, or AWS Glue).',
    ],
    preferredSkills: ['SAP / NetSuite APIs', 'Snowflake / dbt', 'Event Streaming', 'SQL Optimization'],
  },
  {
    reqId: 'KT-2026-CD04',
    title: 'Cloud & DevOps Platform Engineer',
    department: 'Cloud & DevOps',
    location: 'Schaumburg, IL (Travel/relocation to unanticipated U.S. client sites may be required)',
    workMode: 'Hybrid / Client-Site',
    employmentType: 'Full-Time',
    postedDate: '2026-12-09',
    compensationRange: '$115,000 – $142,000 / year',
    sponsorshipNote: 'Open to all qualified U.S. workers; visa sponsorship (e.g., H-1B / PERM) may be considered where applicable.',
    summary:
      'Automate cloud infrastructure, secure CI/CD pipelines, and compliance-ready environments across AWS and Azure for enterprise modernization programs.',
    responsibilities: [
      'Author Infrastructure-as-Code modules (Terraform / Bicep) for reproducible, least-privilege cloud environments.',
      'Design zero-downtime deployment pipelines, container orchestration, and centralized logging/alerting.',
      'Partner with security and compliance stakeholders to implement technical controls aligned with SOC 2 / NIST practices.',
      'Support legacy application migration and cloud cost/reliability optimization.',
    ],
    minimumRequirements: [
      "Bachelor's degree in Computer Science, Information Systems, Engineering, or equivalent technical field.",
      '4+ years of hands-on DevOps, SRE, or Cloud Infrastructure engineering experience (AWS or Azure).',
      'Proficiency with Terraform, Docker/Kubernetes, GitHub Actions/Azure DevOps, and Linux administration.',
      'Strong knowledge of IAM, networking, secrets management, and security hardening.',
    ],
    preferredSkills: ['Terraform', 'Kubernetes', 'AWS & Azure', 'NIST / SOC 2 Controls'],
  },
];

/**
 * Electronic H-1B Labor Condition Application (LCA) Notices (20 CFR § 655.734)
 * Add active LCA notice objects here whenever electronic posting is required.
 */
export const v04LcaNotices: V04LcaNotice[] = [];
