---
title: "Zero-Downtime Cloud Provider Migration with opscrew retarget"
seoTitle: "Case Study: Zero-Downtime Cloud Provider Migration with opscrew retarget — OpsCrew"
description: "How a growing product moved a live production app and database between cloud providers with side-by-side provisioning, database replication, DNS cutover, and instant rollback safety."
primaryKeyword: "zero-downtime cloud migration"
category: "Multi-Cloud & Zero Lock-In"
scenarioLabel: "Reference Migration Blueprint"
order: 4
updatedDate: "2026-12-29"
stack:
  - "Docker Compose"
  - "PostgreSQL"
  - "Cloudflare DNS"
  - "OpenTofu"
  - "opscrew retarget"
cloudTarget: "Cross-Cloud VPS Retarget"
metrics:
  - value: "0%"
    label: "Vendor Lock-In"
    detail: "Same repo & plan.yaml seamlessly retargeted across 13+ supported providers"
  - value: "Side-by-Side"
    label: "Safe Cutover Model"
    detail: "Old server stays untouched until you explicitly run opscrew retarget --finish"
  - value: "Verified"
    label: "External TLS & Health"
    detail: "Automated external health and TLS check before final decommissioning"
beforeAfter:
  beforeLabel: "Manual Cloud Migration (Before)"
  afterLabel: "OpsCrew Retarget Workflow (After)"
  rows:
    - dimension: "Infrastructure Rewrite"
      before: "Rewriting Terraform modules & cloud-init per provider"
      after: "Single command: npx opscrew retarget --to <provider>"
    - dimension: "Cutover Risk"
      before: "High-risk weekend maintenance window"
      after: "Side-by-side provisioning, DB copy, DNS switch, then explicit --finish"
    - dimension: "Rollback Safety"
      before: "Complex DNS + backup restore under pressure"
      after: "Original server remains live until verified and confirmed"
    - dimension: "Post-Migration Cost Control"
      before: "Guessing instance sizes"
      after: "npx opscrew advise continuously checks right-sizing & savings"
cliSnippet: "npx opscrew retarget --to hetzner"
relatedHubs:
  - "ai-devops-multi-cloud-vps"
  - "zero-downtime-deployment"
  - "ai-devops-vs-paas"
---

## The Challenge

Teams rarely stay on their first cloud region or provider forever. Price changes, EU data residency requirements, or hardware performance improvements often motivate moving a live application from one cloud provider to another—yet manual cloud migrations routinely take days and carry high downtime risk.

## The OpsCrew AI DevOps Solution

Because OpsCrew abstracts cloud server providers behind a unified, open-source provider registry while emitting standard OpenTofu modules:

1. **Side-by-side build:** Running `npx opscrew retarget --to <provider>` generates a hash-approved OpenTofu plan for the destination provider and builds the hardened replacement server alongside the live one.
2. **Database copy & verification:** OpsCrew copies the database to the target server and verifies container readiness and TLS configuration.
3. **Controlled DNS switch:** DNS updates cleanly to the new server while the original server stays intact as a warm fallback.
4. **Explicit cleanup:** Only after confirming production health from outside does the engineer run `npx opscrew retarget --finish` to decommission the old server—followed by `npx opscrew advise` to keep compute right-sized over time.

## Outcome

Cloud portability stops being a theoretical slide-deck claim and becomes a repeatable, low-risk CLI workflow.
