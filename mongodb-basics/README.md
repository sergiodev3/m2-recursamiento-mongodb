# mongodb-basics

Repositorio de práctica con ejemplos de MongoDB usando `mongosh`, desde lo más básico (`use`, `createCollection`) hasta inserciones con `insertOne`/`insertMany` y consultas con `find`/`findOne`.

## Estructura del proyecto

- `createdb.mongodb.js`
	- Selecciona/crea la base `mi_base_de_datos`
	- Crea la colección `usuarios`
	- Inserta documentos con `insertOne` y `insertMany`
	- Incluye ejemplos con tipos simples, arrays y objetos embebidos

- `insertOneyMany.mongodb.js`
	- Trabaja en `mi_base_de_datos`, colección `productos`
	- Ejemplos extensos de `insertOne()`
	- Ejemplos de `insertMany()` con estructuras complejas
	- Tipos usados: `string`, `number`, `bool`, `date`, `array`, objetos anidados y arrays de objetos

- `find.mongodb.js`
	- Ejemplo práctico completo con base `escuela` y colección `estudiantes`
	- Crea colección e inserta 5 estudiantes
	- Consultas con `find()` y `findOne()`
	- Incluye filtros por campos, búsqueda en arrays, proyecciones y ordenamiento

- `updatedb.mongodb.js`
	- Ejemplo práctico completo de `updateOne()` y `updateMany()`
	- Crea base `negocio_demo` con colecciones `usuarios`, `productos`, `notificaciones`
	- Inserta documentos con tipos: `string`, `int`, `double`, `bool`, `date`, `object`
	- Incluye 5 casos reales: actualizar correo, desactivar cuenta, incrementar stock, descuento por categoría, marcar notificaciones leídas

- `query-ope-comparacion.mongodb.js`
	- Ejemplo práctico completo de operadores de comparación en queries
	- Crea base `tienda_online` con colección `productos` (12 documentos)
	- Campos usados: `nombre`, `categoria`, `marca`, `precio`, `stock`, `calificacion`, `enOferta`, `garantiaMeses`
	- Cubre los operadores: `$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`
	- Cada operador incluye 2 casos de uso reales con escenarios de negocio
	- Operador	Ejemplo de uso
	$eq	Filtrar por marca exacta / garantía exacta
	$ne	Productos sin oferta / fuera de una categoría
	$gt	Precio mayor a $200 / calificación > 4.5
	$gte	Stock mínimo de 100 / calificación ≥ 4.0
	$lt	Productos < $100 / stock bajo para reabastecimiento
	$lte	Precio hasta $150 / garantía ≤ 12 meses
	$in	Múltiples categorías / múltiples marcas / múltiples garantías

	- Sección final con consultas combinadas (múltiples operadores en una sola query)

- `query-ope-logic.mongodb.js`
	- Ejemplo práctico completo de operadores lógicos en queries
	- Reutiliza la base `tienda_online` con colección `productos` (12 documentos)
	- Cubre los operadores: `$and`, `$or`, `$nor`, `$not`
	- Cada operador incluye 3 casos de uso reales con escenarios de negocio
	- Sección final con consultas avanzadas que combinan operadores lógicos entre sí

- `query-ope-evaluation.mongodb.js`
	- Ejemplo práctico completo de operadores de evaluación en queries
	- Crea base `consultorio_medico` con colección `pacientes` (12 documentos)
	- Campos usados: `nombre`, `edad`, `genero`, `telefono`, `email`, `sangre`, `diagnostico`, `especialidad`, `activo`, `consultasRealizadas`, `ultimaConsulta`
	- Cubre los operadores: `$regex`, `$text`, `$where`
	- `$regex`: 5 casos con patrones sobre nombre, email, diagnóstico y teléfono
	- `$text`: requiere crear un índice `text`; incluye búsqueda simple, OR, frase exacta y exclusión de palabras
	- `$where`: evalúa expresiones JavaScript por documento; 3 casos con lógica sobre múltiples campos
	- Sección final con consultas combinadas entre los tres operadores

## Requisitos

- Tener MongoDB instalado y corriendo localmente
- Tener `mongosh` disponible en la terminal

## Cómo ejecutar

Desde esta carpeta:

```powershell
cd C:\dev\noSQL-basics\mongodb-basics
```

Ejecuta cualquier script con:

```powershell
mongosh < createdb.mongodb.js
mongosh < insertOneyMany.mongodb.js
mongosh < find.mongodb.js
mongosh < updatedb.mongodb.js
mongosh < query-ope-comparacion.mongodb.js
mongosh < query-ope-logic.mongodb.js
mongosh < query-ope-evaluation.mongodb.js
```

## Otras formas de uso (sin terminal)

También puedes ejecutar estos ejemplos conectándote al servidor de MongoDB desde herramientas gráficas:

- MongoDB Compass
	- Abre Compass y conéctate a tu servidor (por ejemplo `mongodb://localhost:27017`).
	- Ve a la base/colección que quieras usar.
	- Abre la pestaña de `Mongosh` integrada y pega el contenido de los scripts.

- VS Code + extensión oficial de MongoDB
	- Instala la extensión `MongoDB for VS Code`.
	- Conéctala a tu servidor MongoDB.
	- Crea o abre un archivo `.mongodb.js` (MongoDB Playground).
	- Ejecuta los comandos (`use`, `createCollection`, `insertOne`, `insertMany`, `find`, `findOne`) directamente desde el Playground.

## Notas

- En MongoDB, `use('nombre_bd')` crea/selecciona la base de datos.
- `db.createCollection('nombre')` crea una colección explícitamente.
- `insertOne()` agrega un documento; `insertMany()` agrega varios.
- `find()` devuelve cursores (múltiples documentos); `findOne()` devuelve solo un documento.
- `updateOne()` modifica un solo documento; `updateMany()` modifica todos los que cumplan el filtro.
- Los operadores de comparación (`$eq`, `$ne`, `$gt`, `$gte`, `$lt`, `$lte`, `$in`) se usan dentro del filtro de `find()` para acotar resultados; se pueden combinar en un mismo documento de consulta.
- Los operadores lógicos (`$and`, `$or`, `$nor`, `$not`) permiten componer condiciones complejas; `$not` envuelve otro operador sobre un campo, mientras que `$and`, `$or` y `$nor` reciben un array de condiciones.
- Los operadores de evaluación permiten búsquedas avanzadas: `$regex` filtra con expresiones regulares, `$text` realiza búsqueda full-text (requiere índice `text` previo), y `$where` evalúa lógica JavaScript arbitraria por documento (usar con moderación, no usa índices).
