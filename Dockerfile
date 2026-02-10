# syntax=docker/dockerfile:1

FROM node:24-alpine AS builder
WORKDIR /app

# Build-time API base URL (Vite reads VITE_* at build)
ARG VITE_BASE_API_URL
ENV VITE_BASE_API_URL=${VITE_BASE_API_URL}

# Install dependencies
COPY package*.json ./
RUN npm ci --ignore-scripts

# Build the Vite app
COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS runner
WORKDIR /usr/share/nginx/html

# Copy built assets
COPY --from=builder /app/dist ./

# Configure nginx for SPA fallback
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

