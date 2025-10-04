# Imagen base de MySQL
FROM mysql:8.0

# Variables de entorno para configuración inicial
ENV MYSQL_ROOT_PASSWORD=root
ENV MYSQL_DATABASE=app
ENV MYSQL_USER=appuser
ENV MYSQL_PASSWORD=apppassword

# Copiar scripts de inicialización
COPY init.sql /docker-entrypoint-initdb.d/

# Exponer el puerto de MySQL
EXPOSE 3306

# El comando por defecto de MySQL ya está definido en la imagen base
