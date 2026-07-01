// ========================================
// EJEMPLO PRÁCTICO: find() y findOne()
// Base de datos: escuela
// Colección: estudiantes
// ========================================

// 1) Crear / seleccionar la base de datos
use('escuela');

// 2) Crear la colección (si no existe)
db.createCollection('estudiantes');

// 3) Limpiar datos previos para que el ejemplo sea reproducible
db.estudiantes.deleteMany({});

// 4) Insertar al menos 5 documentos con tipos variados
db.estudiantes.insertMany([
	{
		nombre: "Ana Torres",                  // string
		edad: 18,                               // int
		activo: true,                           // bool
		cursos: ["Matemáticas", "Historia"], // array
		contacto: {                             // object
			email: "ana@escuela.com",
			telefono: "555-1111"
		},
		promedio: 9.1
	},
	{
		nombre: "Luis Pérez",
		edad: 20,
		activo: false,
		cursos: ["Biología", "Química"],
		contacto: {
			email: "luis@escuela.com",
			telefono: "555-2222"
		},
		promedio: 7.8
	},
	{
		nombre: "María Gómez",
		edad: 19,
		activo: true,
		cursos: ["Física", "Programación"],
		contacto: {
			email: "maria@escuela.com",
			telefono: "555-3333"
		},
		promedio: 8.7
	},
	{
		nombre: "Carlos Díaz",
		edad: 21,
		activo: true,
		cursos: ["Literatura", "Arte"],
		contacto: {
			email: "carlos@escuela.com",
			telefono: "555-4444"
		},
		promedio: 8.0
	},
	{
		nombre: "Sofía Ramírez",
		edad: 17,
		activo: false,
		cursos: ["Matemáticas", "Inglés", "Música"],
		contacto: {
			email: "sofia@escuela.com",
			telefono: "555-5555"
		},
		promedio: 9.5
	}
]);

// ========================================
// CONSULTAS CON find()
// ========================================

// A) Traer todos los estudiantes
use('escuela');
db.estudiantes.find();

// B) Buscar por condición (edad mayor o igual a 19)
use('escuela');
db.estudiantes.find({ edad: { $gte: 19 } });

// C) Buscar solo estudiantes activos
use('escuela');
db.estudiantes.find({ activo: true });

// D) Filtrar por curso (si el valor está dentro del array cursos)
use('escuela');
db.estudiantes.find({ cursos: "Matemáticas" });

// E) Proyección: mostrar solo nombre y promedio (ocultando _id)
use('escuela');
db.estudiantes.find({}, { _id: 0, nombre: 1, promedio: 1 });

// ========================================
// CONSULTAS CON findOne()
// ========================================

// A) Obtener un solo documento que cumpla la condición
//TU nombre aqui
use('escuela');
db.estudiantes.findOne({ nombre: "María Gómez" });

// B) Obtener un documento activo con mayor promedio (ordenando)
use('escuela');
db.estudiantes.findOne(
	{ activo: true },
	{ sort: { promedio: -1 } }
);
