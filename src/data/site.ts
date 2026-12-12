// All site content lives here. Edit this file to update the site.
// Facts come from Akshit's CV and the apex-resilience and access-explainer repositories; keep them in step.
// The site is public: client results are described by industry, never by client name.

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
    'Akshit Gupta is a Salesforce Developer in Mohali, India: integrations with SAP, Microsoft Dynamics 365, Tally and FTP systems, and development with Apex, LWC, Flows and Experience Cloud. Author of two open-source Salesforce packages, apex-resilience and access-explainer.',
  repo: 'https://github.com/akshit-1313/Akshit-Portfolio',
};

export const hero = {
  headline: 'Salesforce development that holds up in production.',
  lead: 'I’m a Salesforce Developer with 2+ years of end-to-end delivery for automotive, electric-vehicle, manufacturing and consumer-goods clients. I connect Salesforce to SAP, Dynamics 365, Tally and FTP systems, build with Apex, LWC, Flows and Experience Cloud, and carry the work through data migration, UAT and release.',
  facts: [
    { value: '2+ yrs', label: 'Salesforce development' },
    { value: '5', label: 'client engagements delivered' },
    { value: '4', label: 'external systems integrated' },
    { value: 'PD I', label: 'Salesforce Platform Developer I' },
  ],
  // The card beside the headline: one line per area of work, each with something that shows it.
  areas: [
    {
      title: 'Integrations',
      body: 'Apex REST endpoints and batch jobs for SAP, Dynamics 365, Tally and FTP',
      proof: 'nightly sync errors ~1,800 → 0',
    },
    {
      title: 'Data migration',
      body: 'Migrations with Data Loader, Bulk API and custom scripts',
      proof: 'Bulk API',
    },
    {
      title: 'Security & access',
      body: 'Sharing, permissions and field-level security, explained record by record',
      proof: 'access-explainer',
    },
    {
      title: 'Resilience',
      body: 'Integration retries that classify a failure before acting on it',
      proof: 'apex-resilience',
    },
    {
      title: 'LWC & Agentforce',
      body: 'Jest-tested components and an Apex action an agent can call',
      proof: 'tested with a live agent',
    },
  ],
};

// ---------------------------------------------------------------------------
// Projects. Add a new object to the list to show another project. The first two appear side by
// side as equal panels; any further projects appear as smaller cards below them.
// Everything except name, kind, tagline, summary, tags and links is optional.
// ---------------------------------------------------------------------------

export type ProjectLink = { label: string; href: string; icon: 'github' | 'book-open' | 'package' | 'arrow-up-right' };
export type Tone = 'ok' | 'retry' | 'terminal' | 'poison';
export type Project = {
  name: string;
  kind: string; // short label above the name, e.g. 'Open source · Apex library'
  tagline: string;
  summary: string;
  status?: string[]; // chips; the first one gets a green dot
  tags: string[];
  links: ProjectLink[];
  ideasTitle?: string;
  ideas?: { key: string; tone: Tone; meaning: string; examples: string }[];
  highlights?: { title: string; body: string }[];
  stats?: { value: string; label: string }[];
  note?: string;
};

export const projects: Project[] = [
  {
    name: 'apex-resilience',
    kind: 'Open source · Apex library',
    tagline: 'Decide what to retry. Retry it safely. Park what will never succeed.',
    summary:
      'An Apex library for Salesforce integrations that fail gracefully. Most retry frameworks only ask how many times to retry; apex-resilience first decides whether a failure is worth retrying at all.',
    status: ['v0.1.0 released', 'Unlocked package', 'MIT licence'],
    tags: ['Apex', 'Queueable', 'Transaction Finalizers', 'Custom Metadata', 'GitHub Actions'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/akshit-1313/apex-resilience', icon: 'github' },
      { label: 'Read the write-up', href: 'https://github.com/akshit-1313/apex-resilience/blob/main/docs/article.md', icon: 'book-open' },
      { label: 'Install', href: 'https://github.com/akshit-1313/apex-resilience#installing', icon: 'package' },
    ],
    ideasTitle: 'Every failure gets a verdict before anything is retried',
    ideas: [
      { key: 'RETRYABLE', tone: 'retry', meaning: 'Retry later, with backoff.', examples: 'Timeouts · 429 · most 5xx' },
      { key: 'TERMINAL', tone: 'terminal', meaning: 'A person fixes the cause, then replays.', examples: '401 · 403 · 404 · 409' },
      { key: 'POISON', tone: 'poison', meaning: 'Quarantine the message.', examples: '400 · 422 · unparseable' },
    ],
    highlights: [
      {
        title: 'Failure classifiers',
        body: 'HTTP responses and SOAP faults, callout exceptions, DML errors and other Apex exceptions, behind one interface.',
      },
      {
        title: 'Durable request ledger',
        body: 'Each request is a record, attempted by a Queueable with a Transaction Finalizer, with idempotency keys and dead-lettering.',
      },
      {
        title: 'Circuit breaker and bulkheads',
        body: 'Per-integration policies in Custom Metadata stop one failing endpoint from using the whole async allowance.',
      },
      {
        title: 'Row-lock retries for batch DML',
        body: 'Queues only the rows that failed on UNABLE_TO_LOCK_ROW and returns every other failure.',
      },
    ],
    stats: [
      { value: '4', label: 'failure classifiers, one per failure kind' },
      { value: '1.4', label: 'lines of tests per line of library code' },
      { value: '90%', label: 'test coverage gate in CI' },
      { value: '10', label: 'architecture decision records' },
    ],
    note: 'Every pull request runs Prettier and Salesforce Code Analyzer, then the Apex tests in a fresh scratch org.',
  },
  {
    name: 'access-explainer',
    kind: 'Open source · Apex, LWC and Agentforce',
    tagline: 'Why can (or can’t) this user see this record?',
    summary:
      'Explains every reason a user can or can’t read, edit or delete a record or field, from ownership and the role hierarchy to sharing rules, permission sets and field-level security. Salesforce’s own verdict is always the answer; where the reasons don’t add up, it says so instead of guessing.',
    status: ['v0.2.2 released', 'Unlocked package', 'MIT licence'],
    tags: ['Apex', 'LWC', 'Jest', 'Agentforce action', 'Sharing model'],
    links: [
      { label: 'View on GitHub', href: 'https://github.com/akshit-1313/access-explainer', icon: 'github' },
      { label: 'How it was verified', href: 'https://github.com/akshit-1313/access-explainer/blob/main/docs/demo.md', icon: 'book-open' },
      { label: 'Install', href: 'https://github.com/akshit-1313/access-explainer#install', icon: 'package' },
    ],
    ideasTitle: 'Its reasons are checked against Salesforce’s verdict',
    ideas: [
      { key: 'EXPLAINED', tone: 'ok', meaning: 'The reasons add up to Salesforce’s answer.', examples: 'owner · sharing rule · View All' },
      { key: 'UNEXPLAINED GRANT', tone: 'retry', meaning: 'Allowed, but no reason found: it says so.', examples: 'e.g. a territory' },
      { key: 'UNEXPLAINED DENIAL', tone: 'terminal', meaning: 'Denied despite the reasons: it shows them.', examples: 'e.g. a setting turned off' },
    ],
    highlights: [
      {
        title: 'Both layers of access',
        body: 'Object permissions from profiles and permission sets, and record sharing from owners, roles, rules, queues, parent records and activities.',
      },
      {
        title: 'Tested in client orgs',
        body: 'Run in five client sandboxes over two rounds; every gap the comparison found became a scenario test, then a fix.',
      },
      {
        title: 'An action for Agentforce',
        body: 'An invocable Apex action answers in plain English, tested through a live agent in a Developer Edition.',
      },
      {
        title: 'Safe to hand to support',
        body: 'The analysis runs in system mode behind a custom permission and never shows record names the viewer can’t see.',
      },
    ],
    stats: [
      { value: '98.9%', label: 'of 1,638 user–record pairs explained in five client sandboxes (v0.2.1)' },
      { value: '783/784', label: 'verdicts agree with Salesforce, every user in a Developer Edition' },
      { value: '112', label: 'Apex tests, 96% coverage' },
      { value: '16', label: 'architecture decision records' },
    ],
    note: 'Every pull request runs Prettier, Code Analyzer and Jest, then the Apex tests in a fresh scratch org.',
  },
];

// "What I build on Salesforce": one row per kind of work, with the main tool on the right.
export const services = {
  title: 'What I build on Salesforce',
  lead: 'Five client engagements at Dealermatix, across sales, purchase, inventory and service.',
  rows: [
    { name: 'Integrations', line: 'Apex REST and batch jobs for SAP, Dynamics 365, Tally.', value: 'Apex REST' },
    { name: 'Data migration', line: 'Data Loader, Bulk API and row-lock retries in batch Apex.', value: 'Bulk API' },
    { name: 'Security and access', line: 'Profiles, permission sets, sharing rules and FLS.', value: 'Sharing' },
    { name: 'Screens', line: 'LWC, Aura, Visualforce and Experience Cloud.', value: 'Lightning' },
    { name: 'Automation', line: 'Flows, Platform Events and Queueable jobs.', value: 'Flows' },
  ],
};

// "How I ship a change in 3 steps": each step with a real screenshot from the open-source repositories.
export const process = {
  title: 'How I ship a change in 3 steps',
  steps: [
    {
      title: 'Apex and LWC in a scratch org',
      line: 'Apex, LWC and Flows in VS Code, with Salesforce CLI and Git.',
      img: 'img/step-build-code.jpg', small: 'img/step-build-code-480.jpg', w: 840, h: 643,
      alt: 'The RecordAccessExplainer Apex class on GitHub',
    },
    {
      title: 'Apex tests on every pull request',
      line: 'Each pull request runs in a fresh scratch org, then UAT.',
      img: 'img/step-test-ci.jpg', small: 'img/step-test-ci-480.jpg', w: 840, h: 560,
      alt: 'A passing GitHub Actions run: static analysis and scratch-org tests',
    },
    {
      title: 'Releases and on-call support',
      line: 'Production releases, post-release fixes and on-call for critical incidents.',
      img: 'img/step-release.jpg', small: 'img/step-release-480.jpg', w: 840, h: 522,
      alt: 'The access-explainer v0.2.2 release on GitHub',
    },
  ],
};

export const experience = [
  {
    company: 'Dealermatix',
    role: 'Software Engineer',
    period: 'Jan 2025 – Present',
    location: 'Mohali, India',
    points: [
      'Own end-to-end delivery across five client engagements spanning Sales, Purchase, Inventory and Service processes.',
      'Build inbound Apex REST endpoints and batch processors that ingest nested JSON payloads from third-party systems and map them across related objects in a managed-package data model.',
      'Develop REST API integrations with Named Credentials and Platform Events, and automate processes with Flows.',
      'Integrate Salesforce with SAP (via SAP PI), Microsoft Dynamics 365, Tally and FTP servers.',
      'Run data migrations with Data Loader, Bulk API and custom scripts; build retry handling into Apex batch jobs so records that fail on row-lock contention are re-queued and reprocessed instead of dropped.',
      'Bulkify Apex and move CPU-intensive processing into Queueable and future methods, using scheduled-path Flows to split work across transactions within governor limits.',
      'Lead UAT cycles and production releases, resolve post-release defects and handle on-call support for critical incidents.',
    ],
    results: [
      {
        client: 'Paper manufacturer',
        body: 'Rebuilt a silently failing nightly SAP master-data sync with external-ID upserts and per-row error logging, cutting nightly errors from about 1,800 to zero; automated re-triggering of failed SAP integrations, improving recovery efficiency by about 40%.',
      },
      {
        client: 'Consumer-electronics brand',
        body: 'Delivered a major business requirement during final implementation and go-live under strict timelines.',
      },
      {
        client: 'Electric-vehicle maker',
        body: 'Built the Salesforce side of a promotional campaign, including an eligibility API that verifies a customer’s purchase from their mobile number before granting entry.',
      },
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
