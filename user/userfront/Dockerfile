# ─── Stage 1: Build your React app ───────────────────────────────────────────
FROM node:20-alpine AS builder
WORKDIR /app

# prevent copying your host node_modules
COPY package*.json ./
RUN npm ci --omit=optional
RUN npm install --no-save @rollup/rollup-linux-x64-musl

COPY . ./
RUN npm run build   # produces /app/build

# ─── Stage 2: Serve with nginx ───────────────────────────────────────────────
FROM nginx:stable-alpine
# Remove default welcome page
RUN rm -rf /usr/share/nginx/html/*

# Copy built static files from builder
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
