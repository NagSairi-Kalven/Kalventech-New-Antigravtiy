import { url } from '../lib/url';

export interface V04NavPreview {
  eyebrow: string;
  title: string;
  synopsis: string;
  highlights: string[];
  bestFor: string;
  ctaLabel: string;
  accent?: 'crimson' | 'emerald' | 'blue' | 'violet' | 'amber';
}

export interface V04NavLink {
  label: string;
  href: string;
  description?: string;
  gated?: boolean;
  preview?: V04NavPreview;
}

export interface V04MegaGroup {
  heading: string;
  items: V04NavLink[];
}

export interface V04NavSection {
  id: string;
  label: string;
  href: string;
  groups: V04MegaGroup[];
  featured: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    href: string;
  };
}

export const V04_INCLUDE_GATED = false;

export const v04UtilityLinks: V04NavLink[] = [
  { label: 'About', href: url('/about/') },
  { label: 'Insights', href: url('/insights/') },
  { label: 'Careers', href: url('/careers/') },
  { label: 'Contact', href: url('/contact/') },
];

export const v04MainNav: V04NavSection[] = [
  {
    id: 'applied-ai',
    label: 'Applied AI',
    href: url('/applied-ai/'),
    groups: [
      {
        heading: 'AI Agents',
        items: [
          {
            label: 'Tendering Agent',
            href: url('/applied-ai/tendering-agent/'),
            description: 'From RFQ to priced BOQ with estimators in control.',
            preview: {
              eyebrow: 'AI Agent · Bidding & Estimating',
              title: 'Tendering Agent',
              synopsis: 'Ingests multi-file RFQs, extracts specs and quantities, and drafts structured BOQ pricing while keeping senior estimators on every approval gate.',
              highlights: ['RFQ Parsing', 'BOQ Mapping', 'Estimator Sign-Off'],
              bestFor: 'Construction, manufacturing & industrial bid teams',
              ctaLabel: 'Explore Tendering Agent',
              accent: 'crimson',
            },
          },
          {
            label: 'Email & Task Agents',
            href: url('/applied-ai/email-task-agents/'),
            description: 'Turn incoming emails into accountable work.',
            preview: {
              eyebrow: 'AI Agent · Operations Triage',
              title: 'Email & Task Agents',
              synopsis: 'Classifies high-volume operational inboxes, extracts attachments and intent, and routes structured tasks into ERP, CRM, or ticketing queues.',
              highlights: ['Inbox Triage', 'Attachment Extraction', 'ERP/CRM Routing'],
              bestFor: 'Order desks, customer ops & shared service teams',
              ctaLabel: 'Explore Email & Task Agents',
              accent: 'blue',
            },
          },
          { label: 'Messaging Agents', href: url('/applied-ai/messaging-agents/'), description: 'Connect conversations to business operations.', gated: true },
          { label: 'Bot Desk', href: url('/applied-ai/bot-desk/'), description: 'Rule-based agents for controlled research.', gated: true },
          {
            label: 'Custom Agents',
            href: url('/applied-ai/custom-agents/'),
            description: 'Workflows tailored to your operational rules.',
            preview: {
              eyebrow: 'AI Agent · Bespoke Architecture',
              title: 'Custom Agents',
              synopsis: 'Purpose-built AI agents engineered around your domain logic, validation rules, audit logging, and human escalation checkpoints.',
              highlights: ['Custom Tooling', 'Policy Guardrails', 'Full Audit Trail'],
              bestFor: 'Teams with proprietary workflows off-the-shelf tools miss',
              ctaLabel: 'Explore Custom Agents',
              accent: 'violet',
            },
          },
        ],
      },
      {
        heading: 'AI Capabilities',
        items: [
          {
            label: 'Document Intelligence',
            href: url('/applied-ai/document-intelligence/'),
            description: 'Extract, validate, and structure complex files.',
            preview: {
              eyebrow: 'AI Capability · Unstructured Data',
              title: 'Document Intelligence',
              synopsis: 'Converts dense PDFs, invoices, drawings, and compliance packets into clean, schema-validated records ready for downstream systems.',
              highlights: ['Multi-Format OCR', 'Confidence Checks', 'Schema Validation'],
              bestFor: 'Document-heavy finance, procurement & intake teams',
              ctaLabel: 'Explore Document Intelligence',
              accent: 'emerald',
            },
          },
          {
            label: 'Workflow Automation',
            href: url('/applied-ai/workflow-automation/'),
            description: 'Less manual coordination. More connected work.',
            preview: {
              eyebrow: 'AI Capability · Orchestration',
              title: 'Workflow Automation',
              synopsis: 'Orchestrates multi-step handoffs across people and software—eliminating spreadsheet glue work while preserving exception review.',
              highlights: ['Cross-System Sync', 'Exception Queues', 'SLA Visibility'],
              bestFor: 'Operations leaders eliminating repetitive handoffs',
              ctaLabel: 'Explore Workflow Automation',
              accent: 'blue',
            },
          },
          {
            label: 'AI Integration',
            href: url('/applied-ai/ai-integration/'),
            description: 'Bring AI into the systems you already depend on.',
            preview: {
              eyebrow: 'AI Capability · Systems Wiring',
              title: 'AI Integration',
              synopsis: 'Embeds AI models safely inside existing ERPs, CRMs, databases, and internal portals—no rip-and-replace required.',
              highlights: ['API & Webhook Mesh', 'Role Permissions', 'Zero Disruption'],
              bestFor: 'IT leaders modernizing established core platforms',
              ctaLabel: 'Explore AI Integration',
              accent: 'emerald',
            },
          },
          {
            label: 'AI Evaluation',
            href: url('/applied-ai/ai-evaluation/'),
            description: 'Make AI behavior measurable before deployment.',
            preview: {
              eyebrow: 'AI Capability · Quality & Trust',
              title: 'AI Evaluation',
              synopsis: 'Builds real-world benchmark datasets, accuracy rubrics, and regression harnesses so AI performance is verified before go-live.',
              highlights: ['Golden Datasets', 'Accuracy Scoring', 'Drift Monitoring'],
              bestFor: 'Engineering & risk teams requiring predictable AI',
              ctaLabel: 'Explore AI Evaluation',
              accent: 'amber',
            },
          },
        ],
      },
    ],
    featured: {
      eyebrow: 'Start With One Workflow',
      title: 'AI Opportunity Review',
      description: 'Identify one high-friction workflow, define human approval gates, and map integration scope.',
      ctaLabel: 'Book an AI Opportunity Review',
      href: url('/ai-opportunity-review/'),
    },
  },
  {
    id: 'engineering',
    label: 'Engineering',
    href: url('/engineering/'),
    groups: [
      {
        heading: 'Core Engineering',
        items: [
          {
            label: 'Custom Software',
            href: url('/engineering/custom-software/'),
            description: 'Software built around your operational reality.',
            preview: {
              eyebrow: 'Engineering · Product Delivery',
              title: 'Custom Software',
              synopsis: 'Full-stack enterprise web applications, operational portals, and internal platforms engineered for long-term maintainability.',
              highlights: ['Clean Architecture', 'Role-Based Access', 'Long-Term Support'],
              bestFor: 'Organizations outgrowing spreadsheets or rigid SaaS',
              ctaLabel: 'Explore Custom Software',
              accent: 'blue',
            },
          },
          {
            label: 'Enterprise Integration',
            href: url('/engineering/enterprise-integration/'),
            description: 'Connect ERP, CRM, and operational systems.',
            preview: {
              eyebrow: 'Engineering · Connected Core',
              title: 'Enterprise Integration',
              synopsis: 'Designs reliable APIs, event pipelines, and bidirectional syncs between ERPs, CRMs, WMS, and custom business applications.',
              highlights: ['ERP & CRM Sync', 'Resilient APIs', 'Audit Observability'],
              bestFor: 'Enterprises eliminating siloed data and dual entry',
              ctaLabel: 'Explore Enterprise Integration',
              accent: 'emerald',
            },
          },
          {
            label: 'Modernization',
            href: url('/engineering/modernization/'),
            description: 'Move forward without starting over.',
            preview: {
              eyebrow: 'Engineering · Legacy Evolution',
              title: 'Modernization',
              synopsis: 'Phased re-architecture of mission-critical legacy systems into cloud-ready, AI-capable platforms without halting daily operations.',
              highlights: ['Strangler Pattern', 'Cloud Migration', 'Zero Downtime Plan'],
              bestFor: 'Teams running vital legacy apps that block growth',
              ctaLabel: 'Explore Modernization',
              accent: 'violet',
            },
          },
          {
            label: 'Data Engineering',
            href: url('/engineering/data-engineering/'),
            description: 'Reliable information for dependable decisions.',
            preview: {
              eyebrow: 'Engineering · Data Foundation',
              title: 'Data Engineering',
              synopsis: 'Builds governed pipelines, analytical warehouses, and clean data layers that power both executive reporting and AI agents.',
              highlights: ['ETL / ELT Pipelines', 'Data Quality Gates', 'AI-Ready Models'],
              bestFor: 'Leaders needing trustworthy metrics and AI readiness',
              ctaLabel: 'Explore Data Engineering',
              accent: 'amber',
            },
          },
        ],
      },
    ],
    featured: {
      eyebrow: 'Engineering Foundation',
      title: 'Dependable Systems First',
      description: 'Connect and modernize the platforms your AI workflows and teams rely on every day.',
      ctaLabel: 'Explore Engineering',
      href: url('/engineering/'),
    },
  },
  {
    id: 'compliance',
    label: 'Compliance',
    href: url('/compliance/'),
    groups: [
      {
        heading: 'Readiness & Controls',
        items: [
          { label: 'CMMC Readiness', href: url('/compliance/cmmc-readiness/'), description: 'Prepare for applicable CMMC requirements.', gated: true },
          { label: 'SOC 2 Readiness', href: url('/compliance/soc-2-readiness/'), description: 'Prepare systems and controls for SOC 2.', gated: true },
          { label: 'NIST Alignment', href: url('/compliance/nist-alignment/'), description: 'Translate security requirements into practical controls.', gated: true },
          { label: 'AI Security', href: url('/compliance/ai-security/'), description: 'Adopt AI without losing sight of security.', gated: true },
        ],
      },
    ],
    featured: {
      eyebrow: 'Readiness First',
      title: 'Compliance Readiness',
      description: 'Identify readiness gaps and prepare technical controls alongside your legal and compliance teams.',
      ctaLabel: 'Explore Readiness',
      href: url('/compliance-assessment/'),
    },
  },
  {
    id: 'industries',
    label: 'Industries',
    href: url('/industries/'),
    groups: [
      {
        heading: 'Target Sectors',
        items: [
          {
            label: 'Manufacturing',
            href: url('/industries/manufacturing/'),
            description: 'Supplier RFQs, BOM validation, and plant workflows.',
            preview: {
              eyebrow: 'Industry · Manufacturing',
              title: 'Manufacturing Operations',
              synopsis: 'Automates supplier quote comparisons, bill-of-materials checks, quality logs, and ERP handoffs across plant and supply-chain teams.',
              highlights: ['Supplier RFQs', 'BOM Validation', 'ERP Integration'],
              bestFor: 'Discrete & industrial manufacturers scaling output',
              ctaLabel: 'Explore Manufacturing',
              accent: 'blue',
            },
          },
          {
            label: 'Distribution',
            href: url('/industries/distribution/'),
            description: 'Connect the work behind every order.',
            preview: {
              eyebrow: 'Industry · Wholesale & Distribution',
              title: 'Distribution Workflows',
              synopsis: 'Turns emailed purchase orders, vendor updates, and fulfillment exceptions into structured, trackable order execution.',
              highlights: ['PO Intake Agents', 'Order Exceptions', 'WMS / ERP Sync'],
              bestFor: 'High-volume distributors & logistics operators',
              ctaLabel: 'Explore Distribution',
              accent: 'emerald',
            },
          },
          {
            label: 'Construction',
            href: url('/industries/construction/'),
            description: 'From complex bid packages to project decisions.',
            preview: {
              eyebrow: 'Industry · Construction & EPC',
              title: 'Construction & Bidding',
              synopsis: 'Accelerates bid-package review, scope extraction, submittals, and project reporting with human review at every milestone.',
              highlights: ['Bid Packages', 'BOQ & Takeoffs', 'Submittal Tracking'],
              bestFor: 'General contractors, specialty trades & estimators',
              ctaLabel: 'Explore Construction',
              accent: 'amber',
            },
          },
          {
            label: 'Defense Suppliers',
            href: url('/industries/defense-suppliers/'),
            description: 'Modernize with security obligations in mind.',
            preview: {
              eyebrow: 'Industry · Defense Supply Chain',
              title: 'Defense Suppliers',
              synopsis: 'Supports secure software modernization, controlled document workflows, and technical readiness aligned with strict defense expectations.',
              highlights: ['Controlled Workflows', 'Access Governance', 'Audit Logging'],
              bestFor: 'Tier 1–3 aerospace & defense contractors',
              ctaLabel: 'Explore Defense Suppliers',
              accent: 'crimson',
            },
          },
          {
            label: 'Healthcare',
            href: url('/industries/healthcare/'),
            description: 'Intake documents, prior authorizations, and compliant system workflows.',
            preview: {
              eyebrow: 'Industry · Healthcare Operations',
              title: 'Healthcare Workflows',
              synopsis: 'Streamlines patient intake packets, referral triage, and administrative document verification with strict privacy boundaries.',
              highlights: ['Intake Extraction', 'Prior Auth Prep', 'Human Verification'],
              bestFor: 'Health systems, specialty clinics & care networks',
              ctaLabel: 'Explore Healthcare',
              accent: 'violet',
            },
          },
        ],
      },
    ],
    featured: {
      eyebrow: 'Sector Reality',
      title: 'Industry Workflows',
      description: 'Explore practical workflow patterns built around document-heavy, multi-system operations.',
      ctaLabel: 'Explore Industries',
      href: url('/industries/'),
    },
  },
  {
    id: 'talent',
    label: 'Talent',
    href: url('/talent/'),
    groups: [
      {
        heading: 'Engineering Capacity',
        items: [
          {
            label: 'Talent Hub',
            href: url('/talent/'),
            description: 'Engineering expertise that fits your team.',
            preview: {
              eyebrow: 'Engineering Capacity · Overview',
              title: 'KalvenTech Talent Hub',
              synopsis: 'Learn how our vetted software, data, and AI engineers embed directly into your delivery cadence with 25+ years of enterprise backing.',
              highlights: ['Senior Engineers', 'Embedded Delivery', '25+ Yr Heritage'],
              bestFor: 'CTOs & VPs scaling delivery without hiring lag',
              ctaLabel: 'Explore Talent Hub',
              accent: 'emerald',
            },
          },
          {
            label: 'Request Engineers',
            href: url('/request-engineers/'),
            description: 'Tell us what engineering expertise you need.',
            preview: {
              eyebrow: 'Engineering Capacity · Fast Intake',
              title: 'Request Engineers',
              synopsis: 'Share your tech stack, timeline, and role requirements to receive curated senior engineering profiles matched to your standards.',
              highlights: ['Full-Stack & Cloud', 'Data & AI Roles', 'Flexible Scaling'],
              bestFor: 'Teams ready to add specialized capacity quickly',
              ctaLabel: 'Request Engineers',
              accent: 'crimson',
            },
          },
        ],
      },
    ],
    featured: {
      eyebrow: 'Dedicated Capacity',
      title: 'Extend Your Team',
      description: 'Add senior software, data, and AI integration engineers aligned to your delivery standards.',
      ctaLabel: 'Request Engineers',
      href: url('/request-engineers/'),
    },
  },
  {
    id: 'how-we-work',
    label: 'How We Work',
    href: url('/how-we-work/'),
    groups: [
      {
        heading: 'Delivery & Advisory',
        items: [
          {
            label: 'Delivery Approach',
            href: url('/how-we-work/'),
            description: 'From business challenge to operational solution.',
            preview: {
              eyebrow: 'Delivery · 5-Stage Methodology',
              title: 'Delivery Approach',
              synopsis: 'Walks through our structured path from workflow discovery and pilot validation to hardened production rollout with human oversight.',
              highlights: ['Workflow Discovery', 'Real-Data Pilots', 'Governed Rollout'],
              bestFor: 'Leaders evaluating how KalvenTech de-risks delivery',
              ctaLabel: 'Explore Delivery Approach',
              accent: 'emerald',
            },
          },
          {
            label: 'Technology Advisory',
            href: url('/advisory/'),
            description: 'Know what to build before you build it.',
            preview: {
              eyebrow: 'Advisory · Architecture & Strategy',
              title: 'Technology Advisory',
              synopsis: 'Provides pragmatic architecture reviews, build-vs-buy clarity, and phased AI roadmaps grounded in your real systems and budget.',
              highlights: ['Architecture Review', 'Build vs. Buy', 'Phased Roadmap'],
              bestFor: 'Executives aligning tech investments with ROI',
              ctaLabel: 'Explore Technology Advisory',
              accent: 'blue',
            },
          },
          {
            label: 'AI Opportunity Review',
            href: url('/ai-opportunity-review/'),
            description: 'Find a practical starting point for AI.',
            preview: {
              eyebrow: 'Advisory · Focused First Step',
              title: 'AI Opportunity Review',
              synopsis: 'A structured working session to pinpoint one high-value workflow, define human approval gates, and scope a measurable first pilot.',
              highlights: ['1 High-Value Use Case', 'Scope & Risks', 'Clear Next Step'],
              bestFor: 'Teams wanting a concrete, low-risk AI starting point',
              ctaLabel: 'Book Opportunity Review',
              accent: 'crimson',
            },
          },
        ],
      },
    ],
    featured: {
      eyebrow: 'Structured Delivery',
      title: 'Start Small. Validate Early.',
      description: 'Discover the workflow, validate with real scenarios, and deploy with explicit human controls.',
      ctaLabel: 'Learn How We Work',
      href: url('/how-we-work/'),
    },
  },
];

export const v04FooterColumns = [
  {
    heading: 'Applied AI',
    links: [
      { label: 'Applied AI Hub', href: url('/applied-ai/') },
      { label: 'Tendering Agent', href: url('/applied-ai/tendering-agent/') },
      { label: 'Email & Task Agents', href: url('/applied-ai/email-task-agents/') },
      { label: 'Document Intelligence', href: url('/applied-ai/document-intelligence/') },
      { label: 'Workflow Automation', href: url('/applied-ai/workflow-automation/') },
    ],
  },
  {
    heading: 'Engineering',
    links: [
      { label: 'Engineering Hub', href: url('/engineering/') },
      { label: 'Custom Software', href: url('/engineering/custom-software/') },
      { label: 'Enterprise Integration', href: url('/engineering/enterprise-integration/') },
      { label: 'Modernization', href: url('/engineering/modernization/') },
      { label: 'Data Engineering', href: url('/engineering/data-engineering/') },
    ],
  },
  {
    heading: 'Compliance',
    links: [
      { label: 'Compliance Readiness', href: url('/compliance/'), gated: true },
      { label: 'CMMC Readiness', href: url('/compliance/cmmc-readiness/'), gated: true },
      { label: 'SOC 2 Readiness', href: url('/compliance/soc-2-readiness/'), gated: true },
      { label: 'NIST Alignment', href: url('/compliance/nist-alignment/'), gated: true },
      { label: 'AI Security', href: url('/compliance/ai-security/'), gated: true },
    ],
  },
  {
    heading: 'Industries',
    links: [
      { label: 'Industries Overview', href: url('/industries/') },
      { label: 'Manufacturing', href: url('/industries/manufacturing/') },
      { label: 'Distribution', href: url('/industries/distribution/') },
      { label: 'Construction', href: url('/industries/construction/') },
      { label: 'Defense Suppliers', href: url('/industries/defense-suppliers/') },
      { label: 'Healthcare', href: url('/industries/healthcare/') },
    ],
  },
  {
    heading: 'Work With Us',
    links: [
      { label: 'AI Opportunity Review', href: url('/ai-opportunity-review/') },
      { label: 'Readiness Assessment', href: url('/compliance-assessment/'), gated: true },
      { label: 'Request Engineers', href: url('/request-engineers/') },
      { label: 'Technology Advisory', href: url('/advisory/') },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Kalven', href: url('/about/') },
      { label: 'Insights', href: url('/insights/') },
      { label: 'Case Studies', href: url('/case-studies/'), gated: true },
      { label: 'Careers', href: url('/careers/') },
      { label: 'Contact', href: url('/contact/') },
    ],
  },
];

export const v04LegalLinks: V04NavLink[] = [
  { label: 'Report an Issue', href: url('/report-an-issue/') },
  { label: 'Terms of Service', href: url('/terms/') },
  { label: 'Privacy Policy', href: url('/privacy/') },
  { label: 'Cookie Policy', href: url('/cookie-policy/') },
  { label: 'Anti-Spam Policy', href: url('/anti-spam-policy/') },
  { label: 'llms.txt', href: url('/llms.txt') },
];
