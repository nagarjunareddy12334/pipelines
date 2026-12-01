FROM node:20-alpine

WORKDIR /app

COPY ./Day-3/package*.json ./

RUN npm install

COPY ./Day-3/ ./

EXPOSE 3000

CMD ["npm", "start"]
