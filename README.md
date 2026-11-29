# MiniERP — Interfaz gráfica

Aplicación frontend en React para el servicio API [MiniERP](https://github.com/Piuliss/mini-erp).

## Tecnologías

- React (Vite)
- Tailwind CSS
- React Router
- Axios
- Autenticación JWT contra `https://minierp.rbnetto.dev`

## Funcionalidades

1. **Login** con email y contraseña (JWT)
2. **Navegación** con sidebar (Inicio / Productos / Cerrar sesión)
3. **Productos / Inventario**: listar, crear, editar y eliminar

## Requisitos

- Node.js 18+
- npm

## Instalación y ejecución

```bash
npm install
npm run dev
```

Abrí la URL que muestra Vite (por defecto `http://localhost:5173`).

Para build de producción:

```bash
npm run build
npm run preview
```

## Credenciales de prueba (API)

| Usuario | Email               | Contraseña  |
|---------|---------------------|-------------|
| admin   | admin@minierp.com   | test123456  |
| manager | manager@minierp.com | test123456  |
| sales   | sales@minierp.com   | test123456  |

> La base de producción se reinicia diariamente; si el login falla, puede ser por ese reinicio.

## Estructura del proyecto

```
src/
  api/          # Cliente HTTP y endpoints
  components/   # Layout, rutas protegidas
  context/      # AuthContext (sesión JWT)
  pages/        # Login, Inicio, Productos
```

## API utilizada

- Login: `POST /api/users/users/login/`
- Perfil: `GET /api/users/users/profile/`
- Productos: `GET|POST /api/inventory/products/`
- Producto: `GET|PUT|DELETE /api/inventory/products/{id}/`
- Categorías: `GET /api/inventory/categories/`

Documentación Swagger: https://minierp.rbnetto.dev/api/docs/

## Materia

Tecnologías Emergentes – Front-End · FIUNI · Trabajo Práctico N° 1
