export const SITE = {
  name: "OpsCrew",
  tagline: "Open-Source AI DevOps CLI, MCP Server & Hosted Control Plane",
  url: "https://opscrew-hub.github.io",
  mainDomain: "https://opscrew.dev",
  docsUrl: "https://docs.opscrew.dev",
  blogUrl: "https://opscrew.dev/blog/",
  githubOrgUrl: "https://github.com/opscrew-hub",
  githubRepoUrl: "https://github.com/opscrew-hub/opscrew",
  wikiUrl: "https://github.com/opscrew-hub/opscrew/wiki",
  npmUrl: "https://www.npmjs.com/package/opscrew",
  youtubeUrl: "https://www.youtube.com/@opscrew-dev",
  cta: {
    startFree: "https://app.opscrew.dev/start?plan=free",
    pricing: "https://opscrew.dev/pricing/",
    docs: "https://docs.opscrew.dev/",
    github: "https://github.com/opscrew-hub/opscrew",
    cliInit: "npx opscrew init",
    cliScan: "npx opscrew scan",
    cliMcp: "npx opscrew mcp install",
  },
  media: {
    dashboardVideo: "https://github.com/user-attachments/assets/fdc8e119-b5ca-4db2-8d8d-fbdfdefa5ec2",
    headerGif: "https://raw.githubusercontent.com/opscrew-hub/opscrew/main/.github/assets/opscrew-header.gif",
    architectureDiagram: "https://raw.githubusercontent.com/opscrew-hub/opscrew/main/.github/assets/opscrew-architecture.jpg",
    deployFlowDiagram: "https://raw.githubusercontent.com/opscrew-hub/opscrew/main/.github/assets/opscrew-zero-downtime-deploy-flow.jpg",
  },
  ogImage: "https://raw.githubusercontent.com/opscrew-hub/opscrew/main/.github/assets/opscrew-architecture.jpg",
  deployFlowImage: "https://raw.githubusercontent.com/opscrew-hub/opscrew/main/.github/assets/opscrew-zero-downtime-deploy-flow.jpg",
} as const;

export const NAV_LINKS = [
  { label: "AI DevOps", href: "/" },
  { label: "Topic Hubs", href: "/hubs/" },
  { label: "Case Studies", href: "/case-studies/" },
  { label: "Pricing", href: SITE.cta.pricing, external: true },
  { label: "Docs", href: SITE.docsUrl, external: true },
];

export const PIPELINE_STEPS = [
  {
    step: "01",
    cmd: "npx opscrew scan",
    title: "Zero-AI Security Scan",
    desc: "Detects leaked secrets, exposed Supabase/Firebase rules, and risky config locally with no API key required.",
  },
  {
    step: "02",
    cmd: "npx opscrew analyze",
    title: "Repository Intelligence",
    desc: "Maps frameworks, databases, background workers, and environment variables across monorepos and polyglot apps.",
  },
  {
    step: "03",
    cmd: "npx opscrew design",
    title: "Costed Architecture Plan",
    desc: "Proposes production topologies with upfront monthly cloud cost estimates before a single server is provisioned.",
  },
  {
    step: "04",
    cmd: "npx opscrew adapt",
    title: "Plain-File PR Generation",
    desc: "Opens a PR adding non-root Dockerfiles, .dockerignore, health checks, and CI/CD workflows directly to your repo.",
  },
  {
    step: "05",
    cmd: "npx opscrew provision",
    title: "Plan-Hash Approved Apply",
    desc: "Provisions OpenTofu/Terraform, Caddy/nginx, kamal-proxy, and TLS only after you approve the exact SHA-256 plan hash.",
  },
  {
    step: "06",
    cmd: "npx opscrew verify && npx opscrew secure",
    title: "External Verify & Hardening Audit",
    desc: "Confirms live HTTPS health from outside, audits SSH/firewall/WireGuard posture, and writes SECURITY_REPORT.md.",
  },
];

export const COMPARISON_ROWS = [
  {
    capability: "Infrastructure Ownership & Lock-In",
    opscrew: "100% yours — plain OpenTofu, Docker, Caddy/nginx & CI files in Git",
    paas: "Vendor-managed proprietary runtime (high lock-in)",
    selfPaaS: "Panel database manages stack state (medium lock-in)",
    diy: "100% yours, but 40–120 hours of manual wiring",
  },
  {
    capability: "Always-On Control Plane Server Required",
    opscrew: "No — CLI runs locally or in CI; optional hosted dashboard",
    paas: "Vendor-hosted",
    selfPaaS: "Yes — requires dedicated control-plane server",
    diy: "No",
  },
  {
    capability: "AI Coding Agent & MCP Integration",
    opscrew: "Native Claude Code, Codex, Antigravity plugins + MCP server",
    paas: "Partial MCP / platform plugins",
    selfPaaS: "Panel MCP servers",
    diy: "None out of the box",
  },
  {
    capability: "Safety Gate for AI Infrastructure Changes",
    opscrew: "Mandatory plan + policy check + SHA-256 plan-hash approval",
    paas: "Platform-specific",
    selfPaaS: "UI click-ops",
    diy: "Manual PR review only",
  },
  {
    capability: "Zero-Downtime Deploys & Digest Rollback",
    opscrew: "Built-in kamal-proxy + 60s health check + instant digest rollback",
    paas: "Built-in",
    selfPaaS: "Built-in",
    diy: "Must engineer & maintain yourself",
  },
  {
    capability: "Multi-Cloud & VPS Breadth",
    opscrew: "13 VPS providers + AWS, GCP, Azure plugins + own VPS/Portainer",
    paas: "Single vendor cloud",
    selfPaaS: "Any VPS",
    diy: "Any cloud (manual HCL per cloud)",
  },
];

export const HOME_FAQS = [
  {
    question: "What is AI DevOps and how does OpsCrew implement it safely?",
    answer:
      "AI DevOps uses AI agents to automate repository analysis, infrastructure architecture, Dockerization, CI/CD generation, server hardening, and ongoing drift or cost optimization. OpsCrew makes AI DevOps production-safe by separating AI planning from deterministic execution: every infrastructure mutation requires a generated OpenTofu/Terraform plan, policy checks, and an explicit human approval bound to the plan's SHA-256 hash.",
  },
  {
    question: "Can I use OpsCrew AI DevOps without an AI API key?",
    answer:
      "Yes. Core commands including npx opscrew scan, init, interview, design, provision, verify, secure, logs, status, drift, and rollback require no AI model key at all. Passing --no-ai to analyze and adapt runs the full workflow deterministically for free.",
  },
  {
    question: "What happens if my team stops using OpsCrew later?",
    answer:
      "Nothing breaks. OpsCrew commits standard OpenTofu/Terraform modules, Docker Compose, Caddy or nginx configs, and GitHub Actions/GitLab CI workflows directly into your repository, running on your own cloud account. There is zero proprietary runtime and zero vendor lock-in.",
  },
  {
    question: "Which AI coding assistants and clouds does OpsCrew support?",
    answer:
      "OpsCrew ships native plugins for Claude Code, OpenAI Codex, and Google Antigravity, plus an MCP server (npx opscrew mcp install) for VS Code, Grok Build, and Claude Desktop. It supports 13 built-in cloud server providers (Hetzner, DigitalOcean, Contabo, OVHcloud, Linode, Vultr, Scaleway, UpCloud, IONOS, Kamatera, netcup, Proxmox VE), official AWS/GCP/Azure plugins, existing VPS/Portainer hosts, and GitHub, GitLab, Gitea, Forgejo, Bitbucket, and Azure DevOps.",
  },
  {
    question: "When should a team upgrade from the free CLI to the OpsCrew Hosted Dashboard?",
    answer:
      "The Apache-2.0 CLI is free forever for individual developers and repositories. Teams adopt the optional Hosted Dashboard (starting with a free tier at app.opscrew.dev/start?plan=free) when they want a shared web control plane across multiple projects: centralized approvals, live server-agent log streaming, scheduled drift & security alerts, and cloud spend forecasting.",
  },
];
