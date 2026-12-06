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
  trailhead: '',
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
  lead: 'I’m a Salesforce Developer with 2+ years of end-to-end delivery. I build integrations between Salesforce and external systems with Apex, custom REST endpoints and batch processing, and develop in Apex, LWC, Aura, Visualforce, Flows and Experience Cloud.',
  facts: [
    { value: '2+ yrs', label: 'Salesforce development' },
    { value: 'PD I', label: 'Salesforce certified' },
    { value: 'v0.1.0', label: 'Open-source Apex library' },
  ],
};

export const project = {
  name: 'apex-resilience',
  tagline: 'Decide what to retry. Retry it safely. Park what will never succeed.',
  summary:
    'An open-source Apex library for Salesforce integrations that fail gracefully. Most retry frameworks assume a failure is worth retrying and only ask how many times. apex-resilience makes that decision its main abstraction: every failure gets one of three verdicts before anything is retried.',
  repo: 'https://github.com/akshit-1313/apex-resilience',
  article: 'https://github.com/akshit-1313/apex-resilience/blob/main/docs/article.md',
  install: 'https://github.com/akshit-1313/apex-resilience#installing',
  adrs: 'https://github.com/akshit-1313/apex-resilience/tree/main/docs/adr',
  badges: ['v0.1.0 released', 'Unlocked package', 'MIT licence'],
  verdicts: [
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
  features: [
    {
      title: 'Failure classifiers',
      body: 'HTTP responses (status codes and SOAP 1.1/1.2 faults), callout exceptions, DML errors and other Apex exceptions, all behind one FailureClassifier interface.',
    },
    {
      title: 'Durable request ledger',
      body: 'Each request is a record on a custom object, attempted by a Queueable with a Transaction Finalizer, with optional idempotency keys and dead-lettering.',
    },
    {
      title: 'Backoff and a sweeper',
      body: 'Minute-granular exponential backoff with full jitter. A scheduled sweeper dispatches due work and recovers orphans whose job and Finalizer both died.',
    },
    {
      title: 'Circuit breaker and bulkheads',
      body: 'Per-integration policies in Custom Metadata: a circuit opens after repeated failures, and a concurrency cap keeps one integration from using the whole async allowance.',
    },
    {
      title: 'Row-lock retries for batch DML',
      body: 'Partial DML that queues only the rows that failed on UNABLE_TO_LOCK_ROW, and returns every other failure to the caller.',
    },
    {
      title: 'Overrides without code',
      body: 'Custom Metadata rules re-classify a failure for one integration, such as an ERP that reports a business error as a 500. Optional Nebula Logger integration through Callable.',
    },
  ],
  stats: [
    { value: '~2,500', label: 'lines of Apex' },
    { value: '~3,700', label: 'lines of Apex tests' },
    { value: '90%', label: 'coverage gate in CI' },
    { value: '10', label: 'architecture decision records' },
  ],
  ci: 'Every pull request runs Prettier and Salesforce Code Analyzer, deploys to a fresh scratch org and runs the Apex tests behind a 90% org-wide coverage gate.',
  // Taken from the project README.
  code: `public class SapOrderHandler implements IntegrationRequestHandler {
  public IntegrationFailure handle(IntegrationRequest__c request) {
    HttpRequest call = new HttpRequest();
    call.setEndpoint('callout:SAP_PI/orders');
    call.setMethod('POST');
    call.setBody(request.Payload__c);
    HttpResponse response = new Http().send(call);
    return response.getStatusCode() < 300
      ? null
      : IntegrationFailure.fromResponse(request.Integration__c, response);
  }
}

IntegrationRequests.submit(new IntegrationRequest__c(
  Integration__c = 'SAP_PI_Orders',
  Handler__c = 'SapOrderHandler',
  Payload__c = JSON.serialize(order),
  IdempotencyKey__c = 'ORDER-' + order.Id
));`,
};

export const experience = [
  {
    company: 'Dealermatix',
    role: 'Software Engineer',
    period: 'Jan 2025 – Present',
    location: 'Mohali, India',
    points: [
      'Own end-to-end delivery across client engagements spanning Sales, Purchase, Inventory and Service processes.',
      'Build inbound Apex REST endpoints and batch processors that ingest nested JSON payloads from third-party systems and map them across related objects in a managed-package data model.',
      'Develop REST API integrations with Named Credentials and Platform Events, and automate processes with Flows. Integrated Salesforce with SAP (via SAP PI), Microsoft Dynamics 365, Tally and FTP servers.',
      'Run data migrations with Data Loader, Bulk API and custom scripts; build retry handling into Apex batch jobs so records that fail on row-lock contention are re-queued and reprocessed instead of dropped.',
      'Bulkify Apex and move CPU-heavy processing into Queueable and future methods and scheduled-path Flows to stay within governor limits.',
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
    items: ['REST API integrations', 'Custom Apex REST endpoints', 'Platform Events', 'Named Credentials', 'Tooling API', 'JSON payloads', 'FTP & CSV file integration', 'Postman'],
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
