---
title: "Migrating a Next.js + PostgreSQL SaaS from Managed PaaS to Hetzner Cloud"
seoTitle: "Case Study: Next.js + Postgres PaaS to Hetzner Cloud with AI DevOps — OpsCrew"
description: "Reference architecture benchmark: moving a 4-engineer Next.js, Postgres, and background-worker SaaS from seat-billed PaaS ($380/mo) to hardened Hetzner Cloud ($29/mo) with zero-downtime deploys and PR previews."
primaryKeyword: "Next.js PaaS to Hetzner migration"
category: "Cost Optimization & PaaS Exit"
scenarioLabel: "Reference Architecture Benchmark"
order: 1
updatedDate: "2026-12-29"
stack:
  - "Next.js"
  - "PostgreSQL"
  - "Valkey"
  - "Docker"
  - "Caddy + kamal-proxy"
  - "GitHub Actions"
  - "OpenTofu"
cloudTarget: "Hetzner Cloud + Cloudflare DNS"
metrics:
  - value: "-92%"
    label: "Monthly Hosting Bill"
    detail: "$380/mo managed PaaS reduced to ~$29/mo on Hetzner Cloud + automated snapshots"
  - value: "0s"
    label: "Deploy Downtime"
    detail: "kamal-proxy 60s health checks + 30s connection draining on every merge"
  - value: "< 30 min"
    label: "Repo to Live TLS"
    detail: "Plain OpenTofu, Dockerfile, and GitHub Actions generated via reviewable PRs"
beforeAfter:
  beforeLabel: "Managed PaaS (Before)"
  afterLabel: "OpsCrew AI DevOps on Hetzner (After)"
  rows:
    - dimension: "Monthly Infrastructure Spend"
      before: "~$380/mo (4 seats + app instances + managed Postgres + Redis + bandwidth)"
      after: "~$29/mo (Hetzner Cloud compute + automated backups + Cloudflare DNS)"
    - dimension: "Infrastructure Ownership"
      before: "Proprietary vendor routing & runtime"
      after: "100% plain OpenTofu, Docker Compose, Caddyfile & GitHub Actions in Git"
    - dimension: "Pull Request Previews"
      before: "Paid per-seat add-on"
      after: "Built-in GitHub Actions preview recipe with automatic cleanup"
    - dimension: "Rollbacks"
      before: "Platform dashboard redeploy"
      after: "npx opscrew rollback — instant switch by immutable image digest"
    - dimension: "Security Posture"
      before: "Shared vendor defaults"
      after: "npx opscrew scan + hardened firewall + SOPS encrypted secrets + SECURITY_REPORT.md"
cliSnippet: "npx opscrew init && npx opscrew analyze && npx opscrew design"
relatedHubs:
  - "ai-devops-vs-paas"
  - "zero-downtime-deployment"
  - "ai-devops-multi-cloud-vps"
---

## The Challenge

A 4-engineer B2B SaaS running **Next.js**, **PostgreSQL**, **Valkey** (Redis-compatible cache/queue), and a background worker hit a familiar inflection point on managed PaaS: monthly bills climbed past **$380/mo** due to per-seat developer pricing, managed database tiers, and bandwidth overages.

The team wanted VPS economics on **Hetzner Cloud** without spending three weeks hand-writing Terraform, Caddy configs, firewall rules, and zero-downtime GitHub Actions—and without maintaining a separate always-on PaaS panel server.

## The OpsCrew AI DevOps Solution

Running OpsCrew directly inside the application repository turned the migration into a reviewable pull-request workflow:

1. **Pre-migration scan:** `npx opscrew scan` audited the repository locally (with zero AI API key) and flagged two stale `.env.local` tokens before containerization.
2. **Stack detection & costed design:** `npx opscrew analyze` and `npx opscrew design` detected the Next.js standalone build, PostgreSQL migrations, and worker process, proposing a right-sized Hetzner Cloud topology with automated snapshots (~$29/mo total).
3. **Adapt PR:** `npx opscrew adapt` opened a PR adding a pinned, non-root multi-stage `Dockerfile`, `.dockerignore`, and `/api/health` readiness endpoint.
4. **Plan-hash approved provisioning:** After merging the adapt PR, `npx opscrew provision` generated the OpenTofu plan for Hetzner Cloud and Cloudflare DNS, required explicit SHA-256 plan-hash approval, provisioned and hardened the server, and opened the `opscrew-deploy.yml` GitHub Actions workflow PR.
5. **External verification & hardening report:** `npx opscrew verify` and `npx opscrew secure` confirmed external HTTPS reachability and committed `opscrew/SECURITY_REPORT.md` and `opscrew/RUNBOOK.md`.

## Ongoing Operations & Team Visibility

With the Apache-2.0 CLI handling every deploy in GitHub Actions, the team connected the repository to the **OpsCrew Hosted Dashboard** (starting on the free tier) for centralized drift checks, live server-agent log streaming, and Slack/Discord alerts—keeping total annual savings above **$4,200/year** with zero vendor lock-in.
