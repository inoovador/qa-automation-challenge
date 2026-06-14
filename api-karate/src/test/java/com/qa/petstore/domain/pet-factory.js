/**
 * Capa de DOMINIO.
 * Fabrica de entidades "Pet": construye los payloads de negocio sin conocer
 * nada del transporte HTTP (eso vive en la capa de adaptadores). Mantener
 * aqui la forma de la entidad permite reutilizarla y cambiarla en un solo lugar.
 */
function petFactory() {
  var Sys = Java.type('java.lang.System');

  return {
    // Una mascota nueva y disponible, con id unico por ejecucion.
    aPet: function () {
      return {
        id: Sys.currentTimeMillis(),
        name: 'Rex',
        photoUrls: ['https://example.com/rex.jpg'],
        status: 'available',
        category: { id: 1, name: 'dogs' },
        tags: [{ id: 1, name: 'friendly' }],
      };
    },

    // Regla de negocio: marcar una mascota como vendida (cambia nombre y estatus).
    markAsSold: function (pet, newName) {
      return {
        id: pet.id,
        name: newName,
        photoUrls: pet.photoUrls,
        status: 'sold',
      };
    },
  };
}
