# Submódulo 2 — Bases de Datos No Relacionales (MongoDB) 🍃

Recursamiento intensivo del **Submódulo 2: Implementa bases de datos no relacionales en un sistema de información**. Este repositorio contiene la guía completa del curso, el material teórico-práctico y todos los ejemplos de código usados durante las sesiones, organizados por tema.

**Duración:** 2 semanas · lunes a viernes · sesiones de 1 hora 30 minutos (10 sesiones en total).
**Tecnología:** MongoDB, usando MongoDB Compass, `mongosh` y Visual Studio Code (extensión oficial de MongoDB / Playgrounds).

---

## 📖 Guía del recursamiento

El documento **[`guia-recursamiento-submodulo2.docx`](./guia-recursamiento-submodulo2.docx)** es la guía maestra del curso: contiene, día por día, la teoría sintetizada, infografías/mapas conceptuales, actividades para resolver a mano en la libreta, actividades prácticas con el archivo de código exacto a abrir, mini-quiz de repaso, la rúbrica del producto final y anexos de apoyo.

> 💡 Al abrir la guía en Word por primera vez, actualiza el índice (clic derecho sobre el índice → **Actualizar campo**) para que se generen los números de página.

---

## 🗂️ Estructura del repositorio

```
noSQL-basics/
├── guia-recursamiento-submodulo2.docx   ← Guía completa del recursamiento (10 sesiones)
├── README.md                            ← Este archivo
│
├── objects-json/                        Días 3, 4 y 5 — Objetos, JSON y BSON
│   ├── 1.1-ejemplos-objetos.js
│   ├── 1.2-ejemplo-objetos-js.html
│   ├── 2.1-ejercicio-objetos.js
│   ├── 2.2-ejercicio-objetos-js.html
│   ├── 3.1-ejemplos-datos-json.json
│   ├── 3.2-ejemplo-uso-json.html
│   ├── 3.3-comparacion-json-bson.json
│   └── README.md
│
├── mongodb-basics/                      Días 6, 7 y 8 — CRUD y operadores de consulta
│   ├── createdb.mongodb.js
│   ├── insertOneyMany.mongodb.js
│   ├── find.mongodb.js
│   ├── updatedb.mongodb.js
│   ├── delete.mongodb.js
│   ├── delete-casos-reales.mongodb.js
│   ├── query-ope-comparacion.mongodb.js
│   ├── query-ope-logic.mongodb.js
│   ├── query-ope-evaluation.mongodb.js
│   ├── examen_unidad1.md
│   └── README.md
│
└── aggregation-pipelines/               Días 9 y 10 — Relaciones y aggregation pipelines
    ├── dbcoleccion-ejemplo.mongodb.js
    ├── aggregation-pipeline.mongodb.js
    └── README.md
```

Cada subcarpeta tiene su propio `README.md` con el detalle de sus archivos. Esta guía general enlaza todo con el cronograma del curso.

---

## 🎯 Objetivo del curso

Que el alumno(a) sea capaz de **diseñar, crear y operar una base de datos NoSQL en MongoDB**: modelando documentos y colecciones, aplicando operaciones CRUD, construyendo consultas con los operadores más usados, relacionando colecciones y utilizando aggregation pipelines para obtener información de valor.

## 🗓️ Cronograma

| Semana | Día | Tema | Carpeta de referencia |
|---|---|---|---|
| 1 | Lunes | ¿Qué es una base de datos? | — (teoría) |
| 1 | Martes | Características y ventajas de NoSQL | — (teoría) |
| 1 | Miércoles | JSON: introducción a objetos (clave-valor) | `objects-json/` |
| 1 | Jueves | Introducción a MongoDB: colecciones y documentos | `objects-json/` |
| 1 | Viernes | JSON vs. BSON | `objects-json/` |
| 2 | Lunes | Creación de bases de datos, colecciones y documentos | `mongodb-basics/` |
| 2 | Martes | CRUD: insertar, modificar, eliminar documentos | `mongodb-basics/` |
| 2 | Miércoles | Operadores principales de MongoDB | `mongodb-basics/` |
| 2 | Jueves | Relaciones entre colecciones | `mongodb-basics/` + `aggregation-pipelines/` |
| 2 | Viernes | Aggregation pipelines y sus casos de uso | `aggregation-pipelines/` |
| — | Entrega posterior | **Producto final:** video de la base de datos, CRUD y pipelines | — |

El detalle completo de cada sesión (objetivo, teoría, actividad en libreta, pasos de práctica y mini-quiz) está en la guía `.docx`.

---

## 🛠️ Requisitos

- [MongoDB Community Server](https://www.mongodb.com/try/download/community) (instalación local, servicio `mongod`)
- [MongoDB Compass](https://www.mongodb.com/products/compass) (interfaz gráfica, incluye una pestaña Mongosh integrada)
- [Visual Studio Code](https://code.visualstudio.com/) + extensión oficial **MongoDB for VS Code** (para ejecutar los archivos `.mongodb.js` como Playground)
- [Node.js](https://nodejs.org/) (opcional, para ejecutar los ejercicios `.js` de `objects-json/` desde terminal)
- Un navegador moderno con consola de desarrollador (F12), para los archivos `.html` de `objects-json/`

Cadena de conexión local usada en todo el curso:

```
mongodb://localhost:27017
```

## 🚀 Cómo usar este repositorio

1. Clona o descarga este repositorio en tu equipo.
2. Ábrelo en Visual Studio Code.
3. Sigue el orden de la guía `.docx`: cada día indica el nombre exacto del archivo que debes abrir y los pasos a seguir.
4. Ejecuta los scripts `.mongodb.js` como Playground en VS Code (extensión de MongoDB), pegándolos en la pestaña Mongosh de Compass, o con `mongosh < archivo.mongodb.js` desde terminal.
5. Los ejercicios de `objects-json/` (`.js` y `.html`) se ejecutan con Node.js o directamente en el navegador.

## 🎬 Producto final

Video corto (5 a 8 minutos) donde el alumno(a):

1. Crea una base de datos propia, con **3 colecciones** y un tema distinto a los ejemplos de clase.
2. Explica y demuestra las **4 operaciones CRUD** sobre esa base de datos.
3. Construye al menos **2 aggregation pipelines** útiles, argumentando qué pregunta de negocio responde cada uno.

La rúbrica de evaluación completa (100 puntos) y el checklist previo a grabar están en la sección **“Producto Final”** de la guía `.docx`.

---

## 👤 Autor

**sergiodev3** — material docente para el recursamiento del Submódulo 2.

## 📜 Uso

Repositorio de uso educativo, compartido con los alumnos del recursamiento. Libre de compartir y adaptar citando la fuente.
