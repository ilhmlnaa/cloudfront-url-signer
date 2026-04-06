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

Pastikan tools berikut sudah terinstall di sistem kamu sebelum memulai:

| Tool | Versi Minimum | Link |
|------|--------------|------|
| **Node.js** | `>= 18` | [nodejs.org](https://nodejs.org/) |
| **npm** | `>= 10` | Sudah termasuk bersama Node.js |
| **Git** | Latest | [git-scm.com](https://git-scm.com/) |
| **Docker** *(opsional)* | Latest | [docker.com](https://www.docker.com/) |

---

## 📦 Installation

### 1. Clone Repository

```bash
git clone https://github.com/ilhmlnaa/cloudfront-url-signer.git
cd cloudfront-url-signer
```

### 2. Install Dependencies

Install semua dependencies monorepo dari root folder:

```bash
npm install
```

Perintah ini akan menginstall semua dependencies untuk seluruh workspace (`apps/web`, `apps/backend`, dan `packages/*`) sekaligus.

---

## ⚙️ Configuration

Buat file `.env` di **root folder** proyek (bukan di dalam `apps/`):

```bash
cp .env.example .env   # jika tersedia, atau buat manual
```

Isi file `.env` dengan konfigurasi berikut:

```env
# Wajib diisi
CLOUDFRONT_BASE_URL=https://xxxxxxxxxxxxxx.cloudfront.net
CLOUDFRONT_KEY_PAIR_ID=XXXXXXXXXXXXXXXXX
CLOUDFRONT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIE...\n-----END PRIVATE KEY-----"

# Opsional (sudah ada nilai default)
PORT=4000
CLIENT_ORIGIN=http://localhost:3000
SIGNED_URL_EXPIRES_IN_SECONDS=60
NODE_ENV=development
```

> **Catatan:**
> - `CLOUDFRONT_BASE_URL` — Base URL dari CloudFront distribution kamu (contoh: `https://d1234abcd.cloudfront.net`)
> - `CLOUDFRONT_KEY_PAIR_ID` — ID dari CloudFront key pair (bisa ditemukan di AWS Console → CloudFront → Key Management)
> - `CLOUDFRONT_PRIVATE_KEY` — Isi dari file `.pem` private key. Ganti baris baru dengan `\n` jika ditulis satu baris.

### Konfigurasi Frontend

Jika backend berjalan di URL yang berbeda (misalnya di server), buat file `.env.local` di dalam `apps/web/`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000
```

---

## 🚀 Running the Application

### Mode Development

Jalankan frontend (Next.js) dan backend (NestJS) secara bersamaan dari root folder:

```bash
npm run dev
```

Atau jalankan secara terpisah:

```bash
# Hanya frontend
npm run dev:web

# Hanya backend
npm run dev:backend
```

Setelah berhasil dijalankan, buka browser dan akses:

| Service | URL |
|---------|-----|
| Frontend (Next.js) | [http://localhost:3000](http://localhost:3000) |
| Backend API (NestJS) | [http://localhost:4000](http://localhost:4000) |

### Mode Production

**1. Build terlebih dahulu:**

```bash
npm run build
```

**2. Jalankan aplikasi yang sudah di-build:**

```bash
npm run start
```

---

## 🐳 Docker & PM2 Deployment

### Menggunakan Docker

**1. Build Docker image:**

```bash
docker build \
  --build-arg NEXT_PUBLIC_API_BASE_URL=http://localhost:4000 \
  -t cloudfront-signer .
```

**2. Jalankan container:**

```bash
docker run -d \
  --name cloudfront-signer \
  -p 3000:3000 \
  -p 4000:4000 \
  --env-file .env \
  cloudfront-signer
```

Aplikasi akan berjalan di `http://localhost:3000` dan API di `http://localhost:4000`.

### Menggunakan PM2 (tanpa Docker)

**1. Install PM2 secara global:**

```bash
npm install -g pm2
```

**2. Build aplikasi:**

```bash
npm run build
```

**3. Jalankan dengan PM2:**

```bash
pm2 start ecosystem.config.js
```

**Perintah PM2 yang berguna:**

```bash
pm2 list              # Melihat daftar proses yang berjalan
pm2 logs              # Melihat log semua proses
pm2 logs backend      # Melihat log backend saja
pm2 logs web          # Melihat log frontend saja
pm2 restart all       # Restart semua proses
pm2 stop all          # Hentikan semua proses
pm2 delete all        # Hapus semua proses dari daftar PM2
```

---

## 🔧 Troubleshooting

### ❌ Error: `Invalid environment configuration`

Pastikan semua variabel wajib sudah diisi di file `.env`:
- `CLOUDFRONT_BASE_URL`
- `CLOUDFRONT_KEY_PAIR_ID`
- `CLOUDFRONT_PRIVATE_KEY`

### ❌ `CLOUDFRONT_PRIVATE_KEY` tidak terbaca dengan benar

Jika private key disimpan satu baris, pastikan setiap baris dipisah dengan `\n`:

```env
CLOUDFRONT_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEvgIBADANB...\n-----END PRIVATE KEY-----"
```

Alternatifnya, simpan isi key apa adanya (multi-line) dengan membungkusnya dalam tanda kutip di file `.env`.

### ❌ Port sudah digunakan

Jika port 3000 atau 4000 sudah dipakai, ubah nilai `PORT` di `.env` dan sesuaikan `CLIENT_ORIGIN`:

```env
PORT=4001
CLIENT_ORIGIN=http://localhost:3001
```

### ❌ `npm install` gagal

Pastikan versi Node.js kamu `>= 18`:

```bash
node -v
```

Jika perlu mengganti versi Node.js, gunakan [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install 18
nvm use 18
```
