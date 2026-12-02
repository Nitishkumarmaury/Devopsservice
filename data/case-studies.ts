export type CaseStudy = {
  slug: string;
  category: string;
  problem: string;
  approach: string;
  technologies: string[];
  outcome: string;
  constraints: readonly string[];
  investigation: readonly string[];
  validation: readonly string[];
  lessons: readonly string[];
  relatedServiceSlug: string;
  metrics?: readonly string[];
  /** How this kind of work is carried out, in technical detail. */
  walkthrough?: ReadonlyArray<{ heading: string; body: string }>;
  testimonial?: {
    quote: string;
    name: string;
    position: string;
    company: string;
    linkedinUrl?: string;
  };
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "multi-application-production-deployment",
    category: "Multi-Application Production Deployment",
    problem: "Several application services needed dependable deployment, proxying, SSL, and environment separation.",
    approach:
      "Deployed and managed multiple Next.js and NestJS services using PM2, Apache reverse proxy, SSL automation, and environment-specific CI/CD pipelines.",
    technologies: ["Next.js", "NestJS", "PM2", "Apache", "SSL", "CI/CD"],
    outcome: "Documented deployment path, SSL and proxy configuration, and safer release operations.",
    constraints: ["Existing server conventions had to be respected", "Deployment needed clear rollback notes", "Environment values required careful handling"],
    investigation: ["Reviewed runtime requirements", "Checked process management", "Mapped proxy and SSL routing"],
    validation: ["Application routes verified", "SSL and proxy behavior checked", "Deployment notes prepared"],
    lessons: ["Production deployment is strongest when process management, proxying, and handover are treated together."],
    walkthrough: [
      { heading: "Running several apps on shared servers", body: "When several Next.js and NestJS services share a server, each one needs its own port, its own PM2 process definition and its own environment file. We describe every process in a single PM2 ecosystem file so restarts, log locations and memory limits are explicit, and enable PM2's startup hook so services come back after a reboot. Each service gets a separate system user or at least a separate directory with tight permissions, so one compromised app cannot read another's secrets." },
      { heading: "Reverse proxy and SSL", body: "Apache (or Nginx) sits in front as the only public entry point. Each domain or subdomain maps to one upstream port through a virtual host, with HTTP redirected to HTTPS. Certificates are issued and renewed automatically with Let's Encrypt, and renewal is tested with a dry run so expiry never becomes an incident. Proxy timeouts, request size limits and forwarded headers are set deliberately rather than left at defaults that break uploads or real client IPs." },
      { heading: "Environment separation and releases", body: "Staging and production use separate environment files, databases and, where budget allows, separate servers. The CI/CD pipeline deploys to staging on merge and to production on an explicit release, using the same build. Every release step (pull, install, build, restart, health check) is written down so someone other than the original engineer can run or roll back a deploy." },
    ],
    relatedServiceSlug: "application-deployment",
  },
  {
    slug: "centralized-infrastructure-monitoring",
    category: "Centralized Infrastructure Monitoring",
    problem: "Production services were running without reliable visibility into uptime, server health, or application checks.",
    approach:
      "Built a Prometheus and Grafana monitoring environment using Node Exporter, Blackbox Exporter, and custom application health checks.",
    technologies: ["Prometheus", "Grafana", "Node Exporter", "Blackbox Exporter"],
    outcome: "Dashboards, health signals, and alerting paths that make production behavior easier to act on.",
    constraints: ["Monitoring needed to remain lightweight", "Signals had to be understandable for handover", "Alerts needed a practical response path"],
    investigation: ["Identified important service checks", "Reviewed server resource signals", "Mapped dashboard and alert priorities"],
    validation: ["Exporter targets verified", "Dashboards reviewed", "Health checks tested"],
    lessons: ["Monitoring should start with signals teams can actually understand and respond to."],
    walkthrough: [
      { heading: "Choosing what to measure first", body: "Monitoring starts with a short list of questions the team needs answered: is the site up, is it fast enough, is any server about to run out of disk or memory, and did the last deploy break something. Node Exporter covers host metrics such as CPU, memory, disk and network; Blackbox Exporter probes public URLs and TLS certificates from the outside; application health endpoints report whether dependencies like the database respond." },
      { heading: "Dashboards people actually use", body: "Rather than importing dozens of generic dashboards, we build one overview board per environment that fits on a single screen: uptime and response time per site, error rate, and resource headroom per server, with drill-down boards for detail. Panels show thresholds so anyone can see at a glance whether a value is normal." },
      { heading: "Alerts with a response path", body: "Every alert rule needs a clear owner and a first action. Typical starting rules are: a site failing external probes for a few minutes, a certificate expiring within 14 days, disk usage above 85 percent, and sustained high memory on an application host. Alerts route to a channel the team watches, and each one links to a short runbook explaining what to check first." },
    ],
    relatedServiceSlug: "monitoring-observability",
  },
  {
    slug: "production-performance-investigation",
    category: "Production Performance Investigation",
    problem: "A live application needed diagnosis across proxy saturation, Node.js memory pressure, and slow endpoints.",
    approach:
      "Investigated Apache worker saturation, Node.js memory pressure, slow endpoints, server load, and application-level errors in a live production environment.",
    technologies: ["Apache", "Node.js", "PM2", "Linux", "Logs"],
    outcome: "Root-cause investigation notes, stabilization steps, and a clearer path for the next release window.",
    constraints: ["Live production behavior needed careful review", "Changes had to be reversible", "Findings needed to separate server and application factors"],
    investigation: ["Reviewed Apache and PM2 behavior", "Checked CPU, memory, and logs", "Mapped slow routes and error signals"],
    validation: ["Stabilization steps documented", "Server health reviewed", "Next release recommendations prepared"],
    lessons: ["Production performance work improves when infrastructure, process manager, and application logs are reviewed together."],
    walkthrough: [
      { heading: "Separating server limits from application problems", body: "Slow responses can come from the proxy, the process manager, the application code, the database or the server itself. The investigation starts by correlating timestamps across Apache access and error logs, PM2 logs and host metrics, so we can see whether slowness lines up with worker exhaustion, memory growth, CPU saturation or specific routes." },
      { heading: "Common findings in Node.js and Apache stacks", body: "Frequent causes include Apache running out of worker slots because upstream requests are slow, Node.js processes growing in memory until PM2 restarts them mid-request, a few unindexed database queries behind popular endpoints, and synchronous work blocking the event loop. Each finding is confirmed with evidence before any change is proposed." },
      { heading: "Stabilising safely in production", body: "Changes in a live system are made one at a time and are reversible: tuning proxy timeouts and worker limits, setting sensible PM2 memory restart thresholds, adding cluster mode where the app supports it, and caching or optimising the slowest endpoints. After each change, the same metrics are compared with the baseline so improvements are measured rather than assumed." },
    ],
    relatedServiceSlug: "linux-server-security",
  },
  {
    slug: "automated-cicd-deployment",
    category: "Automated CI/CD Deployment",
    problem: "Manual releases were slow, inconsistent, and difficult to validate safely after deployment.",
    approach:
      "Created Bitbucket Pipelines for automated builds, secure artifact transfer, server-side deployment, process restart, and health validation.",
    technologies: ["Bitbucket Pipelines", "SSH", "PM2", "Health Checks"],
    outcome: "Repeatable release pipeline with validation checks, controlled restart steps, and handover notes.",
    constraints: ["Deployment secrets needed secure handling", "Server-side release steps needed predictable behavior", "Health checks needed to be simple and useful"],
    investigation: ["Mapped manual release steps", "Reviewed build and restart commands", "Identified deployment validation checks"],
    validation: ["Pipeline run reviewed", "Health check step confirmed", "Rollback notes prepared"],
    lessons: ["Automation works best when every step is documented, repeatable, and easy to validate after release."],
    walkthrough: [
      { heading: "Turning a manual release into a pipeline", body: "The starting point is writing down the exact manual steps someone performs today: which commands, in what order, on which server, and how they check it worked. Those steps become pipeline stages: install dependencies with a lock file, run tests, build, package the result as an artifact, and transfer it to the server." },
      { heading: "Secure deployment over SSH", body: "The pipeline connects to the server with a dedicated deploy key that can only do what deployment requires, stored as a secured pipeline variable. The deploy user has no broader sudo rights than needed. Releases go into a new directory and a symlink is switched to the new version, so the previous release stays on disk for an instant rollback." },
      { heading: "Validation after every deploy", body: "After PM2 reloads the process, the pipeline calls a health endpoint and checks a few key routes. If the check fails, the pipeline marks the deployment as failed and the team switches the symlink back to the previous release. The result is a release that anyone on the team can trigger, with the same steps and checks every time." },
    ],
    relatedServiceSlug: "cicd-automation",
  },
];

export const caseStudyCategories = [
  "Production Deployment",
  "Infrastructure Monitoring",
  "Performance Investigation",
  "CI/CD Automation",
  "Server Migration",
  "Production Recovery",
] as const;

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}
