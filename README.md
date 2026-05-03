# API REST - Gestión de Zapatillas y Tiendas

API REST desarrollada con Node.js, Express y MongoDB para gestionar zapatillas y tiendas.

## Descripción

Esta API permite crear, leer, actualizar y eliminar (CRUD) zapatillas y tiendas. Incluye relaciones bidireccionales entre ambas entidades y soporte para carga de imágenes.

## Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **Cloudinary** - Almacenamiento de imágenes en la nube

## Estructura del Proyecto

```
api_rest_files/
├── src/
│   ├── api/
│   │   ├── controllers/
│   │   │   ├── zapatilla.js
│   │   │   └── tienda.js
│   │   ├── models/
│   │   │   ├── zapatilla.js
│   │   │   └── tienda.js
│   │   └── routes/
│   │       ├── zapatilla.js
│   │       └── tienda.js
│   ├── config/
│   │   ├── db.js
│   │   └── data/
│   │       └── tiendas.js
│   ├── middlewares/
│   │   └── file.js
│   └── utils/
│       └── seeds/
│           └── tienda.js
├── index.js
├── package.json
└── .env
```

## Endpoints

### Zapatillas

| Método | Endpoint                 | Descripción                  | Middleware             |
| ------ | ------------------------ | ---------------------------- | ---------------------- |
| GET    | `/api/v1/zapatillas`     | Obtener todas las zapatillas | -                      |
| GET    | `/api/v1/zapatillas/:id` | Obtener zapatilla por ID     | -                      |
| POST   | `/api/v1/zapatillas`     | Crear nueva zapatilla        | `upload.single('img')` |
| PUT    | `/api/v1/zapatillas/:id` | Actualizar zapatilla         | `upload.single('img')` |
| DELETE | `/api/v1/zapatillas/:id` | Eliminar zapatilla           | -                      |

### Tiendas

| Método | Endpoint              | Descripción               | Middleware              |
| ------ | --------------------- | ------------------------- | ----------------------- |
| GET    | `/api/v1/tiendas`     | Obtener todas las tiendas | -                       |
| GET    | `/api/v1/tiendas/:id` | Obtener tienda por ID     | -                       |
| POST   | `/api/v1/tiendas`     | Crear nueva tienda        | `upload.single('logo')` |
| PUT    | `/api/v1/tiendas/:id` | Actualizar tienda         | `upload.single('logo')` |
| DELETE | `/api/v1/tiendas/:id` | Eliminar tienda           | -                       |

## Instalación

1. Clonar el repositorio
2. Instalar dependencias:

   ```bash
   npm install
   ```

3. Crear archivo `.env` con las siguientes variables:
   ```
   DB_URL=mongodb://...
   PORT=3000
   CLOUD_NAME=tu_cloud_name
   API_KEY=tu_api_key
   API_SECRET=tu_api_secret
   ```

## Ejecutar la Aplicación

Inicia el servidor:

```bash
npm start
```

Con nodemon (desarrollo):

```bash
npm run dev
```

Ejecutar seed de tiendas:

```bash
npm run tiendaSeed
```

## Modelos

### Zapatilla

- `marca` (String, requerido)
- `modelo` (String, requerido)
- `precio` (Number, requerido)
- `img` (String, requerido)
- `tienda` (ObjectId, referencia a Tienda)
- `timestamps` (createdAt, updatedAt)

### Tienda

- `nombre` (String, requerido)
- `direccion` (String, requerido)
- `telefono` (String, requerido)
- `logo` (String, requerido)
- `zapatillas` (Array de ObjectIds, referencias a Zapatillas)
- `timestamps` (createdAt, updatedAt)

## Relaciones

- **Zapatilla → Tienda**: Cada zapatilla pertenece a una tienda
- **Tienda → Zapatillas**: Una tienda contiene múltiples zapatillas (relación bidireccional)

Para obtener datos relacionados, usa `populate()`:

```javascript
// Obtener zapatilla con datos de la tienda
GET /api/v1/zapatillas/:id (con populate)

// Obtener tienda con todas sus zapatillas
GET /api/v1/tiendas/:id (con populate)
```
