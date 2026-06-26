# Aplicación Web de gestión de inventario

Aplicación web full-stack para la gestión de inventario de una tienda, desarrollada con Node.js, Express, MongoDB y Docker. Implementa operaciones CRUD completas utilizando una API REST y el patrón de diseño MVC.

---
*Pantalla principal con listado de productos*

![Listado productos](Docs/pantalla-principal.png)

---
## Funcionalidades

| **Funcionalidad**     | **Descripción**                                     |
| --------------------- | --------------------------------------------------- |
| **Listar productos**  | Visualización de todos los productos del inventario |
| **Crear producto**    | Formulario para agregar un nuevos productos         |
| **Ver detalles**      | Información completa de un producto seleccionado    |
| **Editar producto**   | Actualización de datos de productos existentes      |
| **Eliminar producto** | Eliminación de productos del inventario             |

---
## Tecnologías Utilizadas
- **Backend:** Node.js, Express.js
- **Base de Datos:** MongoDB, Mongoose (ODM)
- **Frontend:** Jade (Pug) - Motor de plantillas
- **Comunicación:** Axios (cliente HTTP)
- **Arquitectura:** MVC + API REST
- **Contenedorización:** Docker, Docker Compose

---
## Estructura de la API REST

| **Método** | **Endpoint**                       | **Descripción**                            |
| ---------- | ---------------------------------- | ------------------------------------------ |
| GET        | `/productosVista`                  | Sección principal con listado de productos |
| GET        | `/productosVista/detalles/:nombre` | Obtener detalles de un producto específico |
| GET        | `/productosVista/add`              | Sección para agregar un nuevo producto     |
| GET        | `/productosVista/:nombre/edit`     | Sección para editar un producto existente  |
| POST       | `/productosVista/add`              | Crear un nuevo producto                    |
| PUT        | `/productosVista/:nombre`          | Actualizar un producto existente           |
| DELETE     | `/productosVista/:nombre`          | Eliminar un producto                       |

---

## Instalación y Ejecución

### Requisitos Previos

- Docker Desktop instalado y en ejecución
- Node.js y npm instalados

### Pasos de Ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/BrunoLPerroneGatti/Aplicacion-web-de-gestion-de-inventario.git

# 2. Navegar al directorio del proyecto
cd dockerTallerWeb/my-project

# 3. Instalar dependencias de Node.js
npm install

# 4. Retornar al directorio principal
cd ..

# 5. Levantar los contenedores Docker
docker compose up

# 6. Acceder a la aplicación
# Abrir en el navegador: http://localhost:3000/productosVista
```
