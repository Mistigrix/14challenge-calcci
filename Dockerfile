# Étape 1 : Build de l'application
FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN NODE_ENV=production npm run build

# Étape 2 : Image de production légère
FROM node:22-alpine AS production

WORKDIR /app

COPY --from=build /app/.output .output

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]
