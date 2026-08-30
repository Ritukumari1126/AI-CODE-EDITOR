FROM node:22-alpine

WORKDIR /app

COPY services/project/package*.json ./

RUN npm install --omit=dev

COPY services/project .

EXPOSE 8002

CMD ["node", "index.js"]