// All site content lives here. Edit this file to update the site.
// Facts come from Akshit's CV and the apex-resilience repository; keep them in step.

export const person = {
  name: 'Akshit Gupta',
  role: 'Salesforce Developer',
  focus: 'Integration & Platform Development',
  location: 'Mohali, India',
  email: '13akshitgupta@gmail.com',
  github: 'https://github.com/akshit-1313',
  linkedin: 'https://www.linkedin.com/in/13akshit/',
  // Paste the public Trailhead profile URL here to show it on the site; leave empty to hide it.
  trailhead: 'https://www.salesforce.com/trailblazer/akkiji',
  cv: 'Akshit-Gupta-Salesforce-Developer-CV.pdf',
};

export const site = {
  title: 'Akshit Gupta · Salesforce Developer',
  description:
    'Akshit Gupta is a Salesforce Developer in Mohali, India, building integrations between Salesforce and external systems with Apex, REST endpoints, batch processing, LWC and Flows. Author of apex-resilience, an open-source Apex library.',
  repo: 'https://github.com/akshit-1313/Akshit-Portfolio',
};

export const hero = {
  headline: 'Salesforce integrations that fail gracefully.',
  lead: 'I’m a Salesforce Developer with 2+ years of end-to-end delivery. I build integrations between Salesforce and external systems with custom Apex REST endpoints and batch processing, and develop with LWC, Aura, Visualforce, Flows and Experience Cloud.',
  facts: [
    { value: '2+ yrs', label: 'Salesforce development' },
    { value: 'PD I', label: 'Salesforce Platform Developer I' },
    { value: '4', label: 'external systems integrated' },
  ],
};

// ---------------------------------------------------------------------------
// Projects. Add a new object to the list to show another project.
// `featured: true` gives a project the large card at the top (use it on one project);
// every other project appears as a card in the grid below it.
// Everything except name, kind, tagline, summary, tags and links is optional.
// ---------------------------------------------------------------------------

export type ProjectLink = { label: string; href: string; icon: 'github' | 'book-open' | 'package' | 'arrow-up-right' };
export type Project = {
  name: string;
  featured?: boolean;
  kind: string; // short label above the name, e.g. 'Open source · Apex library'
  tagline: string;
  summary: string;
  status?: string[]; // chips; the first one gets a green dot
  tags: string[];
  links: ProjectLink[];
  ideas?: { key: string; tone: 'retry' | 'terminal' | 'poison'; meaning: string; examples: string }[];
  highlights?: { title: string; body: string }[];
  stats?: { value: string; label: string }[];
  note?: string;
};

export const projects: Project[] = [
  {
    name: 'apex-resilience',
    featured: true,
    kind: 'Open source · Apex library',
    tagline: 'Decide what to retry. Retry it safely. Park what will never succeed.',
    summary:
      'An Apex library for Salesforce integrations that fail gracefully. Most retry frameworks assume a failure is worth retrying and only ask how many times. apex-resilience decides first: every failure gets one of three verdicts before anything is retried.',
    status: ['v0.1.0 released', 'Unlocked package', 'MIT licence'],
    tags: ['Apex', 'Queueable', 'Transaction Finalizers', 'Custom Metadata', 'GitHub Actions'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/akshit-1313/apex-resilience', icon: 'github' },
      { label: 'Read the write-up', href: 'https://github.com/akshit-1313/apex-resilience/blob/main/docs/article.md', icon: 'book-open' },
      { label: 'Install the package', href: 'https://github.com/akshit-1313/apex-resilience#installing', icon: 'package' },
    ],
    ideas: [
      {
        key: 'RETRYABLE',
        tone: 'retry',
        meaning: 'Transient. The same request can succeed later, so retry it with backoff.',
        examples: 'Timeouts · 429 · most 5xx · UNABLE_TO_LOCK_ROW',
      },
      {
        key: 'TERMINAL',
        tone: 'terminal',
        meaning: 'Something outside the message must be fixed first. A person fixes the cause, then replays.',
        examples: '401 · 403 · 404 · 409 · missing master data',
      },
      {
        key: 'POISON',
        tone: 'poison',
        meaning: 'Only a different message can succeed. Quarantine it instead of filling the queue.',
        examples: 'Unparseable payload · 400 · 422 · repeated identical failures',
      },
    ],
    highlights: [
      {
        title: 'Failure classifiers',
        body: 'HTTP responses (status codes and SOAP faults), callout exceptions, DML errors and other Apex exceptions, behind one interface.',
      },
      {
        title: 'Durable request ledger',
        body: 'Each request is a record, attempted by a Queueable with a Transaction Finalizer, with idempotency keys and dead-lettering.',
      },
      {
        title: 'Backoff and a sweeper',
        body: 'Exponential backoff with full jitter; a scheduled sweeper dispatches due work and recovers orphaned requests.',
      },
      {
        title: 'Circuit breaker and bulkheads',
        body: 'Per-integration policies in Custom Metadata stop one failing endpoint from using the whole async allowance.',
      },
      {
        title: 'Row-lock retries for batch DML',
        body: 'Partial DML that queues only the rows that failed on UNABLE_TO_LOCK_ROW and returns every other failure.',
      },
      {
        title: 'Overrides without code',
        body: 'Custom Metadata rules re-classify a failure for one integration, such as an ERP that reports a business error as a 500.',
      },
    ],
    stats: [
      { value: '4', label: 'failure classifiers, one per failure kind' },
      { value: '1.4', label: 'lines of tests per line of library code' },
      { value: '90%', label: 'test coverage gate in CI' },
      { value: '10', label: 'architecture decision records' },
    ],
    note: 'Every pull request runs Prettier and Salesforce Code Analyzer, then deploys to a fresh scratch org and runs the Apex tests.',
  },  {
    name: 'access-explainer',
    kind: 'Open source · Apex, LWC and Agentforce',
    tagline: 'Why can (or can’t) this user see this record?',
    summary:
      'Explains every reason a user can or can’t read, edit or delete a record or field: ownership, org-wide defaults, the role hierarchy, sharing rules, queues, permission sets and field-level security. Salesforce’s own verdict is always the answer; gaps are reported, never guessed.',
    status: ['v0.1.0 released', 'Unlocked package', 'MIT licence'],
    tags: ['Apex', 'LWC', 'Agentforce action', 'Sharing model', 'Jest'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/akshit-1313/access-explainer', icon: 'github' },
      { label: 'How it was verified', href: 'https://github.com/akshit-1313/access-explainer/blob/main/docs/demo.md', icon: 'book-open' },
      { label: 'Install', href: 'https://github.com/akshit-1313/access-explainer#install', icon: 'package' },
    ],
  },
];

export const experience = [
  {
    company: 'Dealermatix',
    role: 'Software Engineer',
    period: 'Jan 2025 – Present',
    location: 'Mohali, India',
    points: [
      'Own end-to-end delivery across client engagements spanning Sales, Purchase, Inventory and Service processes.',
      'Build inbound Apex REST endpoints and batch processors that ingest nested JSON payloads from third-party systems and map them across related objects in a managed-package data model.',
      'Develop REST API integrations with Named Credentials and Platform Events, and automate processes with Flows.',
      'Integrate Salesforce with SAP (via SAP PI), Microsoft Dynamics 365, Tally and FTP servers.',
      'Run data migrations with Data Loader, Bulk API and custom scripts; build retry handling into Apex batch jobs so records that fail on row-lock contention are re-queued and reprocessed instead of dropped.',
      'Bulkify Apex and move CPU-intensive processing into Queueable and future methods, using scheduled-path Flows to split work across transactions within governor limits.',
      'Lead UAT cycles and production releases, resolve post-release defects and handle on-call support for critical incidents.',
    ],
    stack: ['Apex', 'LWC', 'Aura', 'Visualforce', 'Flows', 'Experience Cloud', 'Platform Events', 'Bulk API', 'SFDX', 'Git'],
  },
];

export const skills = [
  {
    group: 'Salesforce development',
    items: ['Apex', 'Lightning Web Components', 'Aura Components', 'Visualforce', 'Apex Triggers', 'Batch Apex', 'Queueable Apex', 'Future Methods', 'SOQL', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    group: 'Platform',
    items: ['Sales Cloud', 'Service Cloud', 'Experience Cloud', 'Flows', 'Validation rules', 'Approval processes', 'Record types', 'Page layouts', 'Custom objects & fields', 'Custom Metadata'],
  },
  {
    group: 'Integrations',
    items: ['REST APIs', 'Apex REST endpoints', 'Platform Events', 'Named Credentials', 'Tooling API', 'JSON payloads', 'FTP & CSV file integration', 'Postman'],
  },
  {
    group: 'Security & access',
    items: ['Profiles', 'Permission sets', 'Sharing rules', 'Org-wide defaults', 'Field-level security'],
  },
  {
    group: 'Data & deployment',
    items: ['Data Loader', 'Bulk API', 'Salesforce Inspector', 'Data mapping', 'Salesforce CLI (SFDX)', 'Git', 'VS Code', 'Change Sets'],
  },
  {
    group: 'Engineering practices',
    items: ['Apex test classes', 'Bulkification', 'Debugging', 'AI-assisted development (Claude Code)', 'Code review', 'Documentation', 'UAT', 'Release management', 'On-call support'],
  },
];

export const credentials = {
  certifications: [
    { name: 'Salesforce Certified Platform Developer I', detail: 'CRT-450' },
  ],
  education: {
    degree: 'Bachelor of Engineering, Information Technology',
    school: 'University Institute of Engineering and Technology (UIET), Panjab University',
    place: 'Chandigarh, India',
    period: '2021 – 2025',
    grade: 'CGPA 8.71 / 10',
  },
};
