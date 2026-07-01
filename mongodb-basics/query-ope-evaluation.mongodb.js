// ============================================================
// OPERADORES DE EVALUACIÓN EN MONGODB
// Base de datos : consultorio_medico
// Colección     : pacientes
// ============================================================
// Operadores cubiertos:
//   $regex  → filtra con expresiones regulares sobre un campo de texto
//   $text   → búsqueda full-text sobre campos indexados
//   $where  → evalúa una expresión JavaScript por documento
// ============================================================
// NOTA IMPORTANTE SOBRE $text:
//   Para usar $text es obligatorio crear primero un índice de
//   tipo "text" sobre el/los campos que se quieren buscar.
//   Se crea con: db.coleccion.createIndex({ campo: "text" })
// ============================================================

// 1) Seleccionar / crear la base de datos
use('consultorio_medico');

// 2) Crear la colección
db.createCollection('pacientes');

// 3) Limpiar datos previos (hace el ejemplo reproducible)
db.pacientes.deleteMany({});

// 4) Insertar 12 pacientes con campos variados
db.pacientes.insertMany([
    {
        nombre: "Carlos Mendoza",
        edad: 45,
        genero: "Masculino",
        telefono: "+52-55-1234-5678",
        email: "c.mendoza@email.com",
        sangre: "O+",
        diagnostico: "Hipertensión arterial leve, control mensual requerido",
        especialidad: "Cardiología",
        activo: true,
        consultasRealizadas: 8,
        ultimaConsulta: new Date("2026-02-10")
    },
    {
        nombre: "Laura Jiménez Ruiz",
        edad: 32,
        genero: "Femenino",
        telefono: "+52-33-9876-5432",
        email: "laura.jimenez@gmail.com",
        sangre: "A+",
        diagnostico: "Diabetes tipo 2, dieta y ejercicio moderado",
        especialidad: "Endocrinología",
        activo: true,
        consultasRealizadas: 12,
        ultimaConsulta: new Date("2026-03-01")
    },
    {
        nombre: "Roberto García López",
        edad: 61,
        genero: "Masculino",
        telefono: "+52-81-5555-0001",
        email: "roberto.garcia@hotmail.com",
        sangre: "B-",
        diagnostico: "Artritis reumatoide, tratamiento con antiinflamatorios",
        especialidad: "Reumatología",
        activo: false,
        consultasRealizadas: 20,
        ultimaConsulta: new Date("2025-11-15")
    },
    {
        nombre: "Ana Torres Vega",
        edad: 28,
        genero: "Femenino",
        telefono: "+52-55-2222-3333",
        email: "ana.torres@email.com",
        sangre: "AB+",
        diagnostico: "Control prenatal, embarazo de bajo riesgo",
        especialidad: "Ginecología",
        activo: true,
        consultasRealizadas: 5,
        ultimaConsulta: new Date("2026-03-10")
    },
    {
        nombre: "Miguel Ángel Soto",
        edad: 50,
        genero: "Masculino",
        telefono: "+52-33-4444-7777",
        email: "m.soto@empresa.mx",
        sangre: "O-",
        diagnostico: "Colesterol alto, inicio de tratamiento farmacológico",
        especialidad: "Cardiología",
        activo: true,
        consultasRealizadas: 3,
        ultimaConsulta: new Date("2026-01-20")
    },
    {
        nombre: "Patricia Núñez",
        edad: 38,
        genero: "Femenino",
        telefono: "+52-55-6666-9999",
        email: "patricia.nunez@gmail.com",
        sangre: "A-",
        diagnostico: "Ansiedad generalizada, terapia cognitiva conductual",
        especialidad: "Psiquiatría",
        activo: true,
        consultasRealizadas: 9,
        ultimaConsulta: new Date("2026-02-28")
    },
    {
        nombre: "Jorge Hernández",
        edad: 55,
        genero: "Masculino",
        telefono: "+52-81-7777-2222",
        email: "jhernandez@correo.com",
        sangre: "B+",
        diagnostico: "Diabetes tipo 2 con complicaciones renales leves",
        especialidad: "Nefrología",
        activo: false,
        consultasRealizadas: 30,
        ultimaConsulta: new Date("2025-09-05")
    },
    {
        nombre: "Sofía Ramírez Castro",
        edad: 22,
        genero: "Femenino",
        telefono: "+52-55-8888-1111",
        email: "sofia.rc@universidad.edu",
        sangre: "O+",
        diagnostico: "Migraña crónica, profilaxis con betabloqueadores",
        especialidad: "Neurología",
        activo: true,
        consultasRealizadas: 6,
        ultimaConsulta: new Date("2026-03-05")
    },
    {
        nombre: "Fernando Castillo",
        edad: 70,
        genero: "Masculino",
        telefono: "+52-33-3333-8888",
        email: "fernando.castillo@email.com",
        sangre: "AB-",
        diagnostico: "Hipertensión arterial severa, monitoreo semanal",
        especialidad: "Cardiología",
        activo: true,
        consultasRealizadas: 45,
        ultimaConsulta: new Date("2026-03-15")
    },
    {
        nombre: "Valeria Moreno",
        edad: 16,
        genero: "Femenino",
        telefono: "+52-55-1111-4444",
        email: "valeria.moreno@escuela.edu",
        sangre: "A+",
        diagnostico: "Escoliosis leve, fisioterapia preventiva",
        especialidad: "Traumatología",
        activo: true,
        consultasRealizadas: 4,
        ultimaConsulta: new Date("2026-02-20")
    },
    {
        nombre: "Andrés Delgado Ríos",
        edad: 42,
        genero: "Masculino",
        telefono: "+52-81-9999-5555",
        email: "andres.delgado@hotmail.com",
        sangre: "O+",
        diagnostico: "Lumbalgia crónica, tratamiento con analgésicos y reposo",
        especialidad: "Traumatología",
        activo: false,
        consultasRealizadas: 7,
        ultimaConsulta: new Date("2025-12-01")
    },
    {
        nombre: "Isabel Fuentes",
        edad: 35,
        genero: "Femenino",
        telefono: "+52-55-2020-3030",
        email: "isabel.fuentes@empresa.com",
        sangre: "B+",
        diagnostico: "Hipotiroidismo, terapia de reemplazo hormonal",
        especialidad: "Endocrinología",
        activo: true,
        consultasRealizadas: 11,
        ultimaConsulta: new Date("2026-03-08")
    }
]);

// ============================================================
// $regex — Expresiones regulares sobre campos de texto
// Sintaxis: { campo: { $regex: /patron/, $options: 'flags' } }
//   Flags más usados:
//     i → insensible a mayúsculas/minúsculas
//     m → trata el campo como multilínea
// ============================================================

use('consultorio_medico');

// Caso de uso: buscar pacientes cuyo nombre empiece con "A" o "a" (insensible a mayúsculas)
db.pacientes.find(
    { nombre: { $regex: /^a/i } },
    { nombre: 1, especialidad: 1, _id: 0 }
);

// Caso de uso: buscar pacientes cuyo email es de un dominio institucional (.edu)
//             para identificar estudiantes/personal académico
db.pacientes.find(
    { email: { $regex: /\.edu$/i } },
    { nombre: 1, email: 1, _id: 0 }
);

// Caso de uso: buscar en el diagnóstico la palabra "diabetes" (sin importar mayúsculas)
//             para listar todos los pacientes diabéticos
db.pacientes.find(
    { diagnostico: { $regex: /diabetes/i } },
    { nombre: 1, diagnostico: 1, especialidad: 1, _id: 0 }
);

// Caso de uso: buscar pacientes con número de teléfono de la lada 55 (Ciudad de México)
//             el patrón busca "+52-55-" en cualquier posición del campo
db.pacientes.find(
    { telefono: { $regex: /\+52-55-/ } },
    { nombre: 1, telefono: 1, _id: 0 }
);

// Caso de uso: buscar diagnósticos que mencionen "arterial" o "tipo"
//             usando alternancia en la expresión regular
db.pacientes.find(
    { diagnostico: { $regex: /arterial|tipo/i } },
    { nombre: 1, diagnostico: 1, _id: 0 }
);

// ============================================================
// $text — Búsqueda full-text (requiere índice de tipo "text")
// Sintaxis: { $text: { $search: "palabras a buscar" } }
//   - Varias palabras → busca documentos que contengan ALGUNA
//   - Frase exacta    → encerrar entre comillas escapadas: "\"frase\""
//   - Excluir palabra → prefijo "-": "diabetes -renal"
// ============================================================

use('consultorio_medico');

// PASO OBLIGATORIO: crear el índice de texto sobre el campo diagnostico
//                  Sin este índice, $text lanzará un error.
db.pacientes.createIndex({ diagnostico: "text" });

// Caso de uso: buscar cualquier paciente cuyo diagnóstico mencione "hipertensión"
db.pacientes.find(
    { $text: { $search: "hipertensión" } },
    { nombre: 1, diagnostico: 1, _id: 0 }
);

// Caso de uso: buscar diagnósticos que contengan "diabetes" O "colesterol"
//             $text con varias palabras usa OR por defecto
db.pacientes.find(
    { $text: { $search: "diabetes colesterol" } },
    { nombre: 1, diagnostico: 1, especialidad: 1, _id: 0 }
);

// Caso de uso: buscar la frase exacta "tipo 2" en los diagnósticos
db.pacientes.find(
    { $text: { $search: "\"tipo 2\"" } },
    { nombre: 1, diagnostico: 1, _id: 0 }
);

// Caso de uso: buscar diagnósticos con "diabetes" pero SIN la palabra "renal"
//             el prefijo "-" excluye documentos con esa palabra
db.pacientes.find(
    { $text: { $search: "diabetes -renal" } },
    { nombre: 1, diagnostico: 1, _id: 0 }
);

// ============================================================
// $where — Expresión JavaScript para condiciones complejas
// Sintaxis: { $where: function() { return <expresión booleana>; } }
//   - Tiene acceso al documento actual mediante 'this'
//   - Es el operador más flexible pero también el más lento:
//     no puede aprovechar índices, evalúa documento por documento.
//   - Usar solo cuando $expr u otros operadores no sean suficientes.
// ============================================================

use('consultorio_medico');

// Caso de uso: pacientes adultos mayores (>= 60 años) con más de 20 consultas
//             → dos condiciones sobre el mismo documento, útil para reportes
db.pacientes.find({
    $where: function() {
        return this.edad >= 60 && this.consultasRealizadas > 20;
    }
}, { nombre: 1, edad: 1, consultasRealizadas: 1, _id: 0 });

// Caso de uso: detectar pacientes cuyo número de consultas supera
//             el doble de su edad dividida entre 10 (uso intensivo del servicio)
db.pacientes.find({
    $where: function() {
        return this.consultasRealizadas > (this.edad / 10) * 2;
    }
}, { nombre: 1, edad: 1, consultasRealizadas: 1, _id: 0 });

// Caso de uso: pacientes cuyo nombre tiene más de 15 caracteres
//             (nombres compuestos largos para notificaciones formales)
db.pacientes.find({
    $where: function() {
        return this.nombre.length > 15;
    }
}, { nombre: 1, _id: 0 });

// ============================================================
// COMBINANDO OPERADORES DE EVALUACIÓN con operadores lógicos
// ============================================================

use('consultorio_medico');

// Caso 1: ($regex + campo simple) Pacientes activos de Cardiología
//         cuyo diagnóstico mencione "arterial"
db.pacientes.find({
    activo: true,
    especialidad: "Cardiología",
    diagnostico: { $regex: /arterial/i }
}, { nombre: 1, diagnostico: 1, ultimaConsulta: 1, _id: 0 });

// Caso 2: ($text + $where) Pacientes con "hipertensión" en diagnóstico
//         que además tengan más de 10 consultas realizadas
db.pacientes.find({
    $text: { $search: "hipertensión" },
    $where: function() { return this.consultasRealizadas > 10; }
}, { nombre: 1, diagnostico: 1, consultasRealizadas: 1, _id: 0 });

// Caso 3: ($regex sobre email) Resumen ordenado por consultas descendente
//         de todos los pacientes con correo en dominio gmail o hotmail
db.pacientes.find(
    { email: { $regex: /@(gmail|hotmail)\./i } },
    { nombre: 1, email: 1, consultasRealizadas: 1, especialidad: 1, _id: 0 }
).sort({ consultasRealizadas: -1 });
