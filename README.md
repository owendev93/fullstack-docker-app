# 🐳 Proyecto Fullstack con Docker

Aplicación fullstack completa con React, Node.js, MySQL y phpMyAdmin, completamente dockerizada y lista para desplegar.

## 📋 Tabla de Contenidos

- [Descripción](#descripción)
- [Arquitectura](#arquitectura)
- [Requisitos Previos](#requisitos-previos)
- [Inicio Rápido](#inicio-rápido)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Comandos Útiles](#comandos-útiles)
- [Acceso a Servicios](#acceso-a-servicios)
- [Práctica y Aprendizaje](#práctica-y-aprendizaje)
- [Troubleshooting](#troubleshooting)

## 🎯 Descripción

Este proyecto es una aplicación fullstack de ejemplo para la **Actividad #1 de Contenedores** del Master en DevOps. Demuestra el uso de Docker y Docker Compose para orquestar múltiples servicios.

**Características:**
- ✅ Frontend React con diseño moderno
- ✅ Backend Node.js/Express con API REST
- ✅ Base de datos MySQL con datos iniciales
- ✅ phpMyAdmin para administración de BD
- ✅ Todas las imágenes en Docker Hub
- ✅ Docker Compose para orquestación

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────────────┐
│                   Docker Network                     │
│                    (app-network)                     │
│                                                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ Frontend │  │ Backend  │  │   MySQL  │          │
│  │  React   │◄─┤  Node.js │◄─┤  8.0     │          │
│  │  :3000   │  │  :4000   │  │  :3306   │          │
│  └──────────┘  └──────────┘  └────┬─────┘          │
│                                    │                 │
│                              ┌─────▼─────┐          │
│                              │phpMyAdmin │          │
│                              │   :8080   │          │
│                              └───────────┘          │
└─────────────────────────────────────────────────────┘
```

## 📦 Requisitos Previos

- **Docker Desktop** instalado ([Descargar](https://www.docker.com/products/docker-desktop))
- **Docker Compose** (incluido en Docker Desktop)
- **Cuenta en Docker Hub** ([Crear cuenta](https://hub.docker.com/))
- **Git** (opcional, para clonar el repositorio)

### Verificar instalación:
```bash
docker --version
docker-compose --version
```

## 🚀 Inicio Rápido

### Opción 1: Usando imágenes de Docker Hub (Recomendado)

```bash
# 1. Clonar el repositorio
git clone <tu-repositorio>
cd fullstack-app-example-master

# 2. Levantar servicios (descarga imágenes automáticamente)
docker-compose up -d

# 3. Verificar que todo está corriendo
docker-compose ps

# 4. Acceder a la aplicación
# Frontend: http://localhost:3000
# Backend: http://localhost:4000/api/project
# phpMyAdmin: http://localhost:8080
```

### Opción 2: Construyendo desde cero

```bash
# 1. Iniciar sesión en Docker Hub
docker login

# 2. Construir todas las imágenes
docker-compose build

# 3. Subir imágenes a Docker Hub (opcional)
docker push owendev93/fullstack-app:backend
docker push owendev93/fullstack-app:frontend
docker push owendev93/fullstack-app:db

# 4. Levantar servicios
docker-compose up -d
```

## 📁 Estructura del Proyecto

```
fullstack-app-example-master/
├── backend/
│   ├── Dockerfile              # Imagen del backend
│   ├── package.json            # Dependencias Node.js
│   └── server.js               # Servidor Express
├── frontend/
│   ├── Dockerfile              # Imagen del frontend
│   ├── nginx.conf              # Configuración Nginx
│   ├── package.json            # Dependencias React
│   └── src/
│       ├── App.js              # Componente principal
│       └── App.css             # Estilos
├── db/
│   ├── Dockerfile              # Imagen MySQL personalizada
│   └── init.sql                # Script de inicialización BD
├── docker-compose.yml          # Orquestación de servicios
├── COMANDOS-DOCKER.md          # 📚 Guía completa de comandos
├── practica-docker.ps1         # 🎯 Script interactivo de práctica
└── README.md                   # Este archivo
```

## 🛠️ Comandos Útiles

### Gestión de Servicios

```bash
# Levantar servicios
docker-compose up -d

# Detener servicios
docker-compose stop

# Reiniciar servicios
docker-compose restart

# Ver estado
docker-compose ps

# Ver logs
docker-compose logs -f

# Detener y eliminar
docker-compose down
```

### Construcción y Despliegue

```bash
# Construir todas las imágenes
docker-compose build

# Construir imagen específica
docker-compose build backend

# Reconstruir y levantar
docker-compose up --build -d

# Subir a Docker Hub
docker push userDockerHub/fullstack-app:backend
docker push userDockerHub/fullstack-app:frontend
docker push userDockerHub/fullstack-app:db
```

### Limpieza

```bash
# Eliminar contenedores
docker-compose down

# Eliminar contenedores + volúmenes (⚠️ borra BD)
docker-compose down -v

# Eliminar todo (contenedores + imágenes + volúmenes)
docker-compose down -v --rmi all
```

## 🌐 Acceso a Servicios

| Servicio | URL | Descripción |
|----------|-----|-------------|
| **Frontend** | http://localhost:3000 | Interfaz React |
| **Backend API** | http://localhost:4000/api/project | API REST |
| **MySQL** | localhost:3306 | Base de datos |
| **phpMyAdmin** | http://localhost:8080 | Administrador BD |

### Credenciales phpMyAdmin

- **Servidor:** `db`
- **Usuario:** `root`
- **Contraseña:** `root`

Alternativamente:
- **Usuario:** `appuser`
- **Contraseña:** `apppassword`

## 🎓 Práctica y Aprendizaje

### Usando el Script Interactivo

Ejecuta el script de práctica para aprender los comandos de forma guiada:

```powershell
.\practica-docker.ps1
```

El script ofrece un menú interactivo con opciones para:
- Construir imágenes
- Levantar servicios
- Ver logs y estado
- Limpiar y destruir
- Flujo completo automatizado

### Guía de Comandos Completa

Consulta el archivo **`COMANDOS-DOCKER.md`** para una guía detallada de todos los comandos con explicaciones.

### Ciclo de Práctica Recomendado

1. **Destruir todo:**
   ```bash
   docker-compose down -v --rmi all
   ```

2. **Construir desde cero:**
   ```bash
   docker-compose build
   ```

3. **Levantar servicios:**
   ```bash
   docker-compose up -d
   ```

4. **Verificar:**
   ```bash
   docker-compose ps
   docker-compose logs
   ```

5. **Hacer cambios en el código**

6. **Reconstruir:**
   ```bash
   docker-compose up --build -d
   ```

7. **Repetir** hasta dominar el flujo

## 🐛 Troubleshooting

### Los contenedores no inician

```bash
# Ver logs para identificar el problema
docker-compose logs

# Ver logs de un servicio específico
docker-compose logs backend
```

### Puerto ya en uso

```bash
# Ver qué está usando el puerto
netstat -ano | findstr :3000

# Cambiar el puerto en docker-compose.yml
ports:
  - "3001:3000"  # Usar puerto 3001 en lugar de 3000
```

### Error de conexión entre servicios

```bash
# Verificar que todos están en la misma red
docker network inspect fullstack-app-example-master_app-network

# Reiniciar servicios
docker-compose restart
```

### Base de datos no inicializa

```bash
# Eliminar volumen y recrear
docker-compose down -v
docker-compose up -d db
docker-compose logs -f db
```

### Imagen no se actualiza

```bash
# Forzar reconstrucción sin caché
docker-compose build --no-cache
docker-compose up -d
```

### Problemas con Docker Hub

```bash
# Verificar login
docker login

# Re-etiquetar imagen
docker tag imagen-local owendev93/fullstack-app:tag

# Subir de nuevo
docker push owendev93/fullstack-app:tag
```

## 📊 Monitoreo

### Ver uso de recursos

```bash
docker stats
```

### Ver espacio usado por Docker

```bash
docker system df
```

### Inspeccionar contenedor

```bash
docker inspect nombre-contenedor
```

### Ejecutar comandos dentro del contenedor

```bash
# Acceder a shell del backend
docker-compose exec backend sh

# Ejecutar comando en MySQL
docker-compose exec db mysql -uroot -proot -e "SHOW DATABASES;"
```

## 🔒 Seguridad

⚠️ **Importante:** Este proyecto es para fines educativos. En producción:

- Usa variables de entorno para credenciales
- No expongas phpMyAdmin públicamente
- Usa contraseñas seguras
- Implementa HTTPS
- Restringe acceso a la base de datos

## 📝 Notas Adicionales

### Imágenes en Docker Hub

Las imágenes están disponibles públicamente en:
- `owendev93/fullstack-app:backend`
- `owendev93/fullstack-app:frontend`
- `owendev93/fullstack-app:db`

### Volúmenes

El proyecto usa un volumen para persistir datos de MySQL:
- `db_data` - Almacena datos de la base de datos

### Redes

Todos los servicios están conectados a la red `app-network` para comunicación interna.

## 👨‍🎓 Autor

**Owen Puerta Sauto**  
Master en DevOps - Actividad #1 Contenedores

## 📄 Licencia

Este proyecto es de código abierto y está disponible para fines educativos.

---

## 🚀 Comandos Rápidos de Referencia

```bash
# Inicio rápido
docker-compose up -d

# Ver estado
docker-compose ps

# Ver logs
docker-compose logs -f

# Detener
docker-compose down

# Limpiar todo
docker-compose down -v --rmi all

# Reconstruir
docker-compose build

# Subir a Docker Hub
docker push owendev93/fullstack-app:backend
docker push owendev93/fullstack-app:frontend
docker push owendev93/fullstack-app:db
```

---

**¡Feliz aprendizaje con Docker!** 🐳
