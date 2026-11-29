# MiniERP GUI

Trabajo practico 1 - Tecnologias Emergentes (FIUNI).

Es una interfaz en React para consumir la API de MiniERP que nos pasaron:
https://minierp.rbnetto.dev

Docs de la API: https://minierp.rbnetto.dev/api/docs/

## Que tiene

- Login con JWT
- Menu (Inicio / Productos / Categorias / Clientes / Ventas)
- CRUD de productos (listar, crear, editar, borrar)
- Listado de categorias, clientes y ventas (solo GET / consulta)

Stack: React + Vite + Tailwind + Axios + React Router.

## Como levantarlo

```bash
npm install
npm run dev
```

Despues abrir la URL que muestra Vite (casi siempre http://localhost:5173).

Usuarios de prueba de la API:
- admin@minierp.com / test123456
- manager@minierp.com / test123456

Ojo: la base de produccion se reinicia todas las noches, si un dia no anda el login puede ser por eso.

## Carpetas

- `src/api` -> llamadas a la API
- `src/context` -> sesion / token
- `src/pages` -> pantallas
- `src/components` -> layout y ruta protegida

Repo: https://github.com/DavidVillarM/minierp-gui
