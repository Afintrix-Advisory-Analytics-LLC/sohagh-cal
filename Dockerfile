# Afintrix Appointment Scheduling and Booking Management.
# The build needs about 8 GB of memory and 15 GB of disk.
FROM node:22-bookworm AS builder

WORKDIR /calcom

# Values needed only while building. The real ones come from the env file at run time.
ENV DATABASE_URL=postgresql://build:build@localhost:5432/build \
  DATABASE_DIRECT_URL=postgresql://build:build@localhost:5432/build \
  NEXTAUTH_SECRET=build-only CALENDSO_ENCRYPTION_KEY=build-only \
  NEXT_PUBLIC_WEBAPP_URL=http://NEXT_PUBLIC_WEBAPP_URL_PLACEHOLDER \
  NEXT_PUBLIC_WEBSITE_TERMS_URL=https://afintrix.com/terms-of-service-policy/ \
  NEXT_PUBLIC_WEBSITE_PRIVACY_POLICY_URL=https://afintrix.com/privacy-policy-and-data-use-disclaimer/ \
  CALCOM_TELEMETRY_DISABLED=1 NEXT_TELEMETRY_DISABLED=1 TURBO_TELEMETRY_DISABLED=1 \
  BUILD_STANDALONE=true HUSKY=0

COPY . .
RUN yarn config set httpTimeout 1200000 && yarn install && rm -rf .yarn/cache /root/.yarn

ARG MAX_OLD_SPACE_SIZE=6144
ENV NODE_OPTIONS=--max-old-space-size=${MAX_OLD_SPACE_SIZE}
RUN yarn workspace @calcom/trpc run build
RUN yarn workspace @calcom/embed-core run build
RUN yarn workspace @calcom/web run copy-app-store-static
RUN yarn workspace @calcom/web run build && rm -rf apps/web/.next/cache node_modules/.cache .turbo && find apps/web/.next -name '*.map' -delete

FROM node:22-bookworm AS runner

WORKDIR /calcom
RUN apt-get update && apt-get install -y --no-install-recommends netcat-openbsd wget && rm -rf /var/lib/apt/lists/*
COPY --from=builder /calcom ./
RUN chmod +x scripts/*

# start.sh puts the address of the server in place of the placeholder.
ENV BUILT_NEXT_PUBLIC_WEBAPP_URL=http://NEXT_PUBLIC_WEBAPP_URL_PLACEHOLDER \
  NODE_ENV=production CALCOM_TELEMETRY_DISABLED=1 NEXT_TELEMETRY_DISABLED=1 TURBO_TELEMETRY_DISABLED=1
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=30s --retries=5 --start-period=180s \
  CMD wget -q --spider http://localhost:3000/auth/login || exit 1

CMD ["/calcom/scripts/start.sh"]
