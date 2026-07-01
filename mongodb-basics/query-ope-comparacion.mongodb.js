// ============================================================
// OPERADORES DE COMPARACIÓN EN MONGODB
// Base de datos : tienda_online
// Colección     : productos
// ============================================================
// Operadores cubiertos:
//   $eq   → igual a
//   $ne   → no igual a
//   $gt   → mayor que
//   $gte  → mayor o igual que
//   $lt   → menor que
//   $lte  → menor o igual que
//   $in   → valor pertenece a un array de valores
// ============================================================

// 1) Seleccionar / crear la base de datos
use('tienda_online');

// 2) Crear la colección
db.createCollection('productos');

// 3) Limpiar datos previos (hace el ejemplo reproducible)
db.productos.deleteMany({});

// 4) Insertar 12 productos con campos variados
db.productos.insertMany([
    {
        nombre: "Laptop Gaming Pro",
        categoria: "Computadoras",
        marca: "TechBrand",
        precio: 1499.99,
        stock: 25,
        calificacion: 4.8,
        enOferta: false,
        garantiaMeses: 24
    },
    {
        nombre: "Smartphone Ultra X",
        categoria: "Telefonos",
        marca: "SmartCo",
        precio: 899.99,
        stock: 120,
        calificacion: 4.5,
        enOferta: true,
        garantiaMeses: 12
    },
    {
        nombre: "Auriculares Bluetooth",
        categoria: "Audio",
        marca: "SoundMax",
        precio: 79.99,
        stock: 300,
        calificacion: 4.0,
        enOferta: true,
        garantiaMeses: 12
    },
    {
        nombre: "Monitor 4K 27\"",
        categoria: "Computadoras",
        marca: "VisionPlus",
        precio: 549.99,
        stock: 40,
        calificacion: 4.7,
        enOferta: false,
        garantiaMeses: 36
    },
    {
        nombre: "Teclado Mecánico RGB",
        categoria: "Periféricos",
        marca: "TechBrand",
        precio: 129.99,
        stock: 85,
        calificacion: 4.3,
        enOferta: false,
        garantiaMeses: 12
    },
    {
        nombre: "Mouse Inalámbrico",
        categoria: "Periféricos",
        marca: "SmartCo",
        precio: 39.99,
        stock: 200,
        calificacion: 3.9,
        enOferta: true,
        garantiaMeses: 12
    },
    {
        nombre: "Tablet Pro 11\"",
        categoria: "Telefonos",
        marca: "TechBrand",
        precio: 699.99,
        stock: 60,
        calificacion: 4.6,
        enOferta: false,
        garantiaMeses: 12
    },
    {
        nombre: "Webcam Full HD",
        categoria: "Periféricos",
        marca: "VisionPlus",
        precio: 89.99,
        stock: 150,
        calificacion: 4.1,
        enOferta: true,
        garantiaMeses: 12
    },
    {
        nombre: "SSD NVMe 1TB",
        categoria: "Almacenamiento",
        marca: "DataSpeed",
        precio: 99.99,
        stock: 500,
        calificacion: 4.9,
        enOferta: false,
        garantiaMeses: 60
    },
    {
        nombre: "Disco Duro Externo 2TB",
        categoria: "Almacenamiento",
        marca: "DataSpeed",
        precio: 74.99,
        stock: 180,
        calificacion: 4.2,
        enOferta: true,
        garantiaMeses: 24
    },
    {
        nombre: "Impresora Láser",
        categoria: "Oficina",
        marca: "PrintMaster",
        precio: 349.99,
        stock: 15,
        calificacion: 3.7,
        enOferta: false,
        garantiaMeses: 12
    },
    {
        nombre: "Router WiFi 6",
        categoria: "Redes",
        marca: "NetPro",
        precio: 189.99,
        stock: 75,
        calificacion: 4.4,
        enOferta: false,
        garantiaMeses: 24
    }
]);

// ============================================================
// $eq — Igual a (Equal)
// Sintaxis: { campo: { $eq: valor } }  ó  { campo: valor }
// ============================================================

use('tienda_online');

// Caso de uso: buscar todos los productos de una marca específica
db.productos.find(
    { marca: { $eq: "TechBrand" } }
);

// Caso de uso: buscar productos cuya garantía sea exactamente 12 meses
db.productos.find(
    { garantiaMeses: { $eq: 12 } }
);

// ============================================================
// $ne — No igual a (Not Equal)
// Sintaxis: { campo: { $ne: valor } }
// ============================================================

use('tienda_online');

// Caso de uso: listar todos los productos que NO están en oferta
db.productos.find(
    { enOferta: { $ne: true } }
);

// Caso de uso: productos que no pertenecen a la categoría "Periféricos"
db.productos.find(
    { categoria: { $ne: "Periféricos" } }
);

// ============================================================
// $gt — Mayor que (Greater Than)
// Sintaxis: { campo: { $gt: valor } }
// ============================================================

use('tienda_online');

// Caso de uso: productos con precio mayor a $200 (gama media-alta)
db.productos.find(
    { precio: { $gt: 200 } }
);

// Caso de uso: productos con calificación mayor a 4.5 (los mejor valorados)
db.productos.find(
    { calificacion: { $gt: 4.5 } }
);

// ============================================================
// $gte — Mayor o igual que (Greater Than or Equal)
// Sintaxis: { campo: { $gte: valor } }
// ============================================================

use('tienda_online');

// Caso de uso: productos con stock mínimo de 100 unidades (buena disponibilidad)
db.productos.find(
    { stock: { $gte: 100 } }
);

// Caso de uso: productos con calificación de 4.0 o más (aceptables y superiores)
db.productos.find(
    { calificacion: { $gte: 4.0 } }
);

// ============================================================
// $lt — Menor que (Less Than)
// Sintaxis: { campo: { $lt: valor } }
// ============================================================

use('tienda_online');

// Caso de uso: productos económicos con precio menor a $100
db.productos.find(
    { precio: { $lt: 100 } }
);

// Caso de uso: productos con bajo stock (menos de 30 unidades) — requieren reabastecimiento
db.productos.find(
    { stock: { $lt: 30 } }
);

// ============================================================
// $lte — Menor o igual que (Less Than or Equal)
// Sintaxis: { campo: { $lte: valor } }
// ============================================================

use('tienda_online');

// Caso de uso: productos con precio hasta $150 (rango de entrada)
db.productos.find(
    { precio: { $lte: 150 } }
);

// Caso de uso: productos con garantía de un año o menos (máximo 12 meses)
db.productos.find(
    { garantiaMeses: { $lte: 12 } }
);

// ============================================================
// $in — Valor dentro de un array de opciones (In)
// Sintaxis: { campo: { $in: [valor1, valor2, ...] } }
// ============================================================

use('tienda_online');

// Caso de uso: buscar productos de categorías específicas en una sola consulta
db.productos.find(
    { categoria: { $in: ["Audio", "Telefonos", "Computadoras"] } }
);

// Caso de uso: buscar productos de varias marcas a la vez
db.productos.find(
    { marca: { $in: ["TechBrand", "SmartCo"] } }
);

// Caso de uso: buscar productos con garantía de 12, 24 o 60 meses
db.productos.find(
    { garantiaMeses: { $in: [12, 24, 60] } }
);

// ============================================================
// COMBINANDO OPERADORES — Casos de uso reales
// ============================================================

use('tienda_online');

// Caso 1: Productos en oferta con precio entre $50 y $200
//         → enOferta es true  Y  precio >= 50  Y  precio <= 200
db.productos.find({
    enOferta: { $eq: true },
    precio:   { $gte: 50, $lte: 200 }
});

// Caso 2: Productos bien valorados (>= 4.5) que NO sean de la marca "DataSpeed"
db.productos.find({
    calificacion: { $gte: 4.5 },
    marca:        { $ne: "DataSpeed" }
});

// Caso 3: Resumen de precios — mostrar solo nombre, precio y categoría
//         de productos con precio menor a $500, ordenados de menor a mayor
db.productos.find(
    { precio: { $lt: 500 } },
    { nombre: 1, precio: 1, categoria: 1, _id: 0 }
).sort({ precio: 1 });
