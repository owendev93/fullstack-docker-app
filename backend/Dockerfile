#Imagen base oficial de Node.js
FROM node:18-alpine
#Crear directorio de trabajo dentro del contenedor.
WORKDIR /app
#Copiar el archivo package.json y package-lock.json al directorio de trabajo.
COPY package*.json ./
#Instalar dependencias
RUN npm install
#Copiar el resto del codigo fuente al directorio de trabajo
COPY . .
#Exponer el puerto en el que se ejecuta la aplicacion
EXPOSE 4000
#Definir el comando para ejecutar la aplicacion
CMD ["npm", "start"]