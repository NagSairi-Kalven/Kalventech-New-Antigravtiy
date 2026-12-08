import { url } from '../lib/url';

export interface V04NavLink {
  label: string;
  href: string;
  description?: string;
  gated?: boolean;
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
  { label: 'Careers', href: url('/careers/'), gated: true },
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
          { label: 'Tendering Agent', href: url('/applied-ai/tendering-agent/'), description: 'From RFQ to priced BOQ with estimators in control.' },
          { label: 'Email & Task Agents', href: url('/applied-ai/email-task-agents/'), description: 'Turn incoming emails into accountable work.' },
          { label: 'Messaging Agents', href: url('/applied-ai/messaging-agents/'), description: 'Connect conversations to business operations.', gated: true },
          { label: 'Bot Desk', href: url('/applied-ai/bot-desk/'), description: 'Rule-based agents for controlled research.', gated: true },
          { label: 'Custom Agents', href: url('/applied-ai/custom-agents/'), description: 'Workflows tailored to your operational rules.' },
        ],
      },
      {
        heading: 'AI Capabilities',
        items: [
          { label: 'Document Intelligence', href: url('/applied-ai/document-intelligence/'), description: 'Extract, validate, and structure complex files.' },
          { label: 'Workflow Automation', href: url('/applied-ai/workflow-automation/'), description: 'Less manual coordination. More connected work.' },
          { label: 'AI Integration', href: url('/applied-ai/ai-integration/'), description: 'Bring AI into the systems you already depend on.' },
          { label: 'AI Evaluation', href: url('/applied-ai/ai-evaluation/'), description: 'Make AI behavior measurable before deployment.' },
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
          { label: 'Custom Software', href: url('/engineering/custom-software/'), description: 'Software built around your operational reality.' },
          { label: 'Enterprise Integration', href: url('/engineering/enterprise-integration/'), description: 'Connect ERP, CRM, and operational systems.' },
          { label: 'Modernization', href: url('/engineering/modernization/'), description: 'Move forward without starting over.' },
          { label: 'Data Engineering', href: url('/engineering/data-engineering/'), description: 'Reliable information for dependable decisions.' },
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
          { label: 'Manufacturing', href: url('/industries/manufacturing/'), description: 'Supplier RFQs, BOM validation, and plant workflows.' },
          { label: 'Distribution', href: url('/industries/distribution/'), description: 'Connect the work behind every order.' },
          { label: 'Construction', href: url('/industries/construction/'), description: 'From complex bid packages to project decisions.' },
          { label: 'Defense Suppliers', href: url('/industries/defense-suppliers/'), description: 'Modernize with security obligations in mind.' },
          { label: 'Healthcare', href: url('/industries/healthcare/'), description: 'Intake documents, prior authorizations, and compliant system workflows.' },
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
          { label: 'Talent Hub', href: url('/talent/'), description: 'Engineering expertise that fits your team.' },
          { label: 'Request Engineers', href: url('/request-engineers/'), description: 'Tell us what engineering expertise you need.' },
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
          { label: 'Delivery Approach', href: url('/how-we-work/'), description: 'From business challenge to operational solution.' },
          { label: 'Technology Advisory', href: url('/advisory/'), description: 'Know what to build before you build it.' },
          { label: 'AI Opportunity Review', href: url('/ai-opportunity-review/'), description: 'Find a practical starting point for AI.' },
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
      { label: 'About KalvenTech', href: url('/about/') },
      { label: 'Insights', href: url('/insights/') },
      { label: 'Case Studies', href: url('/case-studies/'), gated: true },
      { label: 'Careers', href: url('/careers/'), gated: true },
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
];
