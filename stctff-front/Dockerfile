FROM node:23.4-slim

COPY . ./

RUN rm -rf ./node_modules

RUN npm install && \
    npm install -g serve && \
    chmod +x ./entrypoint.sh

RUN npm run build

EXPOSE 3000

ENTRYPOINT [ "sh", "./entrypoint.sh" ]