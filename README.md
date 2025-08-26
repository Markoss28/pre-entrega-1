# API de E-commerce

API REST para gestión de productos y carritos de compra desarrollada con Node.js y Express.

## Características

- Gestión completa de productos (CRUD)
- Gestión de carritos de compra
- Persistencia de datos en archivos JSON
- Validación de datos
- Manejo de errores
- IDs autogenerados únicos

## Instalación

1. Clona el repositorio
2. Instala las dependencias:
```bash
npm install
```

## Uso

### Iniciar el servidor

```bash
# Modo desarrollo (con nodemon)
npm run dev

# Modo producción
npm start
```

El servidor estará disponible en `http://localhost:8080`

## Endpoints

### Productos (`/api/products`)

#### GET `/api/products`
Lista todos los productos.

**Respuesta:**
```json
{
  "status": "success",
  "data": [
    {
      "id": 1,
      "title": "Producto 1",
      "description": "Descripción del producto",
      "code": "PROD001",
      "price": 100,
      "status": true,
      "stock": 10,
      "category": "Electrónicos",
      "thumbnails": ["imagen1.jpg", "imagen2.jpg"]
    }
  ]
}
```

#### GET `/api/products/:pid`
Obtiene un producto específico por ID.

#### POST `/api/products`
Crea un nuevo producto.

**Body requerido:**
```json
{
  "title": "Nuevo Producto",
  "description": "Descripción del producto",
  "code": "PROD002",
  "price": 150,
  "stock": 5,
  "category": "Ropa",
  "status": true,
  "thumbnails": ["imagen1.jpg"]
}
```

#### PUT `/api/products/:pid`
Actualiza un producto existente.

#### DELETE `/api/products/:pid`
Elimina un producto.

### Carritos (`/api/carts`)

#### POST `/api/carts`
Crea un nuevo carrito.

**Respuesta:**
```json
{
  "status": "success",
  "message": "Carrito creado exitosamente",
  "data": {
    "id": 1,
    "products": []
  }
}
```

#### GET `/api/carts/:cid`
Obtiene un carrito específico con detalles de productos.

#### POST `/api/carts/:cid/product/:pid`
Agrega un producto al carrito.

**Body opcional:**
```json
{
  "quantity": 2
}
```

#### PUT `/api/carts/:cid/product/:pid`
Actualiza la cantidad de un producto en el carrito.

#### DELETE `/api/carts/:cid/product/:pid`
Elimina un producto del carrito.

#### DELETE `/api/carts/:cid`
Vacía un carrito.

## Estructura del Proyecto

```
├── server.js              # Servidor principal
├── package.json           # Dependencias y scripts
├── README.md             # Documentación
├── managers/
│   ├── ProductManager.js  # Gestión de productos
│   └── CartManager.js     # Gestión de carritos
├── routes/
│   ├── products.js        # Rutas de productos
│   └── carts.js          # Rutas de carritos
└── data/
    ├── products.json      # Datos de productos
    └── carts.json         # Datos de carritos
```

## Validaciones

- Los productos requieren: title, description, code, price, stock, category
- Los códigos de producto deben ser únicos
- Los IDs se autogeneran y no se pueden modificar
- Las cantidades en carritos deben ser números positivos

## Manejo de Errores

La API devuelve respuestas consistentes con códigos de estado HTTP apropiados:

- `200`: Operación exitosa
- `201`: Recurso creado exitosamente
- `400`: Error de validación
- `404`: Recurso no encontrado
- `500`: Error interno del servidor

## Ejemplos de Uso

### Crear un producto
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Laptop Gaming",
    "description": "Laptop para gaming de alto rendimiento",
    "code": "LAP001",
    "price": 1500,
    "stock": 5,
    "category": "Electrónicos"
  }'
```

### Crear un carrito y agregar productos
```bash
# Crear carrito
curl -X POST http://localhost:8080/api/carts

# Agregar producto al carrito
curl -X POST http://localhost:8080/api/carts/1/product/1 \
  -H "Content-Type: application/json" \
  -d '{"quantity": 2}'
```
