# FROM node:20-alpine

# WORKDIR /app

# COPY gateway/package*.json ./gateway/

# RUN cd gateway && npm install --omit=dev

# COPY gateway ./gateway
# COPY shared ./shared

# WORKDIR /app/gateway

# EXPOSE 8000

# CMD ["node", "index.js"]

FROM node:22-alpine

WORKDIR /app

COPY gateway/package*.json ./gateway/

RUN cd gateway && npm install --omit=dev

COPY shared/redis/package*.json ./shared/redis/

RUN cd shared/redis && npm install --omit=dev

COPY gateway ./gateway
COPY shared ./shared

WORKDIR /app/gateway

EXPOSE 8000

CMD ["node", "index.js"]