# Express E-Commerce API

API REST para la gestión de productos y carritos de compra desarrollada con Node.js, Express y TypeScript.

## 🚀 Tecnologías

- **Node.js** - Entorno de ejecución
- **Express 5** - Framework web
- **TypeScript** - Lenguaje de programación
- **bcrypt** - Encriptación de contraseñas
- **tsx** - Ejecución de TypeScript

## 📋 Requisitos previos

- Node.js (v14 o superior)
- npm o yarn

## 🔧 Instalación

```bash
# Clonar el repositorio
git clone git@github.com:lDomio/express-e-commerce.git

# Instalar dependencias
npm install
```

## ▶️ Ejecución

```bash
npm start
```

El servidor se ejecutará en `http://localhost:8080`

## 📌 Endpoints

### Productos (`/api/products`)

#### `GET /api/products/`
Lista todos los productos disponibles.

**Respuesta:** Array de productos

#### `GET /api/products/:pid`
Obtiene un producto específico por su ID.

**Parámetros:**
- `pid` - ID del producto

#### `POST /api/products/`
Crea un nuevo producto.

**Body:**
```json
{
  "title": "Nombre del producto",
  "description": "Descripción del producto",
  "code": "PROD001",
  "price": 1000,
  "status": true,
  "stock": 50,
  "category": "Categoría",
  "thumbnails": ["url1.jpg", "url2.jpg"]
}
```

#### `PUT /api/products/:pid`
Actualiza un producto existente.

**Parámetros:**
- `pid` - ID del producto

**Body:** Campos a actualizar (excepto `id`)

#### `DELETE /api/products/:pid`
Elimina un producto.

**Parámetros:**
- `pid` - ID del producto

### Carritos (`/api/carts`)

#### `POST /api/carts/`
Crea un nuevo carrito vacío.

**Respuesta:** Carrito creado con su ID

#### `GET /api/carts/:cid`
Obtiene los productos de un carrito específico.

**Parámetros:**
- `cid` - ID del carrito

#### `POST /api/carts/:cid/product/:pid`
Agrega un producto al carrito o incrementa su cantidad si ya existe.

**Parámetros:**
- `cid` - ID del carrito
- `pid` - ID del producto

## 🗂️ Estructura del proyecto

```
.
├── src/
│   ├── controllers/     # Controladores de las rutas
│   ├── services/        # Lógica de negocio
│   ├── routes/          # Definición de rutas
│   ├── dtos/            # Modelos de datos
│   └── index.ts         # Punto de entrada
├── package.json
└── README.md
```

## 💾 Persistencia

Los datos se almacenan en archivos JSON:
- `products.json` - Base de datos de productos
- `carts.json` - Base de datos de carritos

## 🛠️ Testing

Se recomienda usar **Postman** o **Thunder Client** para probar los endpoints.

## 📝 Notas

Este proyecto es parte del curso de Backend Avanzado I de CoderHouse.

## 📄 Licencia

ISC
