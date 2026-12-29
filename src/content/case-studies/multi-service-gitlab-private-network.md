---
title: "Hardening a Multi-Service GitLab API & Worker Stack with WireGuard & SOPS"
seoTitle: "Case Study: Hardening a Multi-Service Stack with WireGuard & SOPS — OpsCrew AI DevOps"
description: "How a security-conscious backend team split web/API and PostgreSQL onto dedicated servers, closed public SSH over WireGuard, and automated security audits with OpsCrew."
primaryKeyword: "AI DevOps server hardening case study"
category: "Security & Private Networking"
scenarioLabel: "Reference Security Architecture"
order: 2
updatedDate: "2026-12-29"
stack:
  - "Node.js API"
  - "Background Workers"
  - "PostgreSQL"
  - "GitLab CI"
  - "WireGuard"
  - "SOPS"
  - "Cloudflare Origin Protection"
cloudTarget: "Split Placement VPS + GitLab CI"
metrics:
  - value: "0"
    label: "Public SSH / DB Ports"
    detail: "All admin SSH and database access routed exclusively through WireGuard"
  - value: "100%"
    label: "Encrypted Secret Recovery"
    detail: "secrets.sops.json committed to Git + one-command npx opscrew rotate"
  - value: "Automated"
    label: "Hardening & Drift Checks"
    detail: "Repeatable npx opscrew secure & npx opscrew drift audits on every change"
beforeAfter:
  beforeLabel: "Manual VPS Setup (Before)"
  afterLabel: "OpsCrew Hardened Split Stack (After)"
  rows:
    - dimension: "SSH & Database Exposure"
      before: "Port 22 open globally; manual iptables rules"
      after: "Public SSH closed; admin & DB access strictly over private WireGuard mesh"
    - dimension: "Origin Protection"
      before: "Direct origin IP reachable around CDN"
      after: "Cloudflare origin protection + automated TLS & CAA records"
    - dimension: "Secret Management"
      before: "Ad-hoc .env files copied over SCP"
      after: "Redacted pipeline + SOPS encrypted recovery + npx opscrew rotate"
    - dimension: "CI/CD Platform"
      before: "Manual SSH deploy script"
      after: "Generated .gitlab-ci.yml with GitLab Container Registry & zero-downtime switch"
cliSnippet: "npx opscrew scan && npx opscrew secure"
relatedHubs:
  - "ai-devops-security-hardening"
  - "ai-devops"
  - "zero-downtime-deployment"
---

## The Challenge

A backend team operating a customer-facing API, background job workers, and PostgreSQL on **GitLab** needed strict network isolation before enterprise onboarding:
- Separate compute and database workloads (**split placement**)
- Eliminate public SSH exposure completely
- Ensure Cloudflare could not be bypassed via direct origin IP scanning
- Maintain auditable security reports and recoverable encrypted secrets

## The OpsCrew AI DevOps Solution

1. **Deterministic security baseline:** `npx opscrew scan` checked the repository for leaked keys and risky defaults before provisioning.
2. **Split placement OpenTofu modules:** OpsCrew designed a two-node topology placing PostgreSQL on its own dedicated server and the API/workers behind Caddy + `kamal-proxy`.
3. **WireGuard private mesh:** OpsCrew provisioned a private WireGuard network linking the app server, database server, and authorized engineer workstations—then closed public SSH entirely.
4. **Origin protection & GitLab CI:** OpsCrew generated `.gitlab-ci.yml` targeting the GitLab Container Registry, wired Cloudflare origin protection with TLS/CAA records, and encrypted recovery credentials in `opscrew/secrets.sops.json`.
5. **Continuous verification:** `npx opscrew secure` verified every port and firewall rule, committing `opscrew/SECURITY_REPORT.md` for audit review, while `npx opscrew drift` ensures live files always match `opscrew/plan.yaml`.

## Outcome

The team passed enterprise security review with a documented, Git-auditable hardening posture and zero manual SSH maintenance.
