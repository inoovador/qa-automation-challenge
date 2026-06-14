Ejercicio de APIs - CRUD de mascota (PetStore Swagger v2)
Karate 1.4.1 con JUnit 5 y Maven.


Opción desarrollada

Opción 2: usando la documentación de https://petstore.swagger.io/, se prueban
las siguientes operaciones sobre el recurso "pet", identificando entradas y
capturando salidas en cada caso:

  - Añadir una mascota a la tienda              POST /pet
  - Consultar la mascota por id                 GET  /pet/{id}
  - Actualizar el nombre y el estatus a "sold"  PUT  /pet
  - Consultar por estatus                       GET  /pet/findByStatus?status=sold

Base URL: https://petstore.swagger.io/v2


Requisitos

  - JDK 17 (probado en OpenJDK 17.0.17)
  - Maven 3.8 o superior (probado en 3.9.11)
  - Conexión a internet


Cómo ejecutar

  1. Entrar a la carpeta api-karate
  2. mvn test                          (descarga las dependencias la primera vez)
     Para correr solo el runner: mvn test -Dtest=PetCrudRunner

El reporte HTML queda en target/karate-reports/karate-summary.html, con cada
request/response y los tiempos por escenario.


Arquitectura

Separé el "qué se prueba" (negocio) del "cómo se llama al servicio" (HTTP):

  application/pet-crud.feature      escenarios de negocio; orquesta y verifica
  adapters/pet-api-client.feature   encapsula cada llamada HTTP como una
                                    operación reutilizable, invocada por su tag
  domain/pet-factory.js             construye la entidad Pet y sus reglas

Si cambia el contrato HTTP, solo se toca el adaptador.


Qué se valida en cada operación

  POST /pet
    Entrada: pet con id único, nombre, photoUrls, status, category y tags.
    Salida:  200 y el objeto creado (se validan id, nombre, status, category
             y tags).

  GET /pet/{id}
    Entrada: id de la mascota creada.
    Salida:  200 y el objeto (id, nombre, status). Reintenta hasta 200 para
             tolerar la latencia eventual del servicio.

  PUT /pet
    Entrada: pet con nombre "Rex Updated" y status "sold".
    Salida:  200 y el objeto actualizado (id, nombre, status = sold).

  GET /pet/findByStatus?status=sold
    Entrada: status = sold.
    Salida:  200 y un arreglo no vacío en el que cada elemento tiene
             status = sold (se comprueba que el filtro funciona). Como
             confirmación determinista se vuelve a consultar la mascota por id.

  DELETE /pet/{id}  y luego GET /pet/{id}
    Cierra el ciclo CRUD: el DELETE responde 200 y el GET posterior responde
    404 ("Pet not found"), verificando el borrado.

También se incluye un escenario que valida el contrato (schema) de la
respuesta de creación.


Resultado esperado

  Tests run: 2, Failures: 0, Errors: 0  ->  BUILD SUCCESS

Esos 2 son los escenarios de pet-crud.feature: el ciclo CRUD completo y la
validación de contrato.
