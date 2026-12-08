export type V04ApprovalState = 'approved' | 'content_approval_required' | 'hold_pending_evidence';

export interface V04Link {
  label: string;
  href: string;
}

export interface V04SectionBlock {
  id: string;
  heading: string;
  eyebrow?: string;
  body: string;
  bullets?: string[];
}

export interface V04PageContent {
  slug: string;
  previewPath: string;
  title: string;
  description: string;
  approvalState: V04ApprovalState;
  evidenceIds: string[];
  sections: V04SectionBlock[];
  cta: {
    primary: V04Link;
    secondary?: V04Link;
  };
  relatedLinks: V04Link[];
}
