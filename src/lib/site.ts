export const site = {
  name: 'SafeDeal AI',
  description:
    'Master contract review with a multi-agent legal pipeline. Zero hallucinations. Total control. Join the exclusive beta waitlist.',
  contactEmail: 'hello@safedeal.ai',
  privacyHref: '/privacy',
  copyrightYear: 2026,
  nav: [
    { href: '#how-it-works', label: 'How it Works' },
    { href: '#guardrails', label: 'Guardrails' },
  ],
  waitlistHref: '#waitlist',
  cta: 'Join the Exclusive Beta Waitlist',
  ctaShort: 'Join Waitlist',
  hero: {
    hook: 'Master Contract Review. Zero Hallucinations. Total Control.',
    narrative:
      'SafeDeal AI turns days of clause-by-clause reading into minutes of strategic oversight. Four specialized agents parse the contract, classify provisions, score risk against your playbook, and draft redlines so counsel stays in control without the tedium.',
    urgency: 'Limited Q3 spots available.',
  },
  benefits: [
    {
      icon: 'clock',
      title: '80% less review time',
      body: 'Move from days of reading to minutes of oversight, without skipping the clauses that matter.',
    },
    {
      icon: 'fileText',
      title: 'End the tedium',
      body: 'Stop hunting through 80-page agreements line by line. Agents do the first pass; you keep the judgment.',
    },
    {
      icon: 'shield',
      title: 'Mitigate compliance risk',
      body: 'Flag playbook violations uncapped liability, the wrong governing law, missing approvals before they become costly.',
    },
  ],
  architecture: {
    heading: 'Four agents. One coordinated legal review pipeline',
    intro:
      'Upload a contract once. Specialized agents parse the document, classify clauses, score risk against your playbook, and draft redlines so the output is structured, cited, and ready for counsel to approve.',
    figureAlt:
      'Diagram of the four-agent legal review pipeline from ingestion through classification, risk assessment, and redlining, followed by human approval.',
    figureCaption: 'From documents in, to risk-aware, redlined contracts out.',
    phases: [
      {
        label: 'Phase 1',
        agents: [
          {
            icon: 'upload',
            title: 'Ingestion Agent',
            body: 'Parses text and structure from PDF, DOCX, and similar files cleaning the document and marking clause boundaries before anything is judged.',
          },
          {
            icon: 'tag',
            title: 'Classifier Agent',
            body: 'Categorizes provisions into types counsel already use: Indemnity, Governing Law, Termination, Liability, and the rest of the taxonomy.',
          },
        ],
      },
      {
        label: 'Phase 2',
        agents: [
          {
            icon: 'shield',
            title: 'Risk Assessor',
            body: 'Evaluates each clause against your company policies and playbook rules, then flags issues with an explanation of why they matter.',
          },
          {
            icon: 'pencil',
            title: 'Redliner Agent',
            body: 'Drafts proposed amendments from your approved fallback language not improvised wording so redlines stay on-policy.',
          },
        ],
      },
    ],
    playbook: {
      heading: 'Your playbook is the standard',
      body: 'The AI does not invent rules. It strictly enforces your preferred language, risk thresholds, and approval requirements. Every flag and redline is grounded in the playbook you already trust not general legal advice, and not a hallucinated precedent.',
    },
  },
  guardrails: {
    heading: 'Review less. Decide more.',
    subhead: 'Your lawyers should spend their time on judgment not hunting through 80 pages.',
    cards: [
      {
        icon: 'users',
        title: 'Human-in-the-Loop',
        body: 'The AI assists. You remain the authority. Approve, reject, or edit every suggested redline on the dashboard before anything is finalized no unsupervised filing, no silent changes.',
      },
      {
        icon: 'lock',
        title: 'Enterprise security',
        body: 'Your contracts stay yours. Data is encrypted, private, and never used to train public models.',
      },
    ],
  },
  waitlist: {
    heading: 'Join the exclusive beta waitlist',
    incentive: 'Limited Q3 spots. Early access includes lifetime grandfathered pricing.',
    label: 'Work email',
    submit: 'Join Waitlist',
    success: 'You’re on the list. We’ll be in touch.',
    errorEmpty: 'Enter your work email address.',
    errorInvalid: 'Enter a valid email address.',
  },
} as const;

export type BenefitIcon = (typeof site.benefits)[number]['icon'];
export type AgentIconName = (typeof site.architecture.phases)[number]['agents'][number]['icon'];
export type TrustIconName = (typeof site.guardrails.cards)[number]['icon'];
