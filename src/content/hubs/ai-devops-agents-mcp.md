---
title: "AI DevOps Agents, Claude Code, Codex & MCP"
seoTitle: "AI DevOps Agents with Claude Code, OpenAI Codex, Antigravity & MCP — OpsCrew"
description: "Run production DevOps safely inside Claude Code, OpenAI Codex, Google Antigravity, Grok Build, and VS Code using OpsCrew's native plugins and deterministic MCP server."
primaryKeyword: "AI DevOps agents"
secondaryKeywords:
  - "MCP DevOps server"
  - "Claude Code DevOps plugin"
  - "OpenAI Codex DevOps"
  - "Google Antigravity DevOps"
  - "agentic infrastructure"
badge: "Agents & MCP"
order: 2
readingTime: "6 min read"
updatedDate: "2026-12-29"
heroStat:
  value: "1 cmd"
  label: "npx opscrew mcp install wires Claude, Codex, Antigravity, Grok Build & VS Code"
cliCommand: "npx opscrew mcp install"
keyTakeaways:
  - "OpsCrew exposes its deterministic DevOps engine over the Model Context Protocol (MCP) and native IDE/CLI plugins."
  - "Coding agents can scan repos, propose costed architectures, and open infrastructure PRs without ever holding raw root credentials."
  - "Every destructive or provisioning action enforces the same SHA-256 plan-hash approval gate as the CLI."
  - "Works with Claude Code, OpenAI Codex, Google Antigravity, Grok Build, VS Code, and Claude Desktop."
faqs:
  - question: "Can Claude Code or OpenAI Codex deploy my app without breaking production?"
    answer: "Yes. Through the OpsCrew plugin or MCP server, your coding agent can inspect the repo, generate Dockerfiles, propose OpenTofu plans, and open PRs—but OpsCrew blocks any infrastructure apply until a human approves the exact SHA-256 plan hash."
  - question: "How do I install the OpsCrew MCP server?"
    answer: "Run npx opscrew mcp install in your terminal. It configures the deterministic OpsCrew MCP server across Claude Code, Claude Desktop, OpenAI Codex, Google Antigravity, Grok Build, and VS Code."
  - question: "Does the MCP server send my secrets to the LLM?"
    answer: "No. OpsCrew routes all tool output through its redactor so API keys, database passwords, and private SSH keys never enter the model context."
relatedHubs:
  - "ai-devops"
  - "ai-devops-security-hardening"
relatedCaseStudies:
  - "ai-coding-team-mcp-workflow"
  - "nextjs-saas-paas-to-hetzner"
---

## Bringing AI DevOps Inside Your Coding Assistant

Engineering teams already write features, refactors, and tests inside **Claude Code**, **OpenAI Codex**, **Google Antigravity**, **Grok Build**, and **VS Code**. Yet the moment an app is ready to deploy, teams still bounce out to cloud consoles, click through firewall forms, and debug brittle YAML by hand.

**OpsCrew** bridges that gap by shipping native plugins and a **deterministic MCP (Model Context Protocol) server** so your AI coding assistant can drive the entire infrastructure lifecycle with strict production guardrails.

## One-Step Setup Across Every Major AI Environment

Install the OpsCrew MCP server across supported clients in a single command:

```bash
npx opscrew mcp install
```

Or install the native plugin directly in your preferred assistant:

- **Claude Code:** `/plugin marketplace add opscrew-hub/opscrew` then `/plugin install opscrew@opscrew`
- **OpenAI Codex:** `codex plugin marketplace add opscrew-hub/opscrew` then `codex plugin add opscrew@opscrew`
- **Google Antigravity:** `agy plugin install ./opscrew/plugin`

## How Agentic Safety Guardrails Prevent "Runaway AI Infra"

Giving an LLM direct bash access to cloud CLIs is an operational hazard. OpsCrew's MCP server enforces four non-negotiable boundaries:

1. **Typed tool contracts:** Every input and output is schema-validated; agents call structured OpsCrew phases (`scan`, `analyze`, `design`, `plan`, `verify`, `drift`) rather than arbitrary shell scripts.
2. **Plan-hash bound approvals:** `provision` and `destroy` cannot execute without a freshly generated plan and explicit approval matching that plan's SHA-256 digest.
3. **Secret redaction by default:** Tokens, passwords, and private keys are stripped before any tool response returns to the model context.
4. **Pull-request native changes:** Dockerfiles, OpenTofu modules, and CI workflows are proposed via Git PRs/MRs so your team reviews infrastructure exactly like application code.

## Scaling Agentic DevOps Across a Team

When multiple engineers and AI coding agents work on the same production services, pair the MCP server with the **[OpsCrew Hosted Dashboard](https://app.opscrew.dev/start?plan=free)**. Your team gets centralized plan approvals, live server logs, and cross-project drift visibility without giving every developer shared root keys.
