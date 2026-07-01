# EXAMEN PRIMER PARCIAL
## Desarrollo e Implementación de Bases de Datos NoSQL con MongoDB

Nombre: ________________________________________ Grupo: _________ Fecha: _________

Instrucciones: Selecciona la opción correcta para cada pregunta. Solo existe una respuesta válida por pregunta. Para las preguntas con bloque de código, analiza el fragmento cuidadosamente antes de responder.

---

### Pregunta 1
¿Cuál de las siguientes opciones describe mejor una base de datos NoSQL?

a) Un sistema de gestión de datos que no utiliza tablas ni relaciones fijas, sino modelos flexibles como documentos, grafos o clave-valor.  
b) Un sistema de bases de datos que almacena información exclusivamente en archivos de texto plano.  
c) Una base de datos que elimina por completo el uso de índices para mejorar el rendimiento.  
d) Un tipo de base de datos que solo funciona en entornos de nube pública.

---

### Pregunta 2
¿Cuál fue uno de los principales impulsores que llevó al surgimiento de las bases de datos NoSQL?

a) La necesidad de reemplazar por completo todas las bases de datos relacionales del mundo.  
b) El crecimiento exponencial del volumen de datos generados en la era digital, que superó la capacidad de los sistemas relacionales tradicionales.  
c) La desaparición del lenguaje SQL como estándar para la gestión de datos.  
d) La exigencia de los gobiernos de almacenar datos de ciudadanos en formatos no relacionales.

---

### Pregunta 3
En MongoDB, ¿cómo se organiza jerárquicamente la información?

a) Tablas → Filas → Columnas  
b) Esquemas → Entidades → Atributos  
c) Bases de datos → Colecciones → Documentos  
d) Servidores → Índices → Registros

---

### Pregunta 4
¿Cuál es la principal diferencia entre JSON y BSON?

a) JSON es utilizado únicamente por MongoDB, mientras que BSON es el estándar de internet.  
b) JSON soporta más tipos de datos que BSON.  
c) BSON es un formato de texto plano, igual que JSON, pero con una extensión de archivo diferente.  
d) BSON es una representación binaria de JSON que permite tipos de datos adicionales como fechas y binarios, y resulta más eficiente para ser procesado por la máquina.

---

### Pregunta 5 ⌨️
Analiza el siguiente fragmento de código:

```js
use('mi_base_de_datos');
db.usuarios.insertOne({
    nombre: "Carlos Rodríguez",
    edad: 28,
    activo: true,
    hobbies: ["fútbol", "lectura", "videojuegos"]
});
```

¿Qué tipo de dato es el campo `hobbies` en el documento insertado?

a) Array  
b) Object  
c) String  
d) Boolean

---

### Pregunta 6
Cuando ejecutas `use('nueva_base')` en mongosh, ¿qué ocurre en ese momento?

a) La base de datos es creada de forma inmediata y queda registrada permanentemente en el servidor.  
b) Se genera un error si la base de datos no existe previamente.  
c) MongoDB cambia el contexto de trabajo a esa base de datos, pero esta no se crea físicamente hasta que se inserte un documento o se cree una colección.  
d) Se crea automáticamente una colección vacía llamada `default`.

---

### Pregunta 7 ⌨️
Analiza el siguiente fragmento de código:

```js
use('escuela');
db.estudiantes.find({ activo: true });
```

¿Qué retorna esta consulta?

a) Solo el primer estudiante cuyo campo `activo` sea `true`.  
b) Todos los documentos de la colección `estudiantes` donde el campo `activo` sea igual a `true`.  
c) El número total de documentos cuyo campo `activo` sea `true`.  
d) Todos los documentos de la colección `estudiantes`, ignorando el filtro indicado.

---

### Pregunta 8
¿Cuál de las siguientes es una base de datos NoSQL?

a) PostgreSQL  
b) Microsoft Access  
c) Oracle Database  
d) Redis

---

### Pregunta 9
¿Qué significa el acrónimo CRUD en el contexto de las bases de datos?

a) Create, Read, Update, Delete  
b) Connect, Retrieve, Update, Destroy  
c) Create, Run, Undo, Delete  
d) Configure, Read, Upload, Deploy

---

### Pregunta 10 ⌨️
Analiza el siguiente fragmento de código:

```js
use('negocio_demo');
db.usuarios.updateOne(
    { usuarioId: "u001" },
    { $set: { activo: false } }
);
```

¿Qué hace exactamente este comando?

a) Elimina el documento donde `usuarioId` es `"u001"`.  
b) Actualiza únicamente el campo `activo` a `false` en el primer documento que coincida con `usuarioId: "u001"`.  
c) Cambia `activo` a `false` en absolutamente todos los documentos de la colección.  
d) Crea un nuevo documento con `usuarioId: "u001"` y `activo: false`.

---

### Pregunta 11 ⌨️
Analiza el siguiente fragmento de código:

```js
use('negocio_demo');
db.pedidos.deleteMany({ usuarioId: "u001" });
```

¿Cuántos documentos elimina este comando?

a) Exactamente uno: el primero que coincida con el filtro.  
b) Ninguno, ya que `deleteMany` requiere un operador lógico como `$and`.  
c) Solo elimina si el campo `usuarioId` es de tipo entero.  
d) Todos los documentos de la colección `pedidos` donde `usuarioId` sea igual a `"u001"`.

---

### Pregunta 12
¿Cuál es el formato de cadena de conexión (*connection string*) que se usa en VS Code con la extensión de MongoDB para conectarse al servidor local?

a) `mongodb://localhost:27017`  
b) `http://localhost:27017`  
c) `sql://localhost:27017`  
d) `mongo://127.0.0.1:3000`

---

### Pregunta 13 ⌨️
Analiza el siguiente fragmento de código:

```js
use('escuela');
db.estudiantes.insertMany([
    { nombre: "Ana Torres",  edad: 18, promedio: 9.1 },
    { nombre: "Luis Pérez",  edad: 20, promedio: 7.8 },
    { nombre: "María Gómez", edad: 19, promedio: 8.7 }
]);
```

¿Cuántos documentos se insertarán en la colección `estudiantes`?

a) 1, solo el primero del arreglo.  
b) 2, el método ignora el último elemento.  
c) 3, uno por cada objeto dentro del arreglo.  
d) 0, porque `insertMany` requiere que cada documento declare un campo `_id` explícito.

---

### Pregunta 14
¿Cuál de los siguientes tipos de datos de MongoDB permite almacenar números con punto decimal como `1500.75`?

a) Int  
b) Double  
c) Boolean  
d) String

---

### Pregunta 15
¿Cuál es una ventaja clave de la flexibilidad de las bases de datos NoSQL frente a las relacionales?

a) Garantizan siempre mayor velocidad que cualquier base de datos relacional en todos los escenarios.  
b) Eliminan la necesidad de realizar cualquier tipo de consulta sobre los datos almacenados.  
c) Permiten definir esquemas rígidos que impiden errores de inserción de datos.  
d) Los documentos dentro de una misma colección pueden tener estructuras diferentes, lo que facilita adaptarse a cambios en el modelo de datos sin migraciones costosas.

---

### Pregunta 16 ⌨️
Analiza el siguiente fragmento de código:

```js
use('negocio_demo');
db.productos.updateMany(
    { categoria: "accesorios" },
    { $set: { activo: false } }
);
```

¿Cuál es el resultado de ejecutar este comando?

a) Cambia el campo `activo` a `false` en todos los productos cuya `categoria` sea `"accesorios"`.  
b) Elimina todos los productos de la categoría `"accesorios"`.  
c) Actualiza únicamente el primer producto que coincida con la categoría `"accesorios"`.  
d) Crea el campo `activo` solo en los productos que no lo tuvieran previamente.

---

### Pregunta 17 ⌨️
Analiza el siguiente fragmento de código:

```js
db.usuarios.insertOne({
    nombre: "Ana López",
    edad: 35,
    direccion: {
        calle: "Calle Cerro",
        ciudad: "Escobedo",
        pais: "Mexico"
    }
});
```

¿Cómo se denomina el campo `direccion` dentro de este documento de MongoDB?

a) Array embebido  
b) Campo relacional foráneo  
c) Subdocumento u objeto embebido  
d) Referencia externa a otra colección

---

### Pregunta 18
¿Cuál es el comando que se ejecuta en la terminal para iniciar el servidor de MongoDB?

a) `mongo --start`  
b) `mongod`  
c) `mongodb --server`  
d) `startmongo`

---

### Pregunta 19 ⌨️
Analiza el siguiente fragmento de código:

```js
use('escuela');
db.estudiantes.findOne({ nombre: "Sofía Ramírez" });
```

¿Qué retorna este comando?

a) Un arreglo con todos los documentos que contengan ese nombre.  
b) El número de documentos que coincidan con el filtro.  
c) Únicamente el campo `nombre` del documento encontrado.  
d) El primer documento que coincida con el filtro `nombre: "Sofía Ramírez"`, o `null` si no existe ninguno.

---

### Pregunta 20
¿Cuál de los siguientes escenarios describe mejor un caso de uso de Big Data que motivó el desarrollo de bases de datos NoSQL?

a) Redes sociales que generan millones de interacciones por segundo con datos heterogéneos y no estructurados.  
b) Una pequeña empresa que gestiona el inventario de 50 productos en una hoja de cálculo.  
c) Un sistema bancario que procesa 100 transferencias mensuales con un esquema de datos completamente fijo.  
d) Una biblioteca con un catálogo estático de 10,000 libros consultado por pocos usuarios.

---

### Pregunta 21
¿Cuál de las siguientes afirmaciones sobre la creación de colecciones en MongoDB es correcta?

a) Siempre es obligatorio usar `db.createCollection()` antes de insertar cualquier documento.  
b) MongoDB puede crear una colección de forma implícita al insertar el primer documento en ella, sin necesidad de declararla explícitamente.  
c) Las colecciones en MongoDB deben tener un esquema predefinido y aprobado antes de recibir documentos.  
d) Una colección se elimina automáticamente del servidor si no recibe documentos en 24 horas.

---

### Pregunta 22 ⌨️
Analiza el siguiente fragmento de código:

```js
use('negocio_demo');
db.productos.deleteOne({
    sku: "SAMSUNG-S20",
    activo: false
});
```

¿Por qué se utilizan dos condiciones en este `deleteOne`?

a) Porque `deleteOne` requiere obligatoriamente dos campos como filtro para funcionar.  
b) Porque en MongoDB no se puede filtrar con un solo campo al momento de eliminar.  
c) Es una práctica de seguridad: verificar que el producto también esté inactivo (`activo: false`) antes de eliminarlo, evitando borrar por accidente un documento que aún se encuentre en uso.  
d) Porque el campo `sku` por sí solo nunca puede identificar un documento único en MongoDB.

---

### Pregunta 23
¿Por qué MongoDB almacena internamente los documentos en formato BSON y no en JSON puro?

a) Porque BSON siempre ocupa menos espacio en disco que JSON en cualquier situación.  
b) Porque JSON no puede representar objetos anidados ni arreglos de datos.  
c) Porque BSON es un estándar obligatorio de ISO para todas las bases de datos modernas.  
d) Porque BSON es un formato binario que soporta tipos de datos adicionales como `Date` y `ObjectId`, y permite que el motor de base de datos lea y escriba documentos de forma más eficiente.

---

### Pregunta 24 ⌨️
Analiza el siguiente fragmento de código:

```js
use('escuela');
db.estudiantes.find({ edad: { $gte: 19 } });
```

¿Qué estudiantes retorna esta consulta?

a) Todos los estudiantes cuya `edad` sea mayor o igual a 19.  
b) El único estudiante cuya `edad` sea exactamente 19.  
c) Todos los estudiantes cuya `edad` sea menor o igual a 19.  
d) Todos los estudiantes de la colección sin importar el valor de `edad`.

---

### Pregunta 25
¿Cuál de las siguientes afirmaciones describe mejor la importancia de las operaciones CRUD en las bases de datos?

a) CRUD es relevante solo para bases de datos relacionales; en NoSQL se utilizan operaciones completamente distintas.  
b) Las operaciones CRUD solo aplican a la administración del servidor y no al contenido de los datos.  
c) Las operaciones CRUD representan el conjunto fundamental de acciones sobre cualquier sistema persistente de datos: permiten crear, consultar, modificar y eliminar información, siendo la base de cualquier aplicación que gestione datos.  
d) Sin CRUD, las bases de datos no podrían conectarse a internet ni ofrecer servicios web.

---

## Clave de respuestas (hoja del docente)

| # | Resp. | Actividad | Tipo |
|---|-------|-----------|------|
| 1 | a | Act. 1 — ¿Qué son las DB NoSQL? | Conceptual |
| 2 | b | Act. 2 — Big Data | Conceptual |
| 3 | c | Act. 5 — MongoDB estructura | Conceptual |
| 4 | d | Act. 6 — JSON vs BSON | Conceptual |
| 5 | a | Act. 13 — insertOne / tipos de datos | Código |
| 6 | c | Act. 11 — Creación de DB | Conceptual |
| 7 | b | Act. 14 — find() | Código |
| 8 | d | Act. 1 — Tipos de NoSQL | Conceptual |
| 9 | a | Act. 7 — CRUD | Conceptual |
| 10 | b | Act. 15 — updateOne | Código |
| 11 | d | Act. 16 — deleteMany | Código |
| 12 | a | Act. 12 — VS Code / connection string | Conceptual |
| 13 | c | Act. 13 — insertMany | Código |
| 14 | b | Act. 3 — Data types (double) | Conceptual |
| 15 | d | Act. 4 — Flexibilidad NoSQL | Conceptual |
| 16 | a | Act. 15 — updateMany | Código |
| 17 | c | Act. 5 — Subdocumentos | Código |
| 18 | b | Act. 10 — mongod | Conceptual |
| 19 | d | Act. 14 — findOne() | Código |
| 20 | a | Act. 2 — Big Data | Conceptual |
| 21 | b | Act. 11 — Colecciones implícitas | Conceptual |
| 22 | c | Act. 16 — deleteOne seguro | Código |
| 23 | d | Act. 6 — BSON | Conceptual |
| 24 | a | Act. 3 — $gte / data types | Código |
| 25 | c | Act. 7 — Importancia CRUD | Conceptual |
