---
title: "Shipping Production Infrastructure from Claude Code & OpenAI Codex via MCP"
seoTitle: "Case Study: AI Coding Team Using Claude Code, Codex & MCP for Production DevOps — OpsCrew"
description: "How an AI-native engineering team wired OpsCrew's MCP server into Claude Code, OpenAI Codex, and VS Code so agents propose costed OpenTofu PRs while humans gate every apply by SHA-256 hash."
primaryKeyword: "MCP DevOps case study"
category: "Agentic AI DevOps & MCP"
scenarioLabel: "Reference Agentic Workflow"
order: 3
updatedDate: "2026-12-29"
stack:
  - "Claude Code"
  - "OpenAI Codex"
  - "Google Antigravity"
  - "VS Code"
  - "OpsCrew MCP Server"
  - "OpenTofu"
cloudTarget: "Multi-Repo (Hetzner + AWS Plugin)"
metrics:
  - value: "1 cmd"
    label: "IDE & Agent Setup"
    detail: "npx opscrew mcp install across Claude Code, Codex, Antigravity & VS Code"
  - value: "100%"
    label: "SHA-256 Plan-Hash Gated"
    detail: "Zero unapproved infrastructure applies or raw shell mutations"
  - value: "0"
    label: "Secrets in LLM Context"
    detail: "All tool output routed through OpsCrew's built-in secret redactor"
beforeAfter:
  beforeLabel: "Ad-Hoc AI + Console ClickOps (Before)"
  afterLabel: "OpsCrew MCP + Plan-Hash Governance (After)"
  rows:
    - dimension: "How AI Interacts with Infra"
      before: "Copy-pasting LLM-generated bash commands into terminals"
      after: "Typed OpsCrew MCP tools with zod-validated inputs & outputs"
    - dimension: "Approval & Blast Radius"
      before: "Unchecked scripts or manual cloud console clicks"
      after: "Mandatory OpenTofu plan + policy checks + SHA-256 human approval"
    - dimension: "Secret Hygiene"
      before: "Risk of pasting .env tokens into chat prompts"
      after: "Strict redaction—secrets never enter prompts, logs, or audit trails"
    - dimension: "Cross-Team Visibility"
      before: "Local terminal history on individual laptops"
      after: "Shared approvals, logs & spend forecasts in OpsCrew Hosted Dashboard"
cliSnippet: "npx opscrew mcp install"
relatedHubs:
  - "ai-devops-agents-mcp"
  - "ai-devops"
  - "ai-devops-security-hardening"
---

## The Challenge

An engineering team building multiple microservices with **Claude Code**, **OpenAI Codex**, and **VS Code** wanted their coding assistants to handle Dockerfiles, staging previews, and production provisioning too—without ever giving an AI agent unchecked cloud credentials or raw SSH access.

## The OpsCrew AI DevOps Solution

1. **One-command MCP wiring:** Every engineer ran `npx opscrew mcp install` (and installed the native Claude Code / Codex / Antigravity plugins).
2. **Structured agentic planning:** When a new service was ready, the coding agent called OpsCrew's typed MCP tools to scan the repo, infer required services and env vars, and propose costed architectures across Hetzner and AWS (`npx opscrew plugin add aws`).
3. **Pull-request delivery:** The agent opened a standard Git pull request containing the Dockerfile, OpenTofu modules, and CI/CD workflows—zero direct mutations to live servers.
4. **Cryptographic human approval:** Provisioning and destroys remained strictly gated by OpsCrew's SHA-256 plan-hash approval check, with team-wide visibility and audit history tracked in the **OpsCrew Hosted Dashboard**.

## Outcome

Developers stayed inside their AI coding assistants from first commit to verified production TLS, while platform leads retained deterministic, auditable governance over every cloud change.
