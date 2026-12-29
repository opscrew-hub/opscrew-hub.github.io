---
title: "AI DevOps Security & Automated Server Hardening"
seoTitle: "AI DevOps Security, Secret Scanning & Server Hardening — OpsCrew"
description: "Harden production servers automatically with OpsCrew: free zero-AI secret scanning, WireGuard private networks, closed public SSH, SOPS encrypted secrets, and Cloudflare origin protection."
primaryKeyword: "AI DevOps security"
secondaryKeywords:
  - "automated server hardening"
  - "DevSecOps AI"
  - "WireGuard private network VPS"
  - "SOPS secrets recovery"
  - "free secret scanner CLI"
badge: "SecOps & Hardening"
order: 4
readingTime: "6 min read"
updatedDate: "2026-12-29"
heroStat:
  value: "$0"
  label: "Free local security scanner (npx opscrew scan) with zero AI key required"
cliCommand: "npx opscrew scan"
keyTakeaways:
  - "Start with npx opscrew scan to catch leaked API keys, exposed Supabase/Firebase configs, and risky defaults locally for free."
  - "OpsCrew provisions hardened firewalls, SSH controls, fail2ban, TLS/CAA records, and optional Cloudflare origin protection."
  - "Close public SSH completely by routing admin and database access over a private WireGuard mesh."
  - "Keep an encrypted recovery copy of production secrets in Git via SOPS (secrets.sops.json) and rotate credentials with npx opscrew rotate."
faqs:
  - question: "Does npx opscrew scan require an account or AI API key?"
    answer: "No. npx opscrew scan is a completely free, deterministic security scanner that runs locally on your repository without an AI key or cloud account."
  - question: "How does OpsCrew protect production databases on VPS servers?"
    answer: "Databases are never exposed to the public internet. OpsCrew binds internal services to private Docker networks and lets engineers reach production databases securely from their workstation over a private WireGuard network."
  - question: "How does OpsCrew audit server hardening after provisioning?"
    answer: "Running npx opscrew secure audits firewall rules, SSH configuration, TLS posture, and exposed ports, then writes a readable opscrew/SECURITY_REPORT.md in your repository."
relatedHubs:
  - "ai-devops"
  - "ai-devops-agents-mcp"
relatedCaseStudies:
  - "multi-service-gitlab-private-network"
  - "ai-coding-team-mcp-workflow"
---

## Security Built Into Every Layer of AI DevOps

Speed without hardening is a liability. Spinning up a cloud server in 60 seconds means nothing if port 22 accepts password logins, PostgreSQL listens on `0.0.0.0`, or an `.env` key leaked into your commit history.

OpsCrew treats **SecOps** as a first-class, deterministic stage of every deployment—starting before you even provision a server.

## Step 1: Catch Repository Risks Before Deploy (`npx opscrew scan`)

Run OpsCrew's built-in scanner locally or in CI with zero setup and no AI key:

```bash
npx opscrew scan
```

It inspects your repository for:
- Leaked API tokens, private keys, and cloud credentials
- Exposed Supabase or Firebase rules and misconfigured auth boundaries
- Risky container, environment, and production configuration patterns

## Step 2: Automated Server & Network Hardening (`npx opscrew secure`)

When OpsCrew provisions a server, hardening is baked into the OpenTofu and cloud-init baseline:

- **Minimal attack surface:** Firewall locked down to only required ingress ports; non-root containers by default.
- **Private WireGuard networking:** Close public SSH entirely and reach production servers or databases directly from authorized team devices over WireGuard.
- **Edge & TLS protection:** Automated HTTPS certificates, CAA records, and optional Cloudflare, Bunny.net, Gcore, or Fastly origin protection so attackers cannot bypass your CDN.
- **Auditable reports:** `npx opscrew secure` verifies live posture and commits `opscrew/SECURITY_REPORT.md` to your repo.

## Step 3: Encrypted Secrets Recovery & Credential Rotation

Never lose production credentials when a laptop dies—and never paste plaintext secrets into Slack:

- **Encrypted recovery:** OpsCrew stores an encrypted backup in `opscrew/secrets.sops.json` (with support for post-quantum recovery keys on Node.js 24.15+).
- **Zero-downtime rotation:** Run `npx opscrew rotate` to cycle credentials cleanly without manual SSH surgery.
- **Continuous alerts:** Connect the **[OpsCrew Hosted Dashboard](https://app.opscrew.dev/start?plan=free)** to receive scheduled security and drift alerts across every environment.
