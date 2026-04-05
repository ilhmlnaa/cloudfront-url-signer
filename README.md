<div align="center">

<img src="https://media.giphy.com/media/odESuUZHD1NsI/giphy.gif" alt="CloudFront Signer" width="480" height="270" style="border-radius: 10px;" />

<p>
  <img src="https://img.shields.io/badge/Next.js-15+-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="nextjs">
  <img src="https://img.shields.io/badge/NestJS-11+-E0234E?style=flat-square&logo=nestjs&logoColor=white" alt="nestjs">
  <img src="https://img.shields.io/badge/TypeScript-5.7+-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="typescript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="tailwind">
  <img src="https://img.shields.io/badge/Docker-Supported-2496ED?style=flat-square&logo=docker&logoColor=white" alt="docker">
  <img src="https://img.shields.io/badge/PM2-Managed-2B037A?style=flat-square&logo=pm2&logoColor=white" alt="pm2">
</p>

<p>
  <a href="../../issues">
    <img src="https://img.shields.io/badge/Report_Bug-DC143C?style=for-the-badge&logo=github&logoColor=white" alt="bug">
  </a>
  <a href="../../issues">
    <img src="https://img.shields.io/badge/Request_Feature-4285F4?style=for-the-badge&logo=github&logoColor=white" alt="feature">
  </a>
</p>

</div>

<hr />

# 🔐 CloudFront Signed URL Generator

> **A full-stack monorepo for generating secure, time-limited AWS CloudFront Signed URLs with a modern UI and robust NestJS backend.**

CloudFront Signer simplifies the process of sharing private content securely. Built using a monorepo architecture, it provides a seamless interface to generate signed links with custom expiration times, perfectly integrated with AWS CloudFront the right way.

---

## 📑 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Running the Application](#-running-the-application)
- [Docker & PM2 Deployment](#-docker--pm2-deployment)
- [Troubleshooting](#-troubleshooting)

---

## ✨ Features

- **🛡️ Secure URL Signing**
  - Generates CloudFront Signed URLs using AWS SDK.
  - Supports private key (`.pem`) authentication.
- **⏱️ Custom Expiration**
  - Choose from presets (1m, 1h, 1d) or set custom duration in seconds.
- **🎨 Modern TUI-Inspired Web UI**
  - Sleek dark-mode interface built with Tailwind CSS v4.
  - Real-time resolution of resource paths.
- **🚀 Monorepo Architecture**
  - Managed by **Turborepo** for ultra-fast builds and task execution.
  - Shared ESLint and TypeScript configurations.
- **📦 Production Ready**
  - Pre-configured `ecosystem.config.js` for PM2.
  - Optimized multi-stage Docker builds.

---

## 🛠 Tech Stack

- **Frontend**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Backend**: [NestJS 11](https://nestjs.com/)
- **Monorepo Tooling**: [Turborepo](https://turbo.build/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **SDK**: [AWS SDK for JavaScript (@aws-sdk/cloudfront-signer)](https://aws.amazon.com/sdk-for-javascript/)
- **Process Manager**: [PM2](https://pm2.keymetrics.io/)

---

## 📁 Project Structure

```text
cloudfront-signed/
├── apps/
│   ├── web/                # Next.js Frontend
│   └── backend/            # NestJS API
├── packages/
│   ├── ui/                 # Shared UI Components
│   ├── typescript-config/  # Shared TS Configs
│   └── eslint-config/      # Shared ESLint Configs
├── ecosystem.config.js     # PM2 Configuration
├── Dockerfile.main         # Production Dockerfile
├── turbo.json              # Turborepo Pipeline
└── package.json            # Root Workspace
```
