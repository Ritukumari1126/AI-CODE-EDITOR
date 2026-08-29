FROM node:20-alpine

WORKDIR /app

COPY services/payment/package*.json ./

RUN npm install --omit=dev

COPY services/payment .

EXPOSE 8006

CMD ["node", "index.js"]