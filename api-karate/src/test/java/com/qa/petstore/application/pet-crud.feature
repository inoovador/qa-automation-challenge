Feature: Ciclo de vida CRUD de una mascota en PetStore

  # Capa de APLICACION. Describe el caso de uso en lenguaje de negocio y
  # delega cada interaccion con el servicio externo en el adaptador
  # (pet-api-client.feature). No contiene detalles de HTTP: solo orquestacion
  # y aserciones sobre el resultado.

  Background:
    * def client = 'classpath:com/qa/petstore/adapters/pet-api-client.feature'
    * def PetFactory = call read('classpath:com/qa/petstore/domain/pet-factory.js')
    * def newPet = PetFactory.aPet()
    * def petId = newPet.id

  Scenario: alta, consulta, venta, busqueda por estatus y baja de una mascota
    # 1. Alta (POST /pet)
    * def created = call read(client + '@createPet') { pet: '#(newPet)' }
    * match created.responseStatus == 200
    * match created.response.id == petId
    * match created.response.name == 'Rex'
    * match created.response.status == 'available'
    * match created.response.category == { id: 1, name: 'dogs' }
    * match created.response.tags == [{ id: 1, name: 'friendly' }]

    # 2. Consulta por id (GET /pet/{id})
    * def fetched = call read(client + '@getPet') { petId: '#(petId)', untilStatus: 200 }
    * match fetched.response.id == petId
    * match fetched.response.name == 'Rex'
    * match fetched.response.status == 'available'

    # 3. Venta: actualizar nombre + estatus a "sold" (PUT /pet)
    * def soldPet = PetFactory.markAsSold(newPet, 'Rex Updated')
    * def updated = call read(client + '@updatePet') { pet: '#(soldPet)' }
    * match updated.responseStatus == 200
    * match updated.response.id == petId
    * match updated.response.name == 'Rex Updated'
    * match updated.response.status == 'sold'

    # 4a. Busqueda por estatus (GET /pet/findByStatus?status=sold)
    #     Valida que el filtro funciona: arreglo no vacio y cada item es "sold".
    * def byStatus = call read(client + '@findByStatus') { status: 'sold' }
    * match byStatus.responseStatus == 200
    * match each byStatus.response contains { status: 'sold' }

    # 4b. Verificacion AUTORITATIVA por id (findByStatus es eventual; el GET
    #     por id confirma de forma determinista que NUESTRA mascota esta "sold").
    * def confirmed = call read(client + '@getSoldPet') { petId: '#(petId)' }
    * match confirmed.response.id == petId
    * match confirmed.response.name == 'Rex Updated'
    * match confirmed.response.status == 'sold'

    # 5. Baja (DELETE /pet/{id}) -> cierra el CRUD
    * def deleted = call read(client + '@deletePet') { petId: '#(petId)' }
    * match deleted.responseStatus == 200

    # 6. Camino negativo: la mascota ya no existe (GET -> 404)
    * def gone = call read(client + '@getPet') { petId: '#(petId)', untilStatus: 404 }
    * match gone.responseStatus == 404

  Scenario: la respuesta de alta cumple el contrato (schema)
    * def created = call read(client + '@createPet') { pet: '#(newPet)' }
    * match created.responseStatus == 200
    * match created.response ==
      """
      {
        id: '#(petId)',
        name: '#(newPet.name)',
        photoUrls: '#[] #string',
        status: '#regex available|pending|sold',
        tags: '##array',
        category: '##object'
      }
      """
