# Etapa 1: build
FROM node:20 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Etapa 2: runtime
FROM nginx:alpine
COPY --from=build /app/dist/country-app/browser /usr/share/nginx/html
EXPOSE 80