// ============================================================
// DATOS DE EJEMPLO: SISTEMA DE VENTAS EMPRESARIALES
// Base de datos  : ventas_empresa
// Colecciones    : vendedores (8 docs), pedidos (32 docs)
// ============================================================
// Este archivo crea los datos que se usarán en
// aggregation-pipeline.mongodb.js para practicar las
// etapas del Aggregation Pipeline de MongoDB.
//
// Escenario: empresa distribuidora de tecnología con ventas
// en cuatro regiones del país durante el primer trimestre 2025.
// ============================================================

use('ventas_empresa');

// ========================================
// COLECCIÓN: vendedores
// ========================================
// Catálogo de los 8 vendedores de la empresa.
// Se usará en la etapa $lookup para enriquecer pedidos
// con datos del vendedor (meta mensual, zona asignada).
// ========================================

use('ventas_empresa');

db.createCollection('vendedores');
db.vendedores.deleteMany({});

db.vendedores.insertMany([
    {
        vendedorId:   "V-001",          // string  — clave para el $lookup
        nombre:       "Carlos Mendoza",
        zona:         "Norte",
        metaMensual:  150000,           // number  — meta de ventas en MXN
        activo:       true              // boolean
    },
    {
        vendedorId:   "V-002",
        nombre:       "Laura Gómez",
        zona:         "Norte",
        metaMensual:  120000,
        activo:       true
    },
    {
        vendedorId:   "V-003",
        nombre:       "Roberto Sánchez",
        zona:         "Sur",
        metaMensual:  130000,
        activo:       true
    },
    {
        vendedorId:   "V-004",
        nombre:       "María Torres",
        zona:         "Sur",
        metaMensual:  110000,
        activo:       true
    },
    {
        vendedorId:   "V-005",
        nombre:       "Alejandro Ruiz",
        zona:         "Centro",
        metaMensual:  160000,
        activo:       true
    },
    {
        vendedorId:   "V-006",
        nombre:       "Patricia Flores",
        zona:         "Centro",
        metaMensual:  140000,
        activo:       true
    },
    {
        vendedorId:   "V-007",
        nombre:       "Eduardo Castillo",
        zona:         "Occidente",
        metaMensual:  125000,
        activo:       true
    },
    {
        vendedorId:   "V-008",
        nombre:       "Sofía Morales",
        zona:         "Occidente",
        metaMensual:  135000,
        activo:       false             // vendedora inactiva
    }
]);

// ========================================
// COLECCIÓN: pedidos
// ========================================
// 32 pedidos distribuidos en 4 regiones (8 por región).
// Cada pedido tiene un array "productos" con 2-3 líneas
// de detalle — necesario para la etapa $unwind.
//
// Distribución de estados:
//   entregado  → 24 pedidos
//   procesando →  4 pedidos
//   pendiente  →  2 pedidos
//   cancelado  →  2 pedidos
//
// Campos clave para los pipelines:
//   region        → campo de agrupación ($group)
//   estado        → campo de filtrado ($match)
//   totalVenta    → campo numérico ($sum, $avg)
//   productos     → array de objetos ($unwind)
//   vendedor.id   → clave foránea ($lookup)
// ========================================

db.createCollection('pedidos');
db.pedidos.deleteMany({});

db.pedidos.insertMany([

    // ─── REGIÓN NORTE ─────────────────────────────────────────
    {
        pedidoId:          "P-001",
        fechaVenta:        new Date("2025-01-15"),
        region:            "Norte",
        vendedor:          { nombre: "Carlos Mendoza",  id: "V-001" },
        cliente:           { nombre: "Grupo Alfa S.A.", tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial", categoria: "Electrónica", precioUnitario: 14500, cantidad: 2 },
            { nombre: "Mouse Inalámbrico",  categoria: "Accesorios",  precioUnitario: 350,   cantidad: 4 }
        ],
        totalVenta:        28200,       // number — monto final en MXN
        descuentoAplicado: 5,           // number — porcentaje de descuento
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-002",
        fechaVenta:        new Date("2025-01-28"),
        region:            "Norte",
        vendedor:          { nombre: "Laura Gómez",     id: "V-002" },
        cliente:           { nombre: "Papelería López", tipo: "minorista" },
        estado:            "entregado",
        productos: [
            { nombre: "Teclado Mecánico",  categoria: "Accesorios", precioUnitario: 1200, cantidad: 3 },
            { nombre: "Mouse Inalámbrico", categoria: "Accesorios", precioUnitario: 350,  cantidad: 5 },
            { nombre: "Headset USB",       categoria: "Accesorios", precioUnitario: 780,  cantidad: 2 }
        ],
        totalVenta:        6200,
        descuentoAplicado: 10,
        metodoPago:        "tarjeta"
    },
    {
        pedidoId:          "P-003",
        fechaVenta:        new Date("2025-02-10"),
        region:            "Norte",
        vendedor:          { nombre: "Carlos Mendoza",  id: "V-001" },
        cliente:           { nombre: "Constructora BM", tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial", categoria: "Electrónica", precioUnitario: 14500, cantidad: 3 },
            { nombre: "Monitor 27\"",       categoria: "Electrónica", precioUnitario: 5800,  cantidad: 2 }
        ],
        totalVenta:        50700,
        descuentoAplicado: 8,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-004",
        fechaVenta:        new Date("2025-02-20"),
        region:            "Norte",
        vendedor:          { nombre: "Laura Gómez",     id: "V-002" },
        cliente:           { nombre: "Ferretería Cruz", tipo: "minorista" },
        estado:            "procesando",
        productos: [
            { nombre: "Licencia Office 365",   categoria: "Software", precioUnitario: 3200, cantidad: 1 },
            { nombre: "Antivirus Corporativo", categoria: "Software", precioUnitario: 1800, cantidad: 2 }
        ],
        totalVenta:        6800,
        descuentoAplicado: 0,
        metodoPago:        "efectivo"
    },
    {
        pedidoId:          "P-005",
        fechaVenta:        new Date("2025-03-05"),
        region:            "Norte",
        vendedor:          { nombre: "Carlos Mendoza",  id: "V-001" },
        cliente:           { nombre: "Inmobiliaria HP", tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Monitor 27\"",      categoria: "Electrónica", precioUnitario: 5800, cantidad: 2 },
            { nombre: "Teclado Mecánico",  categoria: "Accesorios",  precioUnitario: 1200, cantidad: 2 },
            { nombre: "Mouse Inalámbrico", categoria: "Accesorios",  precioUnitario: 350,  cantidad: 4 }
        ],
        totalVenta:        14600,
        descuentoAplicado: 5,
        metodoPago:        "tarjeta"
    },
    {
        pedidoId:          "P-006",
        fechaVenta:        new Date("2025-03-18"),
        region:            "Norte",
        vendedor:          { nombre: "Laura Gómez",     id: "V-002" },
        cliente:           { nombre: "Clínica Salud+",  tipo: "minorista" },
        estado:            "entregado",
        productos: [
            { nombre: "Silla Ergonómica", categoria: "Mobiliario", precioUnitario: 4500, cantidad: 3 },
            { nombre: "Teclado Mecánico", categoria: "Accesorios", precioUnitario: 1200, cantidad: 3 }
        ],
        totalVenta:        14500,
        descuentoAplicado: 15,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-007",
        fechaVenta:        new Date("2025-04-08"),
        region:            "Norte",
        vendedor:          { nombre: "Carlos Mendoza",  id: "V-001" },
        cliente:           { nombre: "Banco Regional",  tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial", categoria: "Electrónica", precioUnitario: 14500, cantidad: 4 },
            { nombre: "Monitor 27\"",       categoria: "Electrónica", precioUnitario: 5800,  cantidad: 3 },
            { nombre: "Switch 24 Puertos",  categoria: "Redes",       precioUnitario: 8900,  cantidad: 1 }
        ],
        totalVenta:        81800,
        descuentoAplicado: 3,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-008",
        fechaVenta:        new Date("2025-04-25"),
        region:            "Norte",
        vendedor:          { nombre: "Laura Gómez",     id: "V-002" },
        cliente:           { nombre: "Tienda El Sol",   tipo: "minorista" },
        estado:            "pendiente",
        productos: [
            { nombre: "Mouse Inalámbrico", categoria: "Accesorios", precioUnitario: 350, cantidad: 5 },
            { nombre: "Headset USB",       categoria: "Accesorios", precioUnitario: 780, cantidad: 2 }
        ],
        totalVenta:        3300,
        descuentoAplicado: 0,
        metodoPago:        "efectivo"
    },

    // ─── REGIÓN SUR ───────────────────────────────────────────
    {
        pedidoId:          "P-009",
        fechaVenta:        new Date("2025-01-10"),
        region:            "Sur",
        vendedor:          { nombre: "Roberto Sánchez", id: "V-003" },
        cliente:           { nombre: "Exportadora RM",  tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial", categoria: "Electrónica", precioUnitario: 14500, cantidad: 1 },
            { nombre: "Monitor 27\"",       categoria: "Electrónica", precioUnitario: 5800,  cantidad: 2 }
        ],
        totalVenta:        24800,
        descuentoAplicado: 5,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-010",
        fechaVenta:        new Date("2025-01-22"),
        region:            "Sur",
        vendedor:          { nombre: "María Torres",    id: "V-004" },
        cliente:           { nombre: "Restaurante Mix", tipo: "minorista" },
        estado:            "entregado",
        productos: [
            { nombre: "Teclado Mecánico",  categoria: "Accesorios", precioUnitario: 1200, cantidad: 2 },
            { nombre: "Mouse Inalámbrico", categoria: "Accesorios", precioUnitario: 350,  cantidad: 6 },
            { nombre: "Headset USB",       categoria: "Accesorios", precioUnitario: 780,  cantidad: 1 }
        ],
        totalVenta:        4750,
        descuentoAplicado: 10,
        metodoPago:        "tarjeta"
    },
    {
        pedidoId:          "P-011",
        fechaVenta:        new Date("2025-02-14"),
        region:            "Sur",
        vendedor:          { nombre: "Roberto Sánchez", id: "V-003" },
        cliente:           { nombre: "Logística Sur",   tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial", categoria: "Electrónica", precioUnitario: 14500, cantidad: 2 },
            { nombre: "Switch 24 Puertos",  categoria: "Redes",       precioUnitario: 8900,  cantidad: 2 }
        ],
        totalVenta:        43100,
        descuentoAplicado: 8,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-012",
        fechaVenta:        new Date("2025-02-27"),
        region:            "Sur",
        vendedor:          { nombre: "María Torres",    id: "V-004" },
        cliente:           { nombre: "Despacho Arias",  tipo: "minorista" },
        estado:            "entregado",
        productos: [
            { nombre: "Silla Ergonómica",  categoria: "Mobiliario", precioUnitario: 4500, cantidad: 2 },
            { nombre: "Escritorio Ajust.", categoria: "Mobiliario", precioUnitario: 6800, cantidad: 1 }
        ],
        totalVenta:        15800,
        descuentoAplicado: 0,
        metodoPago:        "efectivo"
    },
    {
        pedidoId:          "P-013",
        fechaVenta:        new Date("2025-03-12"),
        region:            "Sur",
        vendedor:          { nombre: "Roberto Sánchez", id: "V-003" },
        cliente:           { nombre: "Aerolíneas MX",   tipo: "corporativo" },
        estado:            "procesando",
        productos: [
            { nombre: "Laptop Empresarial", categoria: "Electrónica", precioUnitario: 14500, cantidad: 2 },
            { nombre: "Router WiFi 6",      categoria: "Redes",       precioUnitario: 3600,  cantidad: 3 }
        ],
        totalVenta:        37800,
        descuentoAplicado: 5,
        metodoPago:        "tarjeta"
    },
    {
        pedidoId:          "P-014",
        fechaVenta:        new Date("2025-03-25"),
        region:            "Sur",
        vendedor:          { nombre: "María Torres",    id: "V-004" },
        cliente:           { nombre: "Hotel Vista Mar", tipo: "minorista" },
        estado:            "entregado",
        productos: [
            { nombre: "Cámara IP HD",  categoria: "Redes", precioUnitario: 2400, cantidad: 5 },
            { nombre: "Router WiFi 6", categoria: "Redes", precioUnitario: 3600, cantidad: 1 }
        ],
        totalVenta:        13700,
        descuentoAplicado: 12,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-015",
        fechaVenta:        new Date("2025-04-07"),
        region:            "Sur",
        vendedor:          { nombre: "Roberto Sánchez", id: "V-003" },
        cliente:           { nombre: "Grupo Cementos",  tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial", categoria: "Electrónica", precioUnitario: 14500, cantidad: 3 },
            { nombre: "Switch 24 Puertos",  categoria: "Redes",       precioUnitario: 8900,  cantidad: 2 }
        ],
        totalVenta:        59500,
        descuentoAplicado: 3,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-016",
        fechaVenta:        new Date("2025-04-18"),
        region:            "Sur",
        vendedor:          { nombre: "María Torres",    id: "V-004" },
        cliente:           { nombre: "Librería Ponce",  tipo: "minorista" },
        estado:            "cancelado",
        productos: [
            { nombre: "Mouse Inalámbrico", categoria: "Accesorios", precioUnitario: 350, cantidad: 8 }
        ],
        totalVenta:        2800,
        descuentoAplicado: 0,
        metodoPago:        "efectivo"
    },

    // ─── REGIÓN CENTRO ────────────────────────────────────────
    {
        pedidoId:          "P-017",
        fechaVenta:        new Date("2025-01-08"),
        region:            "Centro",
        vendedor:          { nombre: "Alejandro Ruiz",  id: "V-005" },
        cliente:           { nombre: "Gobierno CDMX",   tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial", categoria: "Electrónica", precioUnitario: 14500, cantidad: 4 },
            { nombre: "Monitor 27\"",       categoria: "Electrónica", precioUnitario: 5800,  cantidad: 4 },
            { nombre: "Switch 24 Puertos",  categoria: "Redes",       precioUnitario: 8900,  cantidad: 1 }
        ],
        totalVenta:        85600,
        descuentoAplicado: 5,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-018",
        fechaVenta:        new Date("2025-01-21"),
        region:            "Centro",
        vendedor:          { nombre: "Patricia Flores", id: "V-006" },
        cliente:           { nombre: "Cowork Central",  tipo: "minorista" },
        estado:            "entregado",
        productos: [
            { nombre: "Silla Ergonómica",  categoria: "Mobiliario", precioUnitario: 4500, cantidad: 3 },
            { nombre: "Escritorio Ajust.", categoria: "Mobiliario", precioUnitario: 6800, cantidad: 1 }
        ],
        totalVenta:        18300,
        descuentoAplicado: 10,
        metodoPago:        "tarjeta"
    },
    {
        pedidoId:          "P-019",
        fechaVenta:        new Date("2025-02-03"),
        region:            "Centro",
        vendedor:          { nombre: "Alejandro Ruiz",  id: "V-005" },
        cliente:           { nombre: "Fintech Nexo",    tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial",  categoria: "Electrónica", precioUnitario: 14500, cantidad: 2 },
            { nombre: "Licencia Office 365", categoria: "Software",    precioUnitario: 3200,  cantidad: 5 }
        ],
        totalVenta:        41400,
        descuentoAplicado: 8,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-020",
        fechaVenta:        new Date("2025-02-17"),
        region:            "Centro",
        vendedor:          { nombre: "Patricia Flores", id: "V-006" },
        cliente:           { nombre: "Estudio Diseño",  tipo: "minorista" },
        estado:            "procesando",
        productos: [
            { nombre: "Headset USB",       categoria: "Accesorios", precioUnitario: 780,  cantidad: 4 },
            { nombre: "Mouse Inalámbrico", categoria: "Accesorios", precioUnitario: 350,  cantidad: 6 },
            { nombre: "Teclado Mecánico",  categoria: "Accesorios", precioUnitario: 1200, cantidad: 2 }
        ],
        totalVenta:        7600,
        descuentoAplicado: 0,
        metodoPago:        "efectivo"
    },
    {
        pedidoId:          "P-021",
        fechaVenta:        new Date("2025-03-04"),
        region:            "Centro",
        vendedor:          { nombre: "Alejandro Ruiz",  id: "V-005" },
        cliente:           { nombre: "Televisa Grupo",  tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial", categoria: "Electrónica", precioUnitario: 14500, cantidad: 3 },
            { nombre: "Monitor 27\"",       categoria: "Electrónica", precioUnitario: 5800,  cantidad: 3 },
            { nombre: "Switch 24 Puertos",  categoria: "Redes",       precioUnitario: 8900,  cantidad: 2 }
        ],
        totalVenta:        74800,
        descuentoAplicado: 5,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-022",
        fechaVenta:        new Date("2025-03-19"),
        region:            "Centro",
        vendedor:          { nombre: "Patricia Flores", id: "V-006" },
        cliente:           { nombre: "Notaría Pérez",   tipo: "minorista" },
        estado:            "entregado",
        productos: [
            { nombre: "Escritorio Ajust.", categoria: "Mobiliario", precioUnitario: 6800, cantidad: 2 },
            { nombre: "Silla Ergonómica",  categoria: "Mobiliario", precioUnitario: 4500, cantidad: 2 },
            { nombre: "Teclado Mecánico",  categoria: "Accesorios", precioUnitario: 1200, cantidad: 4 }
        ],
        totalVenta:        23300,
        descuentoAplicado: 15,
        metodoPago:        "tarjeta"
    },
    {
        pedidoId:          "P-023",
        fechaVenta:        new Date("2025-04-02"),
        region:            "Centro",
        vendedor:          { nombre: "Alejandro Ruiz",  id: "V-005" },
        cliente:           { nombre: "Hospital Ángeles", tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial", categoria: "Electrónica", precioUnitario: 14500, cantidad: 2 },
            { nombre: "Router WiFi 6",      categoria: "Redes",       precioUnitario: 3600,  cantidad: 4 },
            { nombre: "Cámara IP HD",       categoria: "Redes",       precioUnitario: 2400,  cantidad: 3 }
        ],
        totalVenta:        49100,
        descuentoAplicado: 3,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-024",
        fechaVenta:        new Date("2025-04-16"),
        region:            "Centro",
        vendedor:          { nombre: "Patricia Flores", id: "V-006" },
        cliente:           { nombre: "Cafetería Arte",  tipo: "minorista" },
        estado:            "pendiente",
        productos: [
            { nombre: "Mouse Inalámbrico", categoria: "Accesorios", precioUnitario: 350, cantidad: 3 },
            { nombre: "Headset USB",       categoria: "Accesorios", precioUnitario: 780, cantidad: 1 }
        ],
        totalVenta:        1800,
        descuentoAplicado: 0,
        metodoPago:        "efectivo"
    },

    // ─── REGIÓN OCCIDENTE ─────────────────────────────────────
    {
        pedidoId:          "P-025",
        fechaVenta:        new Date("2025-01-12"),
        region:            "Occidente",
        vendedor:          { nombre: "Eduardo Castillo", id: "V-007" },
        cliente:           { nombre: "Tequilera Azul",   tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial", categoria: "Electrónica", precioUnitario: 14500, cantidad: 2 },
            { nombre: "Switch 24 Puertos",  categoria: "Redes",       precioUnitario: 8900,  cantidad: 1 }
        ],
        totalVenta:        36000,
        descuentoAplicado: 5,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-026",
        fechaVenta:        new Date("2025-01-24"),
        region:            "Occidente",
        vendedor:          { nombre: "Sofía Morales",    id: "V-008" },
        cliente:           { nombre: "Agencia de Viajes", tipo: "minorista" },
        estado:            "entregado",
        productos: [
            { nombre: "Silla Ergonómica",  categoria: "Mobiliario", precioUnitario: 4500, cantidad: 2 },
            { nombre: "Escritorio Ajust.", categoria: "Mobiliario", precioUnitario: 6800, cantidad: 1 }
        ],
        totalVenta:        14200,
        descuentoAplicado: 10,
        metodoPago:        "tarjeta"
    },
    {
        pedidoId:          "P-027",
        fechaVenta:        new Date("2025-02-06"),
        region:            "Occidente",
        vendedor:          { nombre: "Eduardo Castillo", id: "V-007" },
        cliente:           { nombre: "Cervecería GDL",   tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial",  categoria: "Electrónica", precioUnitario: 14500, cantidad: 1 },
            { nombre: "Monitor 27\"",        categoria: "Electrónica", precioUnitario: 5800,  cantidad: 2 },
            { nombre: "Licencia Office 365", categoria: "Software",    precioUnitario: 3200,  cantidad: 3 }
        ],
        totalVenta:        32800,
        descuentoAplicado: 8,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-028",
        fechaVenta:        new Date("2025-02-21"),
        region:            "Occidente",
        vendedor:          { nombre: "Sofía Morales",    id: "V-008" },
        cliente:           { nombre: "Consultora IQ",    tipo: "minorista" },
        estado:            "procesando",
        productos: [
            { nombre: "Antivirus Corporativo", categoria: "Software", precioUnitario: 1800, cantidad: 4 },
            { nombre: "Licencia Office 365",   categoria: "Software", precioUnitario: 3200, cantidad: 2 }
        ],
        totalVenta:        13600,
        descuentoAplicado: 0,
        metodoPago:        "efectivo"
    },
    {
        pedidoId:          "P-029",
        fechaVenta:        new Date("2025-03-10"),
        region:            "Occidente",
        vendedor:          { nombre: "Eduardo Castillo", id: "V-007" },
        cliente:           { nombre: "Bodega Comercial", tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial", categoria: "Electrónica", precioUnitario: 14500, cantidad: 2 },
            { nombre: "Router WiFi 6",      categoria: "Redes",       precioUnitario: 3600,  cantidad: 5 }
        ],
        totalVenta:        44700,
        descuentoAplicado: 5,
        metodoPago:        "tarjeta"
    },
    {
        pedidoId:          "P-030",
        fechaVenta:        new Date("2025-03-22"),
        region:            "Occidente",
        vendedor:          { nombre: "Sofía Morales",    id: "V-008" },
        cliente:           { nombre: "Centro Médico",    tipo: "minorista" },
        estado:            "entregado",
        productos: [
            { nombre: "Escritorio Ajust.", categoria: "Mobiliario",  precioUnitario: 6800, cantidad: 3 },
            { nombre: "Silla Ergonómica",  categoria: "Mobiliario",  precioUnitario: 4500, cantidad: 2 },
            { nombre: "Monitor 27\"",      categoria: "Electrónica", precioUnitario: 5800, cantidad: 1 }
        ],
        totalVenta:        31000,
        descuentoAplicado: 12,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-031",
        fechaVenta:        new Date("2025-04-04"),
        region:            "Occidente",
        vendedor:          { nombre: "Eduardo Castillo", id: "V-007" },
        cliente:           { nombre: "Seguridad Total",  tipo: "corporativo" },
        estado:            "entregado",
        productos: [
            { nombre: "Laptop Empresarial", categoria: "Electrónica", precioUnitario: 14500, cantidad: 3 },
            { nombre: "Cámara IP HD",       categoria: "Redes",       precioUnitario: 2400,  cantidad: 6 },
            { nombre: "Switch 24 Puertos",  categoria: "Redes",       precioUnitario: 8900,  cantidad: 1 }
        ],
        totalVenta:        64800,
        descuentoAplicado: 3,
        metodoPago:        "transferencia"
    },
    {
        pedidoId:          "P-032",
        fechaVenta:        new Date("2025-04-19"),
        region:            "Occidente",
        vendedor:          { nombre: "Sofía Morales",    id: "V-008" },
        cliente:           { nombre: "Floristería Luna", tipo: "minorista" },
        estado:            "cancelado",
        productos: [
            { nombre: "Mouse Inalámbrico", categoria: "Accesorios", precioUnitario: 350,  cantidad: 5 },
            { nombre: "Teclado Mecánico",  categoria: "Accesorios", precioUnitario: 1200, cantidad: 2 }
        ],
        totalVenta:        4200,
        descuentoAplicado: 0,
        metodoPago:        "efectivo"
    }

]);

// ========================================
// VERIFICACIÓN RÁPIDA
// ========================================
// Ejecuta estas consultas para confirmar que los datos
// se insertaron correctamente antes de continuar con
// aggregation-pipeline.mongodb.js
// ========================================

use('ventas_empresa');

// Conteo total de documentos en cada colección
db.pedidos.countDocuments();      // debe mostrar: 32
db.vendedores.countDocuments();   // debe mostrar: 8

// Vista rápida de pedidos (id, región, estado, total)
db.pedidos.find(
    {},
    { _id: 0, pedidoId: 1, region: 1, estado: 1, totalVenta: 1 }
).sort({ pedidoId: 1 });
