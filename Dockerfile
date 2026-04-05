# -----------------------------------------------------------
# STAGE 1: Install Dependencies
# -----------------------------------------------------------
FROM node:22-alpine AS base
WORKDIR /app

RUN npm install -g turbo

COPY package.json package-lock.json ./
COPY apps/web/package.json ./apps/web/
COPY apps/backend/package.json ./apps/backend/
COPY packages/ui/package.json ./packages/ui/
COPY packages/typescript-config/package.json ./packages/typescript-config/
COPY packages/eslint-config/package.json ./packages/eslint-config/

RUN npm install

# -----------------------------------------------------------
# STAGE 2: Build Aplikasi
# -----------------------------------------------------------
FROM base AS builder
WORKDIR /app
COPY . .

ARG NEXT_PUBLIC_API_BASE_URL
ENV NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL

RUN npx turbo build --filter=web --filter=backend

# -----------------------------------------------------------
# STAGE 3: Production Runner
# -----------------------------------------------------------
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV HOSTNAME="0.0.0.0"

RUN npm install -g pm2

# Next.js
COPY --from=builder /app/apps/web/.next/standalone/apps/web ./apps/web
COPY --from=builder /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder /app/apps/web/public ./apps/web/public

# NestJS
COPY --from=builder /app/apps/backend/dist ./apps/backend/dist

# dependencies
COPY --from=builder /app/node_modules ./node_modules
COPY ecosystem.config.js ./

EXPOSE 3000
EXPOSE 4000

CMD ["pm2-runtime", "ecosystem.config.js"]