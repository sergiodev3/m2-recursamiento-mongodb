// ============================================================
// OPERADORES LÓGICOS EN MONGODB
// Base de datos : tienda_online
// Colección     : productos
// ============================================================
// Operadores cubiertos:
//   $and  → todas las condiciones deben cumplirse
//   $or   → al menos una condición debe cumplirse
//   $nor  → ninguna condición debe cumplirse
//   $not  → la condición NO debe cumplirse
// ============================================================

// 1) Seleccionar / crear la base de datos
use('tienda_online_electronica');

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
// $and — Todas las condiciones deben cumplirse
// Sintaxis: { $and: [ { condicion1 }, { condicion2 }, ... ] }
// Nota: cuando se aplica sobre campos distintos, la forma
// implícita { campo1: val1, campo2: val2 } es equivalente.
// ============================================================

use('tienda_online_electronica');

// Caso de uso: productos en oferta Y con calificación mayor o igual a 4.0
//             → solo los que cumplen AMBAS condiciones al mismo tiempo
db.productos.find({
    $and: [
        { enOferta: true },
        { calificacion: { $gte: 4.0 } }
    ]
});

// Caso de uso: productos de la categoría "Computadoras" Y precio menor a $600
//             → útil para filtrar equipos asequibles dentro de una categoría
db.productos.find({
    $and: [
        { categoria: "Computadoras" },
        { precio: { $lt: 600 } }
    ]
});

// Caso de uso: productos con stock bajo (< 50) Y que NO estén en oferta
//             → detectar artículos escasos que aún no han sido promovidos
db.productos.find({
    $and: [
        { stock: { $lt: 50 } },
        { enOferta: false }
    ]
});

// ============================================================
// $or — Al menos una condición debe cumplirse
// Sintaxis: { $or: [ { condicion1 }, { condicion2 }, ... ] }
// ============================================================

use('tienda_online_electronica');

// Caso de uso: productos muy económicos (< $50) O muy bien valorados (> 4.7)
//             → para una sección "destacados" con criterios distintos
db.productos.find({
    $or: [
        { precio: { $lt: 50 } },
        { calificacion: { $gt: 4.7 } }
    ]
});

// Caso de uso: productos de las marcas "TechBrand" O "DataSpeed"
//             → ver catálogo de dos proveedores en una sola consulta
db.productos.find({
    $or: [
        { marca: "TechBrand" },
        { marca: "DataSpeed" }
    ]
});

// Caso de uso: productos en oferta O con garantía extendida (>= 36 meses)
//             → para una sección de "mejores propuestas de valor"
db.productos.find({
    $or: [
        { enOferta: true },
        { garantiaMeses: { $gte: 36 } }
    ]
});

// ============================================================
// $nor — Ninguna de las condiciones debe cumplirse
// Sintaxis: { $nor: [ { condicion1 }, { condicion2 }, ... ] }
// ============================================================

use('tienda_online_electronica');

// Caso de uso: productos que NO están en oferta NI son de la marca "SmartCo"
//             → precio de lista de marcas alternativas
db.productos.find({
    $nor: [
        { enOferta: true },
        { marca: "SmartCo" }
    ]
});

// Caso de uso: productos que NO son de categoría "Periféricos" NI tienen precio > $500
//             → artículos accesibles fuera de la categoría de accesorios
db.productos.find({
    $nor: [
        { categoria: "Periféricos" },
        { precio: { $gt: 500 } }
    ]
});

// Caso de uso: productos que NO tienen baja calificación (< 4.0) NI bajo stock (< 30)
//             → catálogo "seguro": bien valorados y con disponibilidad aceptable
db.productos.find({
    $nor: [
        { calificacion: { $lt: 4.0 } },
        { stock: { $lt: 30 } }
    ]
});

// ============================================================
// $not — La condición NO debe cumplirse
// Sintaxis: { campo: { $not: { operador: valor } } }
// Nota: $not envuelve a otro operador, no es un operador
//       de nivel superior como $and / $or / $nor.
// ============================================================

use('tienda_online_electronica');

// Caso de uso: productos cuyo precio NO sea mayor a $200
//             → equivale a precio <= 200, pero $not lo hace explícito
db.productos.find({
    precio: { $not: { $gt: 200 } }
});

// Caso de uso: productos cuya calificación NO sea menor a 4.0
//             → solo los aceptables o superiores
db.productos.find({
    calificacion: { $not: { $lt: 4.0 } }
});

// Caso de uso: productos cuya marca NO sea "PrintMaster"
//             → excluir una marca específica sin usar $ne directamente
db.productos.find({
    marca: { $not: { $eq: "PrintMaster" } }
});

// ============================================================
// COMBINANDO OPERADORES LÓGICOS — Casos de uso avanzados
// ============================================================

use('tienda_online_electronica');

// Caso 1: ($and + $or) Productos de la categoría "Computadoras" O "Telefonos"
//         Y que además tengan calificación >= 4.5
//         → los mejores dispositivos de las categorías principales
db.productos.find({
    $and: [
        { $or: [ { categoria: "Computadoras" }, { categoria: "Telefonos" } ] },
        { calificacion: { $gte: 4.5 } }
    ]
});

// Caso 2: ($or + $not) Productos en oferta O cuyo stock NO sea menor a 100
//         → artículos promocionados o con amplia disponibilidad
db.productos.find({
    $or: [
        { enOferta: true },
        { stock: { $not: { $lt: 100 } } }
    ]
});

// Caso 3: ($nor) Resumen de productos fuera de las categorías de almacenamiento
//         y oficina, mostrando solo nombre, precio y categoría, ordenados por precio
db.productos.find(
    {
        $nor: [
            { categoria: "Almacenamiento" },
            { categoria: "Oficina" }
        ]
    },
    { nombre: 1, precio: 1, categoria: 1, _id: 0 }
).sort({ precio: 1 });
