# syntax=docker/dockerfile:1

# ---- Build stage: compile the static Astro site ----
FROM node:20-alpine AS build
WORKDIR /app

# Install dependencies against the lockfile for reproducible builds.
COPY package.json package-lock.json ./
RUN npm ci

# Build the static output into /app/dist.
COPY . .
RUN npm run build

# ---- Runtime stage: serve the static files with nginx ----
FROM nginx:1.27-alpine AS runtime

# Custom config: clean URLs, gzip, long-lived immutable caching, security headers.
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Static site only — no Node runtime in the final image.
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

# Lightweight health probe hitting the served homepage.
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://localhost/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
