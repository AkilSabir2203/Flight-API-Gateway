FROM node

WORKDIR /developer/nodejs/Flight-API-Gateway

COPY . .

RUN npm ci

CMD ["npm","run","dev"]