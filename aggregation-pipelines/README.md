# Aggregation Pipelines en MongoDB

## ¿Qué es un Aggregation Pipeline?

Un **Aggregation Pipeline** es la forma que tiene MongoDB de procesar y transformar datos en varias etapas consecutivas para obtener resultados resumidos o calculados.

Piensa en él como una **línea de ensamblaje en una fábrica**: la materia prima (tus documentos) entra por un extremo, pasa por varias estaciones de trabajo —filtrar, agrupar, ordenar, calcular— y al final sale el producto terminado (el resultado que necesitas).

```
[Colección]  →  [$match]  →  [$group]  →  [$sort]  →  [Resultado]
 32 pedidos      filtra        agrupa      ordena       4 regiones
                 los ya        por         de mayor     con su total
                 entregados    región      a menor      de ventas
```

Cada paso de ese proceso se llama **etapa** (`stage`). Las etapas se encadenan en un array y MongoDB las ejecuta en orden, de arriba hacia abajo.

---

## El dataset de ejemplo: Sistema de Ventas

El archivo `dbcoleccion-ejemplo.mongodb.js` crea la base de datos `ventas_empresa` con dos colecciones:

### Colección `pedidos` (32 documentos)

Representa los pedidos de una empresa distribuidora de tecnología con operaciones en cuatro regiones del país durante el primer trimestre de 2025.

| Campo | Tipo | Descripción |
|---|---|---|
| `pedidoId` | string | Identificador del pedido (P-001…P-032) |
| `fechaVenta` | Date | Fecha en que se realizó el pedido |
| `region` | string | Norte, Sur, Centro u Occidente |
| `vendedor` | object | Nombre e ID del vendedor que cerró el pedido |
| `cliente` | object | Nombre y tipo del cliente (corporativo / minorista) |
| `estado` | string | entregado, procesando, pendiente o cancelado |
| `productos` | array | Lista de productos con nombre, categoría, precio y cantidad |
| `totalVenta` | number | Monto total del pedido en MXN |
| `descuentoAplicado` | number | Porcentaje de descuento aplicado |
| `metodoPago` | string | transferencia, tarjeta o efectivo |

**Distribución de los datos:**

- 8 pedidos por región: Norte, Sur, Centro, Occidente
- 24 pedidos `entregado` · 4 `procesando` · 2 `pendiente` · 2 `cancelado`
- Totales de venta entre $1,800 y $85,600 MXN
- Categorías de productos: Electrónica, Accesorios, Software, Mobiliario, Redes

### Colección `vendedores` (8 documentos)

Datos de los 8 vendedores de la empresa. Se utiliza en la etapa `$lookup` para enriquecer los pedidos con la meta mensual de cada vendedor.

---

## Etapas del Pipeline

| Etapa | Equivalente SQL | Función |
|---|---|---|
| `$match` | `WHERE` | Filtra documentos por condición. Siempre ponerlo primero para reducir el volumen de datos. |
| `$group` | `GROUP BY` | Agrupa documentos y calcula acumulados (`$sum`, `$avg`, `$min`, `$max`). |
| `$sort` | `ORDER BY` | Ordena los documentos. `1` = ascendente, `-1` = descendente. |
| `$project` | `SELECT` | Selecciona campos a mostrar y crea campos calculados. |
| `$limit` | `LIMIT / TOP` | Devuelve solo los primeros N documentos. |
| `$unwind` | *(sin equiv.)* | Descompone un array: genera un documento por cada elemento. |
| `$lookup` | `JOIN` | Une datos de otra colección mediante un campo en común. |

---

## Ejemplo destacado: Top 3 regiones más rentables

Este pipeline responde la pregunta: **¿en qué regiones debo concentrar el esfuerzo de ventas?**

```javascript
db.pedidos.aggregate([
    // Etapa 1 — $match: solo pedidos ya cobrados
    {
        $match: { estado: "entregado" }
    },
    // Etapa 2 — $group: sumar ventas por región
    {
        $group: {
            _id:           "$region",
            totalVentas:   { $sum: "$totalVenta" },
            totalPedidos:  { $sum: 1 },
            promedioVenta: { $avg: "$totalVenta" }
        }
    },
    // Etapa 3 — $sort: de mayor a menor facturación
    {
        $sort: { totalVentas: -1 }
    },
    // Etapa 4 — $limit: quedarse solo con el top 3
    {
        $limit: 3
    },
    // Etapa 5 — $project: formato de salida limpio
    {
        $project: {
            _id:          0,
            region:       "$_id",       // renombrar _id → region
            totalVentas:  1,
            totalPedidos: 1,
            promedioVenta: { $round: ["$promedioVenta", 2] }
        }
    }
]);
```

**Resultado esperado** (valores aproximados con el dataset incluido):

```json
[
  { "region": "Centro",    "totalVentas": 292500, "totalPedidos": 6, "promedioVenta": 48750 },
  { "region": "Norte",     "totalVentas": 196000, "totalPedidos": 6, "promedioVenta": 32666.67 },
  { "region": "Sur",       "totalVentas": 161650, "totalPedidos": 6, "promedioVenta": 26941.67 }
]
```

> **¿Por qué `region: "$_id"` en el `$project`?**
> Después de un `$group`, el campo que usaste para agrupar queda guardado en `_id`. Para mostrarlo con un nombre más descriptivo en el resultado, lo renombramos con `region: "$_id"`.

---

## Cómo ejecutar los archivos

### Orden de ejecución

Siempre ejecuta primero el archivo de datos y después el de pipelines:

1. `dbcoleccion-ejemplo.mongodb.js` — crea la base de datos y los 32 pedidos
2. `aggregation-pipeline.mongodb.js` — ejecuta los ejemplos de pipelines

### VS Code + extensión oficial de MongoDB (recomendado)

1. Instala la extensión **MongoDB for VS Code** desde el Marketplace.
2. En la barra lateral, conéctate a `mongodb://localhost:27017`.
3. Abre `dbcoleccion-ejemplo.mongodb.js` (debe tener extensión `.mongodb.js`).
4. Haz clic en **Run All** (botón verde en la parte superior del archivo) o usa el atajo `Ctrl+Shift+P` → *MongoDB: Run All Playground Blocks*.
5. Repite con `aggregation-pipeline.mongodb.js`.
6. Para ejecutar un solo bloque, haz clic en el botón **Run** que aparece encima de cada `db.collection.aggregate(...)`.

### MongoDB Compass

1. Abre Compass y conéctate a `mongodb://localhost:27017`.
2. Ve a la pestaña **Mongosh** en la parte inferior.
3. Pega el contenido del archivo y presiona Enter.

### Terminal (mongosh)

```powershell
cd C:\dev\noSQL-basics\aggregation-pipelines

mongosh < dbcoleccion-ejemplo.mongodb.js
mongosh < aggregation-pipeline.mongodb.js
```

---

## Estructura de archivos

| Archivo | Contenido |
|---|---|
| `dbcoleccion-ejemplo.mongodb.js` | Crea la base `ventas_empresa`, inserta 8 vendedores y 32 pedidos, incluye consultas de verificación. |
| `aggregation-pipeline.mongodb.js` | 11 ejemplos organizados en 3 niveles de dificultad, cubriendo 7 etapas del pipeline. |

---

## Conceptos clave

| Término | Significado |
|---|---|
| **Pipeline** | Secuencia de etapas que transforman los documentos paso a paso. |
| **Etapa (stage)** | Un paso dentro del pipeline, representado como un objeto `{ $nombreEtapa: {...} }`. |
| **Acumulador** | Función que calcula un valor sobre un grupo de documentos: `$sum`, `$avg`, `$min`, `$max`. |
| **Cursor** | Resultado que devuelve MongoDB al ejecutar `aggregate()`. No es un array estático; se recorre documento a documento. |
| **Documento de salida** | El documento que produce cada etapa y que recibe la siguiente. Su forma puede cambiar en cada etapa. |

---

## Notas adicionales

- **`$match` primero siempre que sea posible.** Si filtras al principio, las etapas siguientes procesan menos datos y el pipeline es más rápido.
- **`$unwind` multiplica documentos.** Un pedido con 3 productos genera 3 documentos después del `$unwind`. Esto es el comportamiento esperado.
- **`$lookup` devuelve un array.** Aunque solo haya un resultado, `$lookup` siempre devuelve un array. Usa `$arrayElemAt` para extraer el primer elemento.
- **El `_id` de `$group` no es el `_id` de MongoDB.** Después de un `$group`, el campo `_id` contiene el valor por el que agrupaste, no el identificador original del documento.
