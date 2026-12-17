# Stage 1 (The building stage typescript => javascript)
FROM node:22-alpine AS builder

WORKDIR /builder-app

COPY package*.json ./

RUN npm install

COPY . . 

RUN npm run build

# docker build -t docker-com-img -f ./server/Dockerfile .

# stage 2 (The running stage) Production
FROM node:22-alpine AS runner

WORKDIR /app

# Copy package files from builder
COPY --from=builder /builder-app/package*.json ./

# ignore dev-dependecis
RUN npm ci --omit=dev

# Copy compiled JavaScript
COPY --from=builder /builder-app/dist ./dist

CMD [ "node", "dist/server.js" ]
