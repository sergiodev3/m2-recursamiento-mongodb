db.coleccion.deleteOne(
  { filtro }    // ¿Cuál documento eliminar?
)

db.coleccion.deleteMany(
  { filtro }    // ¿Cuáles documentos eliminar?
)

$eq       // Igual a un valor exacto
$in       // El campo está dentro de una lista de valores
$lt / $gt // Menor que / Mayor que (útil para fechas y números)
$exists   // El campo existe o no en el documento
$and      // Combina múltiples condiciones
$regex    // Filtra por patrón de texto