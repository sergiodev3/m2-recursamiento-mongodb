// Conectarse a MongoDB y crear una base de datos llamada "mi_base_de_datos"
use('mi_base_de_datos');

// Crear una colección llamada "usuarios" 
db.createCollection('usuarios');

// Insertar un documento en la colección "usuarios"
db.usuarios.insertOne(
    {   nombre: "Alex", 
        edad: 25 
    }
);

// ========================================
// EJEMPLOS CON MÁS TIPOS DE DATOS
// ========================================

use('mi_base_de_datos');
// Ejemplo 1: Usuario con tipos de datos variados
db.usuarios.insertOne({
    nombre: "María García",
    edad: 30,
    email: "maria@ejemplo.com",
    activo: true,                           // Boolean
    saldoCuenta: 1500.75,                   // Number (Float)
    fechaRegistro: new Date(),              // Date (fecha actual)
    fechaNacimiento: new Date("1994-03-15"), // Date (fecha específica)
    genero: "Femenino",
    pais: "España"
    });

// Ejemplo 2: Usuario con Array de datos
db.usuarios.insertOne({
    nombre: "Carlos Rodríguez",
    edad: 28,
    email: "carlos@ejemplo.com",
    activo: true,
    hobbies: ["fútbol", "lectura", "videojuegos", "cocinar"], // Array de strings
    idiomas: ["Español", "Inglés", "Francés"],                // Array de strings
    numerosTelefono: ["+34 600 123 456", "+34 900 654 321"]   // Array de strings
});

// Ejemplo 3: Usuario con subdocumentos (objetos embebidos)
db.usuarios.insertOne({
    nombre: "Ana López",
    edad: 35,
    email: "ana@ejemplo.com",
    direccion: {                            // Objeto embebido
        calle: "Calle Mayor",
        numero: 123,
        ciudad: "Madrid",
        codigoPostal: "28013",
        pais: "España"
    },
    contactoEmergencia: {                   // Otro objeto embebido
        nombre: "Pedro López",
        relacion: "Hermano",
        telefono: "+34 600 999 888"
    }
});

// Ejemplo 4: Usuario con Array de objetos
db.usuarios.insertOne({
    nombre: "Luis Martínez",
    edad: 40,
    email: "luis@ejemplo.com",
    historialCompras: [                     // Array de objetos
        {
            fecha: new Date("2024-01-15"),
            producto: "Laptop",
            precio: 899.99,
            cantidad: 1
        },
        {
            fecha: new Date("2024-02-20"),
            producto: "Mouse",
            precio: 25.50,
            cantidad: 2
        },
        {
            fecha: new Date("2024-03-10"),
            producto: "Teclado",
            precio: 75.00,
            cantidad: 1
        }
    ],
    totalGastado: 1026.49
});

// Ejemplo 5: Usuario con datos nulos y opcionales
db.usuarios.insertOne({
    nombre: "Sandra Torres",
    edad: 27,
    email: "sandra@ejemplo.com",
    telefono: null,                         // Null explícito
    direccionSecundaria: null,
    fechaBaja: null,
    activo: true,
    suscripcionNewsletter: false
});

// Ejemplo 6: Usuario completo con múltiples tipos
db.usuarios.insertOne({
    nombre: "Roberto Fernández",
    edad: 45,
    email: "roberto@ejemplo.com",
    activo: true,
    esAdmin: false,                         // Boolean
    puntos: 8500,                           // Integer
    calificacion: 4.8,                      // Float
    fechaRegistro: new Date("2023-06-10"),
    ultimoAcceso: new Date(),
    etiquetas: ["premium", "verificado", "comprador-frecuente"], // Array
    preferencias: {                         // Objeto embebido
        notificacionesEmail: true,
        notificacionesSMS: false,
        idioma: "es",
        zona: "Europa/Madrid"
    },
    direccion: {
        calle: "Avenida Principal",
        numero: 456,
        piso: "3B",
        ciudad: "Barcelona",
        provincia: "Barcelona",
        codigoPostal: "08001",
        pais: "España",
        coordenadas: {                      // Objeto dentro de objeto
            latitud: 41.3851,
            longitud: 2.1734
        }
    },
    redesSociales: [                        // Array de objetos
        { plataforma: "Twitter", usuario: "@roberto_f" },
        { plataforma: "LinkedIn", usuario: "roberto-fernandez" },
        { plataforma: "Instagram", usuario: "roberto.fdez" }
    ]
});

// Ejemplo 7: Insertar múltiples usuarios a la vez
db.usuarios.insertMany([
    {
        nombre: "Elena Ruiz",
        edad: 29,
        email: "elena@ejemplo.com",
        activo: true,
        profesion: "Diseñadora Gráfica",
        habilidades: ["Photoshop", "Illustrator", "Figma"]
    },
    {
        nombre: "Miguel Sánchez",
        edad: 33,
        email: "miguel@ejemplo.com",
        activo: true,
        profesion: "Desarrollador Web",
        habilidades: ["JavaScript", "Python", "MongoDB", "React"]
    },
    {
        nombre: "Isabel Moreno",
        edad: 38,
        email: "isabel@ejemplo.com",
        activo: false,
        profesion: "Arquitecta",
        habilidades: ["AutoCAD", "SketchUp", "Revit"]
    }
]);

// ========================================
// BUSCAR TODOS LOS USUARIOS
// ========================================
use('mi_base_de_datos');
db.usuarios.find();
