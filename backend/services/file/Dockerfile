FROM node:20-alpine

WORKDIR /app

COPY services/file/package*.json ./

RUN npm install --omit=dev

COPY services/file .

EXPOSE 8003

CMD ["node", "index.js"]