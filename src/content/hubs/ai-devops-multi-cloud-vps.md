---
title: "Multi-Cloud & VPS AI DevOps: Hetzner, AWS, GCP, Azure & Own Server"
seoTitle: "Multi-Cloud & VPS AI DevOps: Hetzner, AWS, GCP, Azure & Own Server — OpsCrew"
description: "Deploy with one consistent AI DevOps workflow across 13 cloud server providers, AWS, Google Cloud, Azure, Portainer, or your own VPS—and migrate providers live with opscrew retarget."
primaryKeyword: "multi-cloud AI DevOps"
secondaryKeywords:
  - "AI DevOps Hetzner"
  - "AI DevOps AWS GCP Azure"
  - "VPS deployment automation"
  - "cloud provider migration zero downtime"
  - "own server deployment"
badge: "Multi-Cloud & VPS"
order: 5
readingTime: "6 min read"
updatedDate: "2026-12-29"
heroStat:
  value: "16+"
  label: "Built-in VPS providers + AWS, GCP & Azure plugins + own VPS & Portainer"
cliCommand: "npx opscrew providers --json"
keyTakeaways:
  - "13 built-in cloud server providers including Hetzner Cloud, DigitalOcean, Contabo, OVHcloud, Linode, Vultr, Scaleway, UpCloud, IONOS, Kamatera, netcup, and Proxmox VE."
  - "Official provider plugins for AWS, Google Cloud, and Microsoft Azure using native managed services (ECS/Fargate, RDS, Lambda, CloudFront, etc.)."
  - "Deploy to infrastructure you already own: an existing Linux VPS, Portainer, home server, Cloudflare, GitHub Pages, or cPanel/Plesk/SFTP."
  - "Move live apps between cloud providers with zero lock-in using npx opscrew retarget --to <provider>."
faqs:
  - question: "Can OpsCrew deploy to AWS, Google Cloud, and Azure managed services?"
    answer: "Yes. Install the official provider plugins with npx opscrew plugin add aws, gcp, or azure. On AWS, for example, OpsCrew designs with Lambda web functions, Lightsail containers, ECS on Fargate or EC2, RDS, ElastiCache Valkey, S3, CloudFront, and CloudWatch."
  - question: "What if I already rent a VPS or run Portainer?"
    answer: "OpsCrew supports targeting an existing SSH server, an existing Portainer instance, a home server, or shared hosting accounts (cPanel, Plesk, DirectAdmin, SFTP)—using the same hash-approved plan workflow."
  - question: "How does moving from one cloud provider to another work?"
    answer: "Run npx opscrew retarget --to <provider>. OpsCrew provisions the new server beside the old one, copies your database, and switches DNS. Your old server is only removed when you confirm with opscrew retarget --finish."
relatedHubs:
  - "ai-devops-vs-paas"
  - "zero-downtime-deployment"
relatedCaseStudies:
  - "nextjs-saas-paas-to-hetzner"
  - "zero-downtime-cloud-retarget"
---

## One AI DevOps Workflow Across Every Cloud

Most teams start on an affordable VPS, later need managed cloud services for compliance or enterprise customers, or want to move regions for latency and data residency. Without a unified infrastructure workflow, every cloud switch becomes a multi-week rewrite.

OpsCrew standardizes how your application is analyzed, containerized, secured, and deployed across **every major hosting tier**:

### 1. 13 Built-In Cloud Server Providers
Provision cost-effective, high-performance virtual servers with built-in pricing catalogs:
- **Hetzner Cloud**, **DigitalOcean**, **Contabo**, **OVHcloud** & **OVHcloud VPS**
- **Akamai Cloud (Linode)**, **Vultr**, **Scaleway**, **UpCloud**
- **IONOS Cloud**, **Kamatera**, **netcup**, and **Proxmox VE**

Inspect every supported region, server size, and built-in price locally:

```bash
npx opscrew providers --json
```

### 2. AWS, Google Cloud & Microsoft Azure Plugins
Need native hyperscaler managed services? Add official plugins in one command:

```bash
npx opscrew plugin add aws   # or gcp / azure
```

On AWS, OpsCrew designs and provisions across **ECS on Fargate/EC2**, **Lambda web functions**, **Lightsail containers**, **RDS**, **ElastiCache Valkey**, **S3 + CloudFront**, and **CloudWatch**.

### 3. Existing Servers, Portainer, Home Hosting & Shared Hosts
Already own hardware or a hosting plan? OpsCrew connects through hash-approved host and stack plans to your own SSH server, Portainer, home computer, Cloudflare, GitHub Pages, or cPanel/Plesk/DirectAdmin/SFTP account.

## Live Cloud Migration With `opscrew retarget`

Because OpsCrew never locks your architecture into a single provider, switching clouds is a first-class command:

```bash
npx opscrew retarget --to hetzner
# Verify live traffic on the new server, then clean up:
npx opscrew retarget --finish
```

OpsCrew builds the replacement infrastructure alongside your live deployment, migrates the database, flips DNS, and keeps the previous server intact until you explicitly finish.

## Monitor Multi-Cloud Fleets in One Place

Running staging on Hetzner, production on AWS, and a worker node on DigitalOcean? Connect them to the **[OpsCrew Hosted Dashboard](https://app.opscrew.dev/start?plan=free)** for unified uptime checks, live logs, drift detection, and monthly spend forecasting across every provider.
