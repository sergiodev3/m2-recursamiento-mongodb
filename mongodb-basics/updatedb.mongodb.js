// ========================================
// EJEMPLOS PRACTICOS: updateOne() y updateMany()
// ========================================
// Base de datos: negocio_demo
// Colecciones: usuarios, productos, notificaciones

// 1) Crear / seleccionar base de datos
use('negocio_demo');

// 2) Crear colecciones
db.createCollection('usuarios');
db.createCollection('productos');
db.createCollection('notificaciones');

// 3) Limpiar datos previos para poder ejecutar el script varias veces
db.usuarios.deleteMany({});
db.productos.deleteMany({});
db.notificaciones.deleteMany({});

			// ========================================
// DATOS INICIALES (1 documento por coleccion)
// Incluyen: string, int, double, bool, date, object
// ========================================

db.usuarios.insertOne({
	usuarioId: "u001",                        // string
	nombre: "Sergio Dev",                    // string
	edad: 31,                                  // int
	email: "sergio@correo.com",             // string
	activo: true,                              // bool
	fechaRegistro: new Date("2026-01-10"),   // date
	perfil: {                                  // object
		ciudad: "Monterrey",
		plan: "pro"
	},
	saldo: 1599.5                              // double
});

db.productos.insertOne({
	sku: "P-100",                            // string
	nombre: "Teclado mecanico",             // string
	categoria: "accesorios",                // string
	stock: 15,                                 // int
	precio: 79.99,                             // double
	activo: true,                              // bool
	fechaAlta: new Date("2026-01-05"),       // date
	proveedor: {                               // object
		nombre: "Tech Supply",
		pais: "Mexico"
	}
});

db.notificaciones.insertOne({
	notificacionId: "n001",                  // string
	usuarioId: "u001",                       // string
	titulo: "Bienvenido a la plataforma",    // string
	prioridad: 1,                              // int
	costoEstimado: 0.0,                        // double
	leida: false,                              // bool
	fechaCreacion: new Date("2026-02-01"),   // date
	metadata: {                                // object
		canal: "email",
		modulo: "onboarding"
	}
});

// Datos extra para demostrar updateMany de forma real
db.productos.insertMany([
	{
		sku: "P-101",
		nombre: "Mouse inalambrico",
		categoria: "accesorios",
		stock: 40,
		precio: 25.5,
		activo: true,
		fechaAlta: new Date("2026-01-06"),
		proveedor: { nombre: "Tech Supply", pais: "Mexico" }
	},
	{
		sku: "P-102",
		nombre: "Monitor 24",
		categoria: "monitores",
		stock: 10,
		precio: 189.9,
		activo: true,
		fechaAlta: new Date("2026-01-07"),
		proveedor: { nombre: "Display Corp", pais: "Colombia" }
	},
	{
		sku: "P-103",
		nombre: "Base refrigerante",
		categoria: "accesorios",
		stock: 22,
		precio: 34.0,
		activo: true,
		fechaAlta: new Date("2026-01-08"),
		proveedor: { nombre: "Tech Supply", pais: "Mexico" }
	}
]);

db.notificaciones.insertMany([
	{
		notificacionId: "n002",
		usuarioId: "u001",
		titulo: "Tu factura esta lista",
		prioridad: 2,
		costoEstimado: 0.0,
		leida: false,
		fechaCreacion: new Date("2026-02-02"),
		metadata: { canal: "app", modulo: "billing" }
	},
	{
		notificacionId: "n003",
		usuarioId: "u001",
		titulo: "Actualizacion de seguridad",
		prioridad: 1,
		costoEstimado: 0.0,
		leida: false,
		fechaCreacion: new Date("2026-02-03"),
		metadata: { canal: "push", modulo: "security" }
	},
	{
		notificacionId: "n004",
		usuarioId: "u002",
		titulo: "Promocion semanal",
		prioridad: 3,
		costoEstimado: 0.0,
		leida: false,
		fechaCreacion: new Date("2026-02-03"),
		metadata: { canal: "email", modulo: "marketing" }
	}
]);

// ========================================
// CASO 1 - Actualizar correo de un usuario (updateOne)
// Uso real: el usuario edita su perfil.
// ========================================
db.usuarios.updateOne(
	{ usuarioId: "u001" },
	{
		$set: {
			email: "sergio.nuevo@correo.com",
			"perfil.actualizadoPor": "usuario"
		}
	}
);

// ========================================
// CASO 2 - Activar/desactivar cuenta (updateOne)
// Uso real: baja en SaaS sin borrar historial.
// ========================================
db.usuarios.updateOne(
	{ usuarioId: "u001" },
	{
		$set: {
			activo: false,
			motivoBaja: "Solicitud del cliente",
			fechaBaja: new Date()
		}
	}
);

// ========================================
// CASO 3 - Incrementar stock de un producto (updateOne)
// Uso real: recepcion de mercancia.
// ========================================
db.productos.updateOne(
	{ sku: "P-100" },
	{
		$inc: { stock: 25 },
		$set: { ultimaEntradaInventario: new Date() }
	}
);

// ========================================
// CASO 4 - Aplicar descuento a una categoria (updateMany)
// Uso real: campana de e-commerce.
// ========================================
db.productos.updateMany(
	{ categoria: "accesorios" },
	{
		$set: {
			enOferta: true,
			descuentoPct: 15,
			fechaOferta: new Date()
		},
		$mul: { precio: 0.85 }
	}
);

// ========================================
// CASO 5 - Marcar notificaciones como leidas (updateMany)
// Uso real: abrir bandeja del usuario.
// ========================================
db.notificaciones.updateMany(
	{ usuarioId: "u001", leida: false },
	{
		$set: {
			leida: true,
			fechaLectura: new Date()
		}
	}
);

// ========================================
// VALIDACION RAPIDA
// ========================================
db.usuarios.find({}, { _id: 0 }).pretty();
db.productos.find({}, { _id: 0 }).sort({ sku: 1 }).pretty();
db.notificaciones.find({}, { _id: 0 }).sort({ notificacionId: 1 }).pretty();

