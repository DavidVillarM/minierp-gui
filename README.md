# MiniERP GUI

Frontend React para la API MiniERP (TP1 - Tecnologias Emergentes, FIUNI).

API: https://minierp.rbnetto.dev

## Estado actual (partes 1-3)

- Proyecto Vite + React + Tailwind
- Login con JWT
- Menu superior + cerrar sesion
- Pantalla de inicio (placeholder)

Pendiente: modulo de productos (parte 4).

## Como correr

```bash
npm install
npm run dev
```

Usuarios de prueba de la API:

- admin@minierp.com / test123456

## Estructura

```
src/
  api/         cliente axios + auth
  context/     sesion JWT
  components/  layout y ruta protegida
  pages/       login e inicio
```
