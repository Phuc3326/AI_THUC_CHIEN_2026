FROM node:24-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json tsconfig.base.json ./
COPY packages/contracts/package.json packages/contracts/tsconfig.json ./packages/contracts/
COPY apps/api/package.json apps/api/tsconfig.json ./apps/api/

RUN npm ci --workspace=@team-showcase/contracts --workspace=@team-showcase/api --include-workspace-root=false

COPY packages/contracts/src ./packages/contracts/src
COPY apps/api/src ./apps/api/src

RUN npm run build -w @team-showcase/contracts && npm run build -w @team-showcase/api

FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=4000

COPY --from=builder /app/package.json /app/package-lock.json ./
COPY --from=builder /app/packages/contracts/package.json ./packages/contracts/
COPY --from=builder /app/packages/contracts/dist ./packages/contracts/dist
COPY --from=builder /app/apps/api/package.json ./apps/api/
COPY --from=builder /app/apps/api/dist ./apps/api/dist

RUN npm ci --omit=dev --workspace=@team-showcase/contracts --workspace=@team-showcase/api --include-workspace-root=false

EXPOSE 4000
CMD ["node", "apps/api/dist/index.js"]
