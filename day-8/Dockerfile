FROM node:20-alpine

WORKDIR /app

COPY /pipeline/Day-3/package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
