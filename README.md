# API de Animales en Adopción — NestJS + PostgreSQL + TypeORM

## Requisitos
- Node.js
- PostgreSQL corriendo localmente
- Base de datos `animalesDB` creada

## Nota sobre Docker
El proyecto incluye un `docker-compose.yaml` con PostgreSQL, pero no se usó Docker porque el puerto 5432 ya estaba ocupado por una instalación local de PostgreSQL en la máquina. En su lugar se usó directamente el PostgreSQL local, creando la base de datos `animalesDB` manualmente y actualizando las credenciales en el `.env`.

## Instalación
```bash
npm install
```

## Correr el servidor
```bash
npm run start:dev
```
Servidor en: `http://localhost:3000/api`

---

## Pruebas realizadas

### 1. Crear refugio (Location)
**POST** `/api/locations`
```json
// Request
{
  "name":    "Refugio Patitas Felices",
  "city":    "Medellín",
  "address": "Calle 10 #43-25",
  "phone":   "3001234567"
}

// Response 201
{
  "id": "73db1bb6-4dbb-40b7-b7a1-d26a9326cb0f",
  "name": "Refugio Patitas Felices",
  "city": "Medellín",
  "address": "Calle 10 #43-25",
  "phone": "3001234567",
  "createdAt": "2026-04-28T13:05:27.240Z"
}
```

### 2. Crear usuario
**POST** `/api/users`
```json
// Request
{
  "name":  "Cristiana Arango",
  "email": "cris@ejemplo.com",
  "phone": "3109876543"
}

// Response 201
{
  "id": "808a8513-e185-408b-9c84-1d236a78955f",
  "name": "Cristiana Arango",
  "email": "cris@ejemplo.com",
  "phone": "3109876543",
  "createdAt": "2026-04-28T13:06:02.866Z"
}
```

### 3. Crear animal con relaciones
**POST** `/api/animals`
```json
// Request
{
  "nombre":         "Luna",
  "especie":        "perro",
  "edad":           18,
  "descripcion":    "Labrador amigable y juguetona",
  "contacto":       "refugio@ejemplo.com",
  "locationId":     "73db1bb6-4dbb-40b7-b7a1-d26a9326cb0f",
  "registeredById": "808a8513-e185-408b-9c84-1d236a78955f"
}

// Response 201
{
  "id": "e237053a-655d-45cf-87e9-023a2d402fec",
  "nombre": "Luna",
  "especie": "perro",
  "edad": 18,
  "descripcion": "Labrador amigable y juguetona",
  "estado": "disponible",
  "imagen": null,
  "contacto": "refugio@ejemplo.com",
  "location": {
    "id": "73db1bb6-4dbb-40b7-b7a1-d26a9326cb0f",
    "name": "Refugio Patitas Felices",
    "city": "Medellín",
    "address": "Calle 10 #43-25",
    "phone": "3001234567",
    "createdAt": "2026-04-28T13:05:27.240Z"
  },
  "registeredBy": {
    "id": "808a8513-e185-408b-9c84-1d236a78955f",
    "name": "Cristiana Arango",
    "email": "cris@ejemplo.com",
    "phone": "3109876543",
    "createdAt": "2026-04-28T13:06:02.866Z"
  },
  "createdAt": "2026-04-28T13:06:51.526Z",
  "updatedAt": "2026-04-28T13:06:51.526Z"
}
```

### 4. Agregar animal a favoritos (ManyToMany)
**POST** `/api/users/808a8513-e185-408b-9c84-1d236a78955f/favorites/e237053a-655d-45cf-87e9-023a2d402fec`
```json
// Sin body — los IDs van en la URL

// Response 201
{
  "id": "808a8513-e185-408b-9c84-1d236a78955f",
  "name": "Cristiana Arango",
  "email": "cris@ejemplo.com",
  "phone": "3109876543",
  "favorites": [
    {
      "id": "e237053a-655d-45cf-87e9-023a2d402fec",
      "nombre": "Luna",
      "especie": "perro",
      "edad": 18,
      "descripcion": "Labrador amigable y juguetona",
      "estado": "disponible",
      "imagen": null,
      "contacto": "refugio@ejemplo.com",
      "location": {
        "id": "73db1bb6-4dbb-40b7-b7a1-d26a9326cb0f",
        "name": "Refugio Patitas Felices",
        "city": "Medellín",
        "address": "Calle 10 #43-25",
        "phone": "3001234567",
        "createdAt": "2026-04-28T13:05:27.240Z"
      },
      "createdAt": "2026-04-28T13:06:51.526Z",
      "updatedAt": "2026-04-28T13:06:51.526Z"
    }
  ],
  "createdAt": "2026-04-28T13:06:02.866Z"
}
```

### 5. Ver refugio con animales anidados (OneToMany)
**GET** `/api/locations/73db1bb6-4dbb-40b7-b7a1-d26a9326cb0f`
```json
// Response 200
{
  "id": "73db1bb6-4dbb-40b7-b7a1-d26a9326cb0f",
  "name": "Refugio Patitas Felices",
  "city": "Medellín",
  "address": "Calle 10 #43-25",
  "phone": "3001234567",
  "animals": [
    {
      "id": "e237053a-655d-45cf-87e9-023a2d402fec",
      "nombre": "Luna",
      "especie": "perro",
      "edad": 18,
      "descripcion": "Labrador amigable y juguetona",
      "estado": "disponible",
      "imagen": null,
      "contacto": "refugio@ejemplo.com",
      "location": {
        "id": "73db1bb6-4dbb-40b7-b7a1-d26a9326cb0f",
        "name": "Refugio Patitas Felices",
        "city": "Medellín",
        "address": "Calle 10 #43-25",
        "phone": "3001234567",
        "createdAt": "2026-04-28T13:05:27.240Z"
      },
      "createdAt": "2026-04-28T13:06:51.526Z",
      "updatedAt": "2026-04-28T13:06:51.526Z"
    }
  ],
  "createdAt": "2026-04-28T13:05:27.240Z"
}
```

### 6. ID inexistente retorna 404
**GET** `/api/animals/00000000-0000-0000-0000-000000000000`
```json
// Response 404
{
  "message": "Animal 00000000-0000-0000-0000-000000000000 no encontrado",
  "error": "Not Found",
  "statusCode": 404
}
```

### 7. UUID inválido retorna 400 (ParseUUIDPipe)
**GET** `/api/animals/abc`
```json
// Response 400
{
  "message": "Validation failed (uuid is expected)",
  "error": "Bad Request",
  "statusCode": 400
}
```
