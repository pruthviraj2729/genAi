FROM node:22-alpine

WORKDIR /app 

COPY ./package-lock.json .
COPY ./package.json .

RUN npm install
# RUN npm run build

COPY . .

RUN npm run build

CMD ["npm", "run", "dev"]


# state 1 cache rehti ye system me delete nhi hoti
# task:- learn layring in images
# types of images
# mukri stage

