# Etapa 1: Build de la app
FROM node:18 AS build
# Directorio de trabajo
WORKDIR /app
# Copiar el archivo package.json y package-lock.json al directorio de trabajo.
COPY package*.json ./
# Instalar dependencias
RUN npm install
# Copiar el resto del código
COPY . .
# Construir la aplicación
RUN npm run build
# Etapa 2: Servir con Nginx
FROM nginx:alpine
# Copiar el build al directorio de Nginx
COPY --from=build /app/build /usr/share/nginx/html
# Copiar configuración personalizada de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Exponer el puerto
EXPOSE 3000
CMD ["nginx", "-g", "daemon off;"]
