# 📦 Trabajo Práctico Final
## Laboratorio de Sistemas Operativos II

Aplicación web **Full-Stack Dockerizada** desarrollada como Trabajo Práctico Final para la materia **Laboratorio de Sistemas Operativos II**.

El proyecto implementa un sistema de gestión de **Personal y Alumnos**, permitiendo realizar operaciones **CRUD (Crear, Leer, Actualizar y Eliminar)** sobre una base de datos PostgreSQL.

Toda la aplicación se encuentra contenerizada utilizando **Docker** y orquestada mediante **Docker Compose**, facilitando su despliegue en cualquier entorno compatible.

---

# 👥 Integrantes del Grupo

| Apellido y Nombre | Rol |
|-------------------|-----|
| Anachuri, Lautaro Daniel | Desarrollo |
| Mercado, Sara Denise | Desarrollo |
| Calizaya, Santiago | Desarrollo |

---

# 🛠 Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Node.js
- Express
- PostgreSQL
- Docker
- Docker Compose
- Nginx

---

# 📁 Estructura del proyecto

```
.
├── backend/
│   ├── db.js
│   ├── server.js
│   ├── Dockerfile
│   ├── package.json
│   └── package-lock.json
│
├── database/
│   └── init.sql
│
├── css/
├── js/
│
├── index.html
├── personal.html
├── alumnos.html
│
├── Dockerfile
├── docker-compose.yml
└── README.md
```

---

# 📋 Funcionalidades

La aplicación permite administrar dos entidades:

- Personal
- Alumnos

Para ambas entidades se implementan las siguientes operaciones:

- ✅ Crear registros
- ✅ Consultar registros
- ✅ Modificar registros
- ✅ Eliminar registros

---

# 🗄 Base de datos

Se utiliza PostgreSQL como sistema gestor de bases de datos.

Base de datos:

```
universidad
```

Tablas:

- personal
- alumnos

El script

```
database/init.sql
```

se ejecuta automáticamente al crear el contenedor, generando las tablas e insertando datos de ejemplo.

---

# 🐳 Contenedores

El proyecto está compuesto por tres contenedores.

| Contenedor | Función |
|------------|----------|
| frontend | Interfaz web (Nginx) |
| backend | API REST (Node.js + Express) |
| postgres | Base de datos PostgreSQL |

---

# 📌 Requisitos

Antes de ejecutar el proyecto es necesario tener instalado:

- Docker Engine
- Docker Compose

Verificar la instalación:

```bash
docker --version
docker compose version
```

---

# 🚀 Cómo ejecutar el proyecto

## 1. Clonar el repositorio

```bash
git clone https://github.com/USUARIO/REPOSITORIO.git
```

Ingresar al proyecto:

```bash
cd REPOSITORIO
```

---

## 2. Construir los contenedores

```bash
docker compose build
```

Este comando crea las imágenes del frontend y backend.

---

## 3. Levantar la aplicación

```bash
docker compose up -d
```

Docker Compose iniciará automáticamente:

- PostgreSQL
- Backend
- Frontend

---

## 4. Verificar que los contenedores estén ejecutándose

```bash
docker ps
```

Deberían visualizarse tres contenedores:

- postgres-tp
- backend-tp
- frontend-tp

---

# 🌐 Acceso a la aplicación

Frontend

```
http://localhost:8080
```

Backend

```
http://localhost:3000
```

Prueba de funcionamiento

```
http://localhost:3000/
```

Respuesta esperada:

```
Servidor funcionando
```

---

# 🛑 Detener la aplicación

```bash
docker compose down
```

---

# 🔄 Reconstruir completamente el proyecto

Si se realizaron modificaciones en el código:

```bash
docker compose down
docker compose build --no-cache
docker compose up -d
```

---

# 📊 Comandos útiles

Ver contenedores activos

```bash
docker ps
```

Ver todos los contenedores

```bash
docker ps -a
```

Ver imágenes

```bash
docker images
```

Ver redes

```bash
docker network ls
```

Inspeccionar la red

```bash
docker network inspect NOMBRE_RED
```

Ver logs del backend

```bash
docker logs backend-tp
```

Ver logs de PostgreSQL

```bash
docker logs postgres-tp
```

Ver logs del frontend

```bash
docker logs frontend-tp
```

Ingresar al contenedor PostgreSQL

```bash
docker exec -it postgres-tp bash
```

Ingresar al contenedor Backend

```bash
docker exec -it backend-tp bash
```

Acceder a PostgreSQL

```bash
psql -U postgres -d universidad
```

Mostrar las tablas

```sql
\dt
```

Salir de PostgreSQL

```sql
\q
```

Salir del contenedor

```bash
exit
```

---

# 📷 Evidencias

Durante la ejecución del proyecto se recomienda registrar capturas de:

- Construcción de imágenes.
- Inicio de los contenedores.
- Contenedores en ejecución.
- Interfaz principal.
- CRUD de Personal.
- CRUD de Alumnos.
- Logs del backend.
- Logs de PostgreSQL.
- Comunicación entre contenedores.
- Base de datos con registros.

---

# 📚 Objetivos cumplidos

- Desarrollo de una aplicación web Full-Stack.
- Implementación de un CRUD completo.
- Uso de PostgreSQL como base de datos.
- Desarrollo del backend mediante Node.js y Express.
- Desarrollo del frontend utilizando HTML, CSS, JavaScript y Bootstrap.
- Contenerización mediante Docker.
- Orquestación utilizando Docker Compose.
- Comunicación entre contenedores mediante red Docker.
- Persistencia de datos mediante volúmenes.
- Inicialización automática de la base de datos mediante scripts SQL.

---

# 📄 Licencia

Proyecto desarrollado con fines exclusivamente académicos para la materia **Laboratorio de Sistemas Operativos II**.
