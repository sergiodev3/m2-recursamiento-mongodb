use('mi_base_de_datos');

db.createCollection('productos');

    // =======================================
// INSERTONE() - INSERTAR UN SOLO DOCUMENTO
// ========================================
// insertOne() se utiliza para insertar un solo documento en una colección de MongoDB. 
// A continuación, se muestra un ejemplo de cómo usar insertOne() para agregar un producto a la colección "productos":

// Ejemplo básico - Solo tipos de datos simples
db.productos.insertOne({
    nombre: "Auriculares",
    precio: 199.99,
    categoria: "Electrónica",
    stock: 200,
    enOferta: true,                         // Boolean
    fechaIngreso: new Date("2024-04-20")
});

// ========================================
// EJEMPLO AVANZADO CON ARRAYS
// ========================================
// MongoDB permite almacenar ARRAYS de diferentes tipos de datos
db.productos.insertOne({
    nombre: "Laptop Gaming Pro",
    precio: 1499.99,
    categoria: "Electrónica",
    stock: 25,
    enOferta: false,
    tags: ["gaming", "alta gama", "RGB", "portátil"],  // Array de strings
    calificaciones: [5, 4, 5, 5, 4, 3, 5],              // Array de números
    coloresDisponibles: ["Negro", "Blanco", "Rojo"],    // Array de strings
    garantiaMeses: 24
});

// ========================================
// EJEMPLO AVANZADO CON OBJETOS EMBEBIDOS
// ========================================
// En MongoDB puedes tener OBJETOS DENTRO DE OBJETOS (documentos embebidos)
// Esto es muy útil para organizar datos relacionados
db.productos.insertOne({
    nombre: "Smartphone Ultra X",
    precio: 899.99,
    categoria: "Electrónica",
    stock: 150,
    enOferta: true,
    descuento: 15,                          // Descuento del 15%
    
    // OBJETO EMBEBIDO - Características técnicas
    especificaciones: {
        pantalla: {                         // Objeto dentro de otro objeto (2 niveles)
            tamanio: 6.7,
            resolucion: "2778 x 1284",
            tipo: "OLED",
            tasaRefresco: 120
        },
        procesador: {                       // Otro objeto dentro de especificaciones
            marca: "Snapdragon",
            modelo: "8 Gen 3",
            nucleos: 8,
            velocidad: 3.2
        },
        camara: {                           // Otro objeto anidado
            principal: 108,
            ultraGranAngular: 12,
            teleobjetivo: 48,
            frontal: 32
        },
        bateria: {
            capacidad: 5000,
            cargaRapida: true,
            potenciaCarga: 120
        },
        memoria: {
            ram: 12,
            almacenamiento: 256
        }
    },
    
    // OBJETO EMBEBIDO - Información del fabricante
    fabricante: {
        nombre: "TechCorp",
        pais: "Corea del Sur",
        sitioWeb: "www.techcorp.com",
        contacto: {                         // Objeto dentro de otro objeto
            email: "ventas@techcorp.com",
            telefono: "+82-2-1234-5678"
        }
    }
});

// ========================================
// EJEMPLO AVANZADO CON ARRAY DE OBJETOS
// ========================================
// Puedes tener un ARRAY que contenga OBJETOS
// Cada objeto dentro del array puede tener su propia estructura
db.productos.insertOne({
    nombre: "Smart TV 4K",
    precio: 699.99,
    categoria: "Electrónica",
    stock: 80,
    
    // Array de objetos - Reseñas de clientes
    resenas: [                              // Array de objetos
        {
            usuario: "Juan Pérez",
            calificacion: 5,
            comentario: "Excelente calidad de imagen",
            fecha: new Date("2024-01-15"),
            verificado: true
        },
        {
            usuario: "María González",
            calificacion: 4,
            comentario: "Muy buena, pero el sonido podría mejorar",
            fecha: new Date("2024-02-20"),
            verificado: true
        },
        {
            usuario: "Carlos Ruiz",
            calificacion: 5,
            comentario: "La mejor TV que he comprado",
            fecha: new Date("2024-03-10"),
            verificado: false
        }
    ],
    
    // Array de objetos - Historial de precios
    historialPrecios: [
        {
            fecha: new Date("2024-01-01"),
            precio: 799.99,
            motivo: "Precio inicial"
        },
        {
            fecha: new Date("2024-02-14"),
            precio: 699.99,
            motivo: "Promoción San Valentín"
        }
    ]
});

// ========================================
// EJEMPLO COMBINADO - ESTRUCTURA COMPLEJA
// ========================================
// Este ejemplo muestra cómo combinar ARRAYS, OBJETOS EMBEBIDOS y OBJETOS DENTRO DE OBJETOS
// en un solo documento. MongoDB permite estructuras muy complejas y flexibles.
db.productos.insertOne({
    nombre: "Consola de Videojuegos NextGen",
    precio: 499.99,
    categoria: "Entretenimiento",
    stock: 200,
    enOferta: false,
    
    // Array simple
    coloresDisponibles: ["Blanco", "Negro", "Edición Especial"],
    
    // Objeto embebido con múltiples niveles
    detalles: {
        hardware: {                         // Nivel 1
            cpu: {                          // Nivel 2
                marca: "AMD",
                modelo: "Zen 4",
                nucleos: 8,
                threads: 16,
                velocidad: {                // Nivel 3
                    base: 3.5,
                    boost: 4.8,
                    unidad: "GHz"
                }
            },
            gpu: {                          // Nivel 2
                modelo: "RDNA 4",
                memoria: 16,
                rayTracing: true,
                rendimiento: {              // Nivel 3
                    teraflops: 12.0,
                    resolucionMaxima: "8K"
                }
            },
            almacenamiento: {               // Nivel 2
                tipo: "SSD NVMe",
                capacidad: 1024,
                velocidadLectura: 7000,
                velocidadEscritura: 5500
            }
        },
        conectividad: {
            wifi: true,
            bluetooth: true,
            ethernet: true,
            usb: {
                cantidad: 4,
                tipo: "USB-C 3.2"
            }
        }
    },
    
    // Array de objetos - Accesorios incluidos
    accesoriosIncluidos: [
        {
            nombre: "Control inalámbrico",
            cantidad: 1,
            color: "Blanco",
            caracteristicas: {              // Objeto dentro del array
                hapticFeedback: true,
                adaptiveTriggers: true,
                duracionBateria: 12
            }
        },
        {
            nombre: "Cable HDMI 2.1",
            cantidad: 1,
            longitud: 2,
            soporta4K120: true
        }
    ],
    
    // Array de objetos - Juegos compatibles
    juegosPopulares: [
        {
            titulo: "Spider-Man 2",
            genero: "Acción",
            rating: 9.2,
            exclusivo: true
        },
        {
            titulo: "God of War: Ragnarök",
            genero: "Aventura",
            rating: 9.5,
            exclusivo: true
        }
    ],
    
    // Objeto con información de envío
    envio: {
        peso: 4.5,
        dimensiones: {
            largo: 39,
            ancho: 10,
            alto: 26,
            unidad: "cm"
        },
        envioGratis: true,
        tiempoEntrega: {
            minimo: 2,
            maximo: 5,
            unidad: "días"
        }
    },
    
    fechaLanzamiento: new Date("2023-11-10")
});


// ========================================
// INSERTMANY() - INSERTAR MÚLTIPLES DOCUMENTOS
// ========================================
// insertMany() se utiliza para insertar múltiples documentos en una colección de MongoDB. 
// Todos los documentos se pasan dentro de un array [ ]

db.productos.insertMany([
    {
        nombre: "Mouse Inalámbrico",
        precio: 29.99,
        categoria: "Accesorios",
        stock: 500,
        enOferta: true,
        descuento: 10,
        
        // Objeto embebido
        especificaciones: {
            conexion: "Bluetooth 5.0",
            bateria: "Recargable",
            dpi: 2400,
            botones: 6
        },
        
        // Array simple
        colores: ["Negro", "Plata", "Azul"],
        
        // Array de objetos
        proveedores: [
            { nombre: "Proveedor A", precio: 15.00, ciudad: "USA" },
            { nombre: "Proveedor B", precio: 14.50, ciudad: "China" }
        ]
    },
    {
        nombre: "Teclado Mecánico RGB",
        precio: 89.99,
        categoria: "Accesorios",
        stock: 150,
        enOferta: false,
        
        especificaciones: {
            switches: "Cherry MX Red",
            retroiluminacion: "RGB",
            teclado: "Español",
            conexion: "USB-C",
            teclas: 104,
            soporte: {                      // Objeto dentro de objeto
                windows: true,
                mac: true,
                linux: true
            }
        },
        
        garantia: {
            duracion: 24,
            tipo: "Internacional",
            cobertura: ["defectos de fabricación", "switches", "retroiluminación"]
        }
    },
    {
        nombre: "Monitor 27 pulgadas",
        precio: 329.99,
        categoria: "Pantallas",
        stock: 75,
        
        especificaciones: {
            tamanio: 27,
            resolucion: "2560 x 1440",
            panel: "IPS",
            tasaRefresco: 144,
            tiempoRespuesta: 1,
            puertos: {                      // Objeto embebido
                hdmi: 2,
                displayPort: 1,
                usb: 4
            },
            ajustes: {                      // Objeto embebido
                altura: true,
                inclinacion: true,
                rotacion: true,
                pivot: true
            }
        },
        
        // Array de objetos - Premios recibidos
        premios: [
            { 
                nombre: "Best Monitor 2024", 
                organizacion: "TechReview",
                fecha: new Date("2024-03-01")
            },
            { 
                nombre: "Editor's Choice", 
                organizacion: "PCWorld",
                fecha: new Date("2024-02-15")
            }
        ],
        
        certificaciones: ["FreeSync", "G-Sync Compatible", "HDR400"]
    }
]);

// ========================================
// RESUMEN DE CONCEPTOS
// ========================================
// 1. TIPOS DE DATOS SIMPLES: String, Number, Boolean, Date, null
// 2. ARRAYS: Listas de valores [1, 2, 3] o ["a", "b", "c"]
// 3. OBJETOS EMBEBIDOS: { clave: valor } dentro de un documento
// 4. OBJETOS ANIDADOS: Objetos dentro de otros objetos (múltiples niveles)
// 5. ARRAY DE OBJETOS: Arrays que contienen objetos [{}, {}, {}]
// 
// MongoDB es FLEXIBLE y permite estructuras tan simples o complejas como necesites.