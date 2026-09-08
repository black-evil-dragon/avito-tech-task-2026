# * DEVELOPMENT BUILD
FROM node:22-alpine AS development


WORKDIR /app


COPY package*.json ./
RUN npm install


COPY . .


EXPOSE 5173


CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]


# * PRODUCTION BUILD
FROM node:22-alpine AS build

WORKDIR /app
COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build


# * SERVE PRODUCTION
FROM nginx:stable-alpine AS production

COPY --from=build /app/dist /usr/share/nginx/html
COPY --from=build /app/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 5173
