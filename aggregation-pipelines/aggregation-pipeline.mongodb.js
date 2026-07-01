// ============================================================
// AGGREGATION PIPELINE EN MONGODB
// Base de datos  : ventas_empresa
// Colecciones    : pedidos, vendedores
// ============================================================
// Etapas cubiertas:
//   $match   → filtra documentos (equivale a un WHERE en SQL)
//   $group   → agrupa y calcula acumulados ($sum, $avg, $count)
//   $sort    → ordena los resultados (equivale a ORDER BY)
//   $project → da forma al documento de salida / crea campos calculados
//   $limit   → limita el número de documentos de salida
//   $unwind  → descompone un array en documentos individuales
//   $lookup  → une datos de otra colección (equivale a un JOIN)
// ============================================================
// PROGRESIÓN DIDÁCTICA:
//   Nivel 1 — Etapas individuales:   entender cada etapa por separado
//   Nivel 2 — Combinaciones simples: 2 etapas encadenadas
//   Nivel 3 — Pipelines completos:   4-5 etapas para responder
//             preguntas de negocio reales
// ============================================================
// PREREQUISITO: ejecutar dbcoleccion-ejemplo.mongodb.js primero
// ============================================================

// ============================================================
// NIVEL 1 — ETAPAS INDIVIDUALES
// ============================================================
// Objetivo: entender qué hace cada etapa por separado
// antes de combinarlas en un pipeline real.
// ============================================================

// ─────────────────────────────────────────────────────────────
// ETAPA $match — Filtrar documentos
// ─────────────────────────────────────────────────────────────
// $match es como un filtro de entrada al pipeline.
// Solo dejan pasar los documentos que cumplen la condición.
// Es equivalente al WHERE en SQL.
//
// BUENA PRÁCTICA: colocar $match lo más temprano posible
// para reducir el volumen de datos que procesan las etapas
// siguientes y aprovechar los índices existentes.
// ─────────────────────────────────────────────────────────────

use('ventas_empresa');
// Caso de uso: ver solo los pedidos ya entregados en la región Norte
db.pedidos.aggregate([
    {
        $match: {
            estado: "entregado",
            region: "Norte"
        }
    }
]);

use('ventas_empresa');
// Caso de uso: pedidos con descuento mayor al 5%
db.pedidos.aggregate([
    {
        $match: {
            descuentoAplicado: { $gt: 5 }
        }
    }
]);

// ─────────────────────────────────────────────────────────────
// ETAPA $group — Agrupar y calcular
// ─────────────────────────────────────────────────────────────
// $group reúne documentos bajo un criterio común (_id) y
// aplica acumuladores sobre los grupos resultantes.
//
// Acumuladores más usados:
//   $sum: "$campo"  → suma los valores del campo
//   $sum: 1         → cuenta el número de documentos
//   $avg: "$campo"  → promedio de los valores
//   $min / $max     → valor mínimo / máximo del grupo
//
// IMPORTANTE: el campo _id define el criterio de agrupación.
// Si _id es null, se agrupa el total de la colección.
// ─────────────────────────────────────────────────────────────

use('ventas_empresa');
// Caso de uso: total de ventas y número de pedidos por región
db.pedidos.aggregate([
    {
        $group: {
            _id:            "$region",          // agrupar por región
            totalVentas:    { $sum: "$totalVenta" },
            numeroPedidos:  { $sum: 1 },        // contar documentos del grupo
            promedioVenta:  { $avg: "$totalVenta" },
            ventaMaxima:    { $max: "$totalVenta" },
            ventaMinima:    { $min: "$totalVenta" }
        }
    }
]);

use('ventas_empresa');
// Caso de uso: total de ventas por método de pago (toda la empresa)
db.pedidos.aggregate([
    {
        $group: {
            _id:           "$metodoPago",
            totalRecaudado: { $sum: "$totalVenta" },
            cantidadUsos:   { $sum: 1 }
        }
    }
]);

// ─────────────────────────────────────────────────────────────
// ETAPA $project — Dar forma al documento de salida
// ─────────────────────────────────────────────────────────────
// $project selecciona qué campos incluir (1) o excluir (0)
// en el resultado, y permite crear campos calculados con
// operadores de expresión ($multiply, $subtract, $concat...).
//
// Es equivalente al SELECT en SQL.
// ─────────────────────────────────────────────────────────────

use('ventas_empresa');
// Caso de uso: mostrar pedido con el monto de descuento calculado
db.pedidos.aggregate([
    {
        $project: {
            _id:        0,                              // excluir el _id automático
            pedidoId:   1,                              // incluir campo
            region:     1,
            totalVenta: 1,
            montoDescuento: {
                $multiply: [
                    "$totalVenta",
                    { $divide: ["$descuentoAplicado", 100] }
                ]
            },
            totalFinal: {
                $subtract: [
                    "$totalVenta",
                    { $multiply: [
                        "$totalVenta",
                        { $divide: ["$descuentoAplicado", 100] }
                    ]}
                ]
            }
        }
    }
]);

// ─────────────────────────────────────────────────────────────
// ETAPA $sort — Ordenar resultados
// ─────────────────────────────────────────────────────────────
// $sort ordena los documentos del pipeline.
//   1  → ascendente  (menor a mayor, A → Z)
//  -1  → descendente (mayor a menor, Z → A)
//
// Equivale al ORDER BY en SQL.
// ─────────────────────────────────────────────────────────────

use('ventas_empresa');
// Caso de uso: listar los 5 pedidos de mayor a menor valor
db.pedidos.aggregate([
    {
        $sort: { totalVenta: -1 }
    },
    {
        $limit: 5
    }
]);

// ─────────────────────────────────────────────────────────────
// ETAPA $unwind — Descomponer un array
// ─────────────────────────────────────────────────────────────
// $unwind toma un campo que contiene un array y genera
// un documento separado por cada elemento del array.
//
// Ejemplo: un pedido con 3 productos → genera 3 documentos,
// uno por cada producto, pero con todos los demás campos
// del pedido repetidos.
//
// NOTA: el número de documentos aumenta considerablemente.
// Con 32 pedidos de ~2.5 productos promedio, $unwind produce
// alrededor de 80 documentos. Esto es normal e intencional.
// ─────────────────────────────────────────────────────────────

use('ventas_empresa');
// Caso de uso: ver cada línea de producto como documento independiente
db.pedidos.aggregate([
    {
        $unwind: "$productos"   // descomponer el array "productos"
    },
    {
        $project: {
            _id:       0,
            pedidoId:  1,
            region:    1,
            "productos.nombre":    1,
            "productos.categoria": 1,
            "productos.cantidad":  1
        }
    }
]);

// ============================================================
// NIVEL 2 — COMBINACIONES SIMPLES
// ============================================================
// Objetivo: encadenar 2 etapas para responder preguntas
// de negocio más específicas.
// ============================================================

// ─────────────────────────────────────────────────────────────
// $match + $group
// ─────────────────────────────────────────────────────────────

use('ventas_empresa');
// Caso de uso: ventas por región considerando SOLO pedidos entregados
// (excluimos procesando, pendiente y cancelado del cálculo)
db.pedidos.aggregate([
    // Etapa 1: filtrar solo pedidos entregados
    {
        $match: { estado: "entregado" }
    },
    // Etapa 2: agrupar y sumar por región
    {
        $group: {
            _id:           "$region",
            totalVentas:   { $sum: "$totalVenta" },
            totalPedidos:  { $sum: 1 }
        }
    }
]);

// ─────────────────────────────────────────────────────────────
// $group + $sort
// ─────────────────────────────────────────────────────────────

use('ventas_empresa');
// Caso de uso: ranking de vendedores de mayor a menor
// según su total de ventas acumulado
db.pedidos.aggregate([
    // Etapa 1: sumar ventas por vendedor
    {
        $group: {
            _id:          "$vendedor.nombre",   // acceso a campo anidado con punto
            totalVentas:  { $sum: "$totalVenta" },
            totalPedidos: { $sum: 1 }
        }
    },
    // Etapa 2: ordenar de mayor a menor
    {
        $sort: { totalVentas: -1 }
    }
]);

// ─────────────────────────────────────────────────────────────
// $unwind + $group
// ─────────────────────────────────────────────────────────────

use('ventas_empresa');
// Caso de uso: ¿cuántas unidades totales se vendieron
// por categoría de producto?
db.pedidos.aggregate([
    // Etapa 1: expandir cada producto como documento individual
    {
        $unwind: "$productos"
    },
    // Etapa 2: sumar cantidades agrupadas por categoría
    {
        $group: {
            _id:              "$productos.categoria",
            unidadesVendidas: { $sum: "$productos.cantidad" },
            productosDist:    { $sum: 1 }
        }
    }
]);

// ============================================================
// NIVEL 3 — PIPELINES COMPLETOS
// ============================================================
// Objetivo: combinar 4-5 etapas para responder preguntas
// reales de análisis de negocio.
// ============================================================

// ─────────────────────────────────────────────────────────────
// PIPELINE COMPLETO 1
// Pregunta: ¿Cuáles son las 3 regiones más rentables?
// Etapas: $match → $group → $sort → $limit → $project
// ─────────────────────────────────────────────────────────────

use('ventas_empresa');
// Caso de uso: identificar las 3 regiones con mayor facturación
// para concentrar los recursos del equipo de ventas.
db.pedidos.aggregate([
    // Etapa 1: considerar solo pedidos ya cobrados (entregados)
    {
        $match: { estado: "entregado" }
    },
    // Etapa 2: acumular ventas por región
    {
        $group: {
            _id:           "$region",
            totalVentas:   { $sum: "$totalVenta" },
            totalPedidos:  { $sum: 1 },
            promedioVenta: { $avg: "$totalVenta" }
        }
    },
    // Etapa 3: ordenar de mayor a menor facturación
    {
        $sort: { totalVentas: -1 }
    },
    // Etapa 4: tomar solo el top 3
    {
        $limit: 3
    },
    // Etapa 5: dar formato de salida limpio
    //   - _id:0 oculta el _id autogenerado de MongoDB
    //   - region: "$_id" renombra el campo de agrupación
    //     (después de $group el criterio vive siempre en "_id")
    //   - $round redondea el promedio a 2 decimales
    {
        $project: {
            _id:          0,
            region:       "$_id",
            totalVentas:  1,
            totalPedidos: 1,
            promedioVenta: { $round: ["$promedioVenta", 2] }
        }
    }
]);

// ─────────────────────────────────────────────────────────────
// PIPELINE COMPLETO 2
// Pregunta: ¿Qué categoría de producto tiene mayor volumen
//           de unidades vendidas en pedidos entregados?
// Etapas: $match → $unwind → $group → $sort
// ─────────────────────────────────────────────────────────────

use('ventas_empresa');
// Caso de uso: determinar qué categorías de producto impulsan
// más el volumen de unidades para priorizar el inventario.
db.pedidos.aggregate([
    // Etapa 1: solo pedidos entregados (excluir cancelados y en tránsito)
    {
        $match: { estado: "entregado" }
    },
    // Etapa 2: expandir el array productos para operar sobre cada línea
    {
        $unwind: "$productos"
    },
    // Etapa 3: sumar unidades y calcular ingresos por categoría
    {
        $group: {
            _id:              "$productos.categoria",
            unidadesVendidas: { $sum: "$productos.cantidad" },
            numeroPedidos:    { $sum: 1 },
            ingresoTotal:     {
                $sum: {
                    $multiply: ["$productos.precioUnitario", "$productos.cantidad"]
                }
            }
        }
    },
    // Etapa 4: ordenar por unidades de mayor a menor
    {
        $sort: { unidadesVendidas: -1 }
    }
]);

// ─────────────────────────────────────────────────────────────
// PIPELINE COMPLETO 3
// Pregunta: Para los 5 pedidos de mayor valor, ¿cuál es
//           la meta mensual del vendedor que los cerró?
// Etapas: $sort → $limit → $lookup → $project
// ─────────────────────────────────────────────────────────────

use('ventas_empresa');
// Caso de uso: reconocer a los vendedores de alto rendimiento
// y ver si sus pedidos top superan su propia meta mensual.
//
// $lookup funciona como un JOIN: une documentos de "pedidos"
// con documentos de "vendedores" usando el campo vendedor.id
// (colección local) y vendedorId (colección foránea).
db.pedidos.aggregate([
    // Etapa 1: ordenar por valor de mayor a menor
    {
        $sort: { totalVenta: -1 }
    },
    // Etapa 2: tomar solo los 5 pedidos más grandes
    {
        $limit: 5
    },
    // Etapa 3: unir con la colección "vendedores"
    {
        $lookup: {
            from:         "vendedores",  // colección a unir
            localField:   "vendedor.id", // campo en "pedidos" (con notación punto)
            foreignField: "vendedorId",  // campo en "vendedores"
            as:           "infoVendedor" // nombre del array de resultado
        }
    },
    // Etapa 4: dar forma al resultado final
    //   $arrayElemAt extrae el primer (y único) elemento del array
    //   que genera $lookup, para evitar mostrar un array de 1 elemento
    {
        $project: {
            _id:          0,
            pedidoId:     1,
            region:       1,
            totalVenta:   1,
            "vendedor.nombre": 1,
            metaMensual: { $arrayElemAt: ["$infoVendedor.metaMensual", 0] },
            superaMeta: {
                $gt: [
                    "$totalVenta",
                    { $arrayElemAt: ["$infoVendedor.metaMensual", 0] }
                ]
            }
        }
    }
]);
