# statge 1
FROM node:22-alpine AS initial-img

WORKDIR /app 

COPY ./package-lock.json .
COPY ./package.json .

RUN npm install
# RUN npm run build
# build convert ts into js
RUN npm run build

COPY . .


# stage 2
FROM gcr.io/distroless/nodejs22-debian13:nonroot

WORKDIR /distro

COPY --from=initial-img /app .

CMD [ "/distro/dist/server.js" ]



# state 1 cache rehti ye system me delete nhi hoti
# task:- learn layring in images
# types of images
# mukri stage
# learn this
