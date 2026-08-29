FROM node:20-bookworm-slim

RUN apt-get update && \
    apt-get install -y \
    python3 \
    make \
    g++ \
    bash && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY services/terminal/package*.json ./

RUN npm install --omit=dev

COPY services/terminal .

EXPOSE 8004

CMD ["node", "index.js"]