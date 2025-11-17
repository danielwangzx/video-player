FROM node:20-bullseye-slim AS base

ENV PNPM_HOME="/root/.local/share/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable pnpm

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml nx.json tsconfig.base.json .npmrc ./
COPY apps ./apps
COPY packages ./packages
COPY supabase ./supabase
COPY infra ./infra

RUN pnpm install --frozen-lockfile

COPY . .

CMD ["pnpm", "nx", "run", "web:dev", "--hostname=0.0.0.0", "--port=3000"]
