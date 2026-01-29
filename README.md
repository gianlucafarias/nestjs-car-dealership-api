# Car Dealership API

API REST simple desarrollada con NestJS que implementa un CRUD (Create, Read, Update, Delete) para gestionar autos de un concesionario.

## Descripción

Este proyecto es una práctica de NestJS que permite gestionar un catálogo de autos. La aplicación expone endpoints REST para:

- Obtener todos los autos
- Obtener un auto por ID
- Crear un nuevo auto
- Actualizar un auto existente
- Eliminar un auto

Los datos se almacenan en memoria (no utiliza base de datos).

## Requisitos

- Node.js (versión 18 o superior)
- npm o yarn

## Instalación

1. Clona el repositorio o navega al directorio del proyecto
2. Instala las dependencias:

```bash
npm install
```

## Cómo correr el proyecto

### Modo desarrollo (con recarga automática)

```bash
npm run start:dev
```

### Modo producción

Primero compila el proyecto:

```bash
npm run build
```

Luego ejecuta:

```bash
npm run start:prod
```

### Modo normal

```bash
npm start
```

La aplicación estará disponible en `http://localhost:3000`

## Endpoints disponibles

- `GET /cars` - Obtiene todos los autos
- `GET /cars/:id` - Obtiene un auto por ID
- `POST /cars` - Crea un nuevo auto (requiere: brand, model, year)
- `PATCH /cars/:id` - Actualiza un auto existente
- `DELETE /cars/:id` - Elimina un auto

## Ejemplo de uso

Crear un nuevo auto:

```bash
curl -X POST http://localhost:3000/cars \
  -H "Content-Type: application/json" \
  -d '{"brand": "Tesla", "model": "Model 3", "year": 2024}'
```

Obtener todos los autos:

```bash
curl http://localhost:3000/cars
```