// ========================================
// CASOS REALES: deleteOne() y deleteMany()
// ========================================
// Base de datos: negocio_demo
// Colecciones: usuarios, productos, pedidos, sesiones, notificaciones

use('negocio_demo');

// ========================================
// CREAR COLECCIONES
// ========================================
db.createCollection('usuarios');
db.createCollection('productos');
db.createCollection('pedidos');
db.createCollection('sesiones');
db.createCollection('notificaciones');

// Limpiar para ejecutar varias veces
db.usuarios.deleteMany({});
db.productos.deleteMany({});
db.pedidos.deleteMany({});
db.sesiones.deleteMany({});
db.notificaciones.deleteMany({});

// ========================================
// CASO 1: Eliminar una cuenta de usuario (Hard Delete + GDPR)
// ========================================

db.usuarios.insertMany([
	{
		usuarioId: "u001",
		nombre: "María García",
		email: "maria@example.com",
		activo: true,
		fechaRegistro: new Date("2023-01-15")
	},
	{
		usuarioId: "u002",
		nombre: "Carlos López",
		email: "carlos@example.com",
		activo: true,
		fechaRegistro: new Date("2023-03-20")
	},
	{
		usuarioId: "u003",
		nombre: "Admin User",
		email: "admin@example.com",
		activo: true,
		fechaRegistro: new Date("2023-01-01")
	}
]);

db.pedidos.insertMany([
	{
		pedidoId: "p001",
		usuarioId: "u001",
		numeroOrden: "ORD-2024-001",
		total: 1299.98,
		estado: "entregado",
		createdAt: new Date("2024-11-01")
	},
	{
		pedidoId: "p002",
		usuarioId: "u001",
		numeroOrden: "ORD-2024-002",
		total: 549.99,
		estado: "procesando",
		createdAt: new Date("2024-11-05")
	},
	{
		pedidoId: "p003",
		usuarioId: "u002",
		numeroOrden: "ORD-2024-003",
		total: 799.99,
		estado: "entregado",
		createdAt: new Date("2024-11-10")
	}
]);

// María ejerce derecho al olvido (GDPR)
db.usuarios.deleteOne({ usuarioId: "u001" });
db.pedidos.deleteMany({ usuarioId: "u001" });

// Validación
db.usuarios.find({}, { _id: 0 }).pretty();
db.pedidos.find({}, { _id: 0 }).pretty();

// ========================================
// CASO 2: Eliminar un producto descontinuado (Doble filtro seguro)
// ========================================

db.productos.insertMany([
	{
		sku: "APPLE-IP13-PRO",
		nombre: "iPhone 13 Pro",
		precio: 999.99,
		activo: true,
		stock: 45,
		createdAt: new Date("2023-06-10")
	},
	{
		sku: "SAMSUNG-S20",
		nombre: "Samsung Galaxy S20",
		precio: 0.99,
		activo: false,
		stock: 0,
		createdAt: new Date("2022-03-15")
	},
	{
		sku: "APPLE-AIRPODS-MAX",
		nombre: "AirPods Max",
		precio: 549.99,
		activo: true,
		stock: 120,
		createdAt: new Date("2024-12-01")
	}
]);

// Eliminar solo si está inactivo (doble filtro seguro)
db.productos.deleteOne({
	sku: "SAMSUNG-S20",
	activo: false
});

// Validación
db.productos.find({}, { _id: 0 }).pretty();

// ========================================
// CASO 3: Soft Delete como alternativa segura (patrón recomendado)
// ========================================

// Reinsertar pedidos para este caso
db.pedidos.deleteMany({});

db.pedidos.insertMany([
	{
		pedidoId: "p001",
		usuarioId: "u001",
		numeroOrden: "ORD-2024-001",
		total: 1299.98,
		estado: "entregado",
		deleted: false,
		deletedAt: null,
		createdAt: new Date("2024-11-01")
	},
	{
		pedidoId: "p002",
		usuarioId: "u002",
		numeroOrden: "ORD-2024-002",
		total: 549.99,
		estado: "pendiente",
		deleted: false,
		deletedAt: null,
		createdAt: new Date("2024-11-05")
	}
]);

// Soft delete: marcar como eliminado, no eliminar físicamente
db.pedidos.updateOne(
	{ pedidoId: "p001" },
	{
		$set: {
			deleted: true,
			deletedAt: new Date(),
			razonEliminacion: "Cancelado por usuario"
		}
	}
);

// Validación: solo active
db.pedidos.find({ deleted: false }, { _id: 0 }).pretty();

// Validación: admin ve todos incluyendo deleted
db.pedidos.find({}, { _id: 0 }).pretty();

// ========================================
// CASO 4: Limpiar sesiones expiradas (deleteMany + fecha)
// ========================================

db.sesiones.insertMany([
	{
		sesionId: "s001",
		usuarioId: "u001",
		token: "jwt_token_001",
		createdAt: new Date("2024-11-10"),
		expiresAt: new Date("2024-11-11")
	},
	{
		sesionId: "s002",
		usuarioId: "u002",
		token: "jwt_token_002",
		createdAt: new Date("2024-11-01"),
		expiresAt: new Date("2024-11-02")
	},
	{
		sesionId: "s003",
		usuarioId: "u001",
		token: "jwt_token_003",
		createdAt: new Date("2024-11-15"),
		expiresAt: new Date("2024-11-16")
	}
]);

// Limpiar sesiones expiradas
db.sesiones.deleteMany({
	expiresAt: { $lt: new Date() }
});

// Validación
db.sesiones.find({}, { _id: 0 }).pretty();

// ========================================
// CASO 5: Eliminar notificaciones antiguas (Triple filtro)
// ========================================

db.notificaciones.insertMany([
	{
		notificacionId: "n001",
		usuarioId: "u001",
		titulo: "Tu pedido está en camino",
		leida: true,
		createdAt: new Date("2024-10-01")
	},
	{
		notificacionId: "n002",
		usuarioId: "u001",
		titulo: "Te devolvemos dinero",
		leida: true,
		createdAt: new Date("2024-10-10")
	},
	{
		notificacionId: "n003",
		usuarioId: "u001",
		titulo: "Nuevo cupón disponible",
		leida: false,
		createdAt: new Date()
	},
	{
		notificacionId: "n004",
		usuarioId: "u002",
		titulo: "Notificación vieja leída",
		leida: true,
		createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000)
	}
]);

// Purgar notificaciones viejas (>30 días), leídas, del usuario
const hace30Dias = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

db.notificaciones.deleteMany({
	usuarioId: "u001",
	leida: true,
	createdAt: { $lt: hace30Dias }
});

// Validación
db.notificaciones.find({}, { _id: 0 }).pretty();
