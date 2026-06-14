@ignore
Feature: Adaptador (driven adapter) del API de PetStore

  # Esta feature NO se ejecuta de forma directa (@ignore). Encapsula CADA
  # operacion HTTP contra el servicio externo como una operacion reutilizable
  # que la capa de aplicacion invoca por su tag (call read('...@operacion')).
  # Asi el "que" (escenario de negocio) queda separado del "como" (HTTP).

  @createPet
  Scenario: crear una mascota
    Given url baseUrl
    And path 'pet'
    And request pet
    When method post

  @updatePet
  Scenario: actualizar una mascota
    Given url baseUrl
    And path 'pet'
    And request pet
    When method put

  @getPet
  Scenario: obtener una mascota por id (reintenta hasta el status esperado)
    Given url baseUrl
    And path 'pet', petId
    And retry until responseStatus == untilStatus
    When method get

  @getSoldPet
  Scenario: obtener una mascota por id reintentando hasta que su status sea "sold"
    Given url baseUrl
    And path 'pet', petId
    And retry until responseStatus == 200 && response.status == 'sold'
    When method get

  @findByStatus
  Scenario: buscar mascotas por estatus (reintenta hasta obtener resultados)
    Given url baseUrl
    And path 'pet', 'findByStatus'
    And param status = status
    And retry until responseStatus == 200 && response.length > 0
    When method get

  @deletePet
  Scenario: eliminar una mascota por id
    Given url baseUrl
    And path 'pet', petId
    When method delete
