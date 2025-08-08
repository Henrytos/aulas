FROM node:18-alpine

WORKDIR /home/app

COPY . .

COPY ./.env  ./.env

RUN npm install

EXPOSE 8080

CMD ["npm", "start"]