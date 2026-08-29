FROM node:20-alpine

WORKDIR /app

COPY services/ai/package*.json ./

RUN npm install --omit=dev

COPY services/ai .

EXPOSE 8005

CMD ["node", "index.js"]