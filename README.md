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

---

## ✅ Prerequisites

Ensure the following tools are installed on your system before starting:

| Tool                    | Minimum Version | Link                                  |
| ----------------------- | --------------- | ------------------------------------- |
| **Node.js**             | `>= 18`         | [nodejs.org](https://nodejs.org/)     |
| **npm**                 | `>= 10`         | Already included with Node.js         |
| **Git**                 | Latest          | [git-scm.com](https://git-scm.com/)   |
| **Docker** _(optional)_ | Latest          | [docker.com](https://www.docker.com/) |

---

## 📦 Installation

### 1. Clone Repository

```bash
git clone https://github.com/ilhmlnaa/cloudfront-url-signer.git
cd cloudfront-url-signer
```

### 2. Install Dependencies

Install all monorepo dependencies from the root folder:

```bash
npm install
```

This command will install all dependencies for the entire workspace (`apps/web`, `apps/backend`, and `packages/*`) at once.

---

## ⚙️ Configuration

Create a `.env` file in the **root folder** of the project (not inside `apps/`):

```bash
cp .env.example .env   # if available, or create manually
```

Fill the `.env` file with the following configuration:

```env
# Required
CLOUDFRONT_BASE_URL=https://xxxxxxxxxxxxxx.cloudfront.net
CLOUDFRONT_KEY_PAIR_ID=XXXXXXXXXXXXXXXXX
CLOUDFRONT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----"

# Optional (default values already exist)
PORT=4000
CLIENT_ORIGIN=http://localhost:3000
SIGNED_URL_EXPIRES_IN_SECONDS=60
NODE_ENV=development
```

> **Note:**
>
> - `CLOUDFRONT_BASE_URL` — Base URL of your CloudFront distribution (example: `https://d1234abcd.cloudfront.net`)
> - `CLOUDFRONT_KEY_PAIR_ID` — ID of your CloudFront key pair (can be found in AWS Console → CloudFront → Key Management)
> - `CLOUDFRONT_PRIVATE_KEY` — Contents of the `.pem` private key file. Replace newlines with `\n` if written on one line.

### Frontend Configuration

If the backend is running at a different URL (for example on a server), create a `.env.local` file inside `apps/web/`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

---

## 🚀 Running the Application

### Development Mode

Run the frontend (Next.js) and backend (NestJS) simultaneously from the root folder:

```bash
npm run dev
```

Or run them separately:

```bash
# Frontend only
npm run dev:web

# Backend only
npm run dev:backend
```

Once running successfully, open your browser and access:

| Service              | URL                                            |
| -------------------- | ---------------------------------------------- |
| Frontend (Next.js)   | [http://localhost:3000](http://localhost:3000) |
| Backend API (NestJS) | [http://localhost:4000](http://localhost:4000) |

### Production Mode

**1. Build first:**

```bash
npm run build
```

**2. Run the built application:**

```bash
npm run start
```

---

## 🐳 Docker & PM2 Deployment

### Using Docker

**1. Build Docker image:**

```bash
docker build \
  --build-arg NEXT_PUBLIC_API_BASE_URL=http://localhost:4000 \
  -t cloudfront-signer .
```

**2. Run the container:**

```bash
docker run -d \
  --name cloudfront-signer \
  -p 3000:3000 \
  -p 4000:4000 \
  --env-file .env \
  cloudfront-signer
```

The application will run at `http://localhost:3000` and the API at `http://localhost:4000`.

### Using PM2 (without Docker)

**1. Install PM2 globally:**

```bash
npm install -g pm2
```

**2. Build the application:**

```bash
npm run build
```

**3. Run with PM2:**

```bash
pm2 start ecosystem.config.js
```

**Useful PM2 commands:**

```bash
pm2 list              # View list of running processes
pm2 logs              # View logs of all processes
pm2 logs backend      # View backend logs only
pm2 logs web          # View frontend logs only
pm2 restart all       # Restart all processes
pm2 stop all          # Stop all processes
pm2 delete all        # Delete all processes from PM2 list
```

---

## 🔧 Troubleshooting

### ❌ Error: `Invalid environment configuration`

Ensure all required variables are filled in the `.env` file:

- `CLOUDFRONT_BASE_URL`
- `CLOUDFRONT_KEY_PAIR_ID`
- `CLOUDFRONT_PRIVATE_KEY`

### ❌ `CLOUDFRONT_PRIVATE_KEY` is not read correctly

If the private key is stored on one line, make sure each line is separated with `\n`:

```env
CLOUDFRONT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANB...\n-----END PRIVATE KEY-----"
```

Alternatively, save the key contents as-is (multi-line) by wrapping them in quotes in the `.env` file.

### ❌ Port is already in use

If port 3000 or 4000 is already in use, change the `PORT` value in `.env` and adjust `CLIENT_ORIGIN`:

```env
PORT=4001
CLIENT_ORIGIN=http://localhost:3001
```

### ❌ `npm install` failed

Ensure your Node.js version is `>= 18`:

```bash
node -v
```

If you need to change your Node.js version, use [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install 18
nvm use 18
```
