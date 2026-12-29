---
title: "Zero-Downtime Deployment with AI DevOps"
seoTitle: "Zero-Downtime Deployment with Docker, Caddy & kamal-proxy — OpsCrew AI DevOps"
description: "Achieve true zero-downtime deployments on any VPS or cloud server with kamal-proxy behind Caddy or nginx, one-off database migrations, health checks, and instant digest rollbacks."
primaryKeyword: "zero-downtime deployment"
secondaryKeywords:
  - "AI DevOps CI/CD"
  - "Docker Compose zero downtime"
  - "kamal-proxy Caddy"
  - "instant image digest rollback"
  - "pull request preview environments"
badge: "CI/CD & Deploys"
order: 3
readingTime: "6 min read"
updatedDate: "2026-12-29"
heroStat:
  value: "0s"
  label: "Dropped traffic during releases with 60s health checks & 30s connection draining"
cliCommand: "npx opscrew rollback"
keyTakeaways:
  - "OpsCrew pairs kamal-proxy behind Caddy, nginx, or OpenLiteSpeed so traffic switches only after the new container passes health checks."
  - "One-off database migrations run before traffic cutover, preventing schema-mismatch outages."
  - "Rollbacks restore the previous container by immutable image digest—no rebuild required—and pause deploys until resumed."
  - "Works natively with GitHub Actions, GitLab CI, Gitea, Forgejo, Bitbucket Pipelines, and Azure Pipelines."
faqs:
  - question: "How does OpsCrew achieve zero downtime without Kubernetes?"
    answer: "OpsCrew configures kamal-proxy behind Caddy, nginx, or OpenLiteSpeed. On each deploy, the new container boots alongside the live one, runs one-off migrations, passes a 60-second health-check window, and takes over traffic while the old container drains active requests for 30 seconds."
  - question: "What happens if a bad release slips past tests?"
    answer: "Run npx opscrew rollback. OpsCrew immediately switches traffic back to the previous container by immutable image digest without waiting for a CI rebuild, and pauses automated deploys until you resolve the issue."
  - question: "Does OpsCrew support pull request preview environments?"
    answer: "Yes. OpsCrew generates ephemeral PR/MR preview environments for GitHub and GitLab and supports promoting the exact same tested container image across dev, staging, and prod."
relatedHubs:
  - "ai-devops"
  - "ai-devops-multi-cloud-vps"
relatedCaseStudies:
  - "nextjs-saas-paas-to-hetzner"
  - "zero-downtime-cloud-retarget"
---

## Why Standard `docker compose up` Causes Downtime

Most DIY VPS tutorials run `docker compose pull && docker compose up -d`. That pattern stops the live container before the new one is ready to serve requests—causing 502 Bad Gateway errors on every push, broken in-flight API calls, and painful recovery when a migration fails.

OpsCrew eliminates that entire failure class out of the box with a battle-tested, zero-downtime deployment flow committed directly to your repository's CI/CD pipeline.

## Inside OpsCrew's Zero-Downtime Release Flow

Every push to your release branch executes a deterministic sequence:

1. **Immutable container build & supply chain:** Builds a non-root, pinned image (from OpsCrew's Dockerfile, Buildpacks, Railpack, or your own Dockerfile) with SBOM and provenance metadata.
2. **One-off database migrations:** Executes schema migrations cleanly before switching live traffic.
3. **Health-gated traffic cutover (`kamal-proxy`):** Starts the new release behind **Caddy**, **nginx**, or **OpenLiteSpeed**, verifying your `/api/health` endpoint across a 60-second health check window.
4. **Graceful connection draining:** Drains active requests on the old container for 30 seconds before shutting it down.
5. **External verification:** Confirms from outside the server that the production domain responds over valid TLS.

## Instant Rollbacks by Image Digest

When an incident happens, waiting 8 minutes for a revert commit to rebuild in CI is unacceptable. With OpsCrew:

```bash
npx opscrew rollback
```

- Switches traffic immediately back to the previous known-good **image digest** (zero rebuild latency).
- Automatically pauses further deploys until your team explicitly resumes them.
- Pairs with OpsCrew's optional **[Hosted Dashboard](https://app.opscrew.dev/start?plan=free)** to stream live container logs and trigger alerts to Slack, Discord, or ntfy.

## Works With Your Existing Git Platform

OpsCrew generates native workflows for **GitHub Actions**, **GitLab CI** (cloud & self-managed), **Gitea**, **Forgejo**, **Bitbucket Cloud**, and **Azure DevOps**, including optional self-hosted runners and `dev → staging → prod` image promotion.
