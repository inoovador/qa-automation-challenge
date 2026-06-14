Ejercicio E2E - Flujo de compra en saucedemo.com
Cypress 14 + TypeScript, con arquitectura hexagonal.


Opción desarrollada

Opción 2: prueba automatizada del flujo de compra en
https://www.saucedemo.com/ que incluye:

  - Login con standard_user / secret_sauce
  - Agregar dos productos al carrito
  - Visualizar el carrito
  - Completar el formulario de compra
  - Finalizar la compra hasta la confirmación "THANK YOU FOR YOUR ORDER"


Requisitos

  - Node.js 18 o superior (probado en v24.11.0) y npm
  - Conexión a internet (la prueba corre contra el sitio real)


Cómo ejecutar

  1. Entrar a la carpeta e2e-cypress
  2. npm install                (descarga Cypress la primera vez)
  3. npm run typecheck          (opcional, valida tipos sin abrir el navegador)
  4. npm test                   (headless; usar "npm run open" para modo interactivo)

El reporte HTML queda en cypress/reports/index.html.


Arquitectura

El dominio y la aplicación no conocen Cypress; solo el adaptador lo usa.

  src/domain/model       entidades puras: Credentials, Product, Customer
  src/domain/ports       ShopPort, la interfaz que necesita la aplicación
  src/application        PurchaseProductsUseCase, el caso de uso de compra
  src/infrastructure     SauceDemoShopAdapter, único punto que toca Cypress
  cypress/e2e            el test: inyecta el adaptador en el caso de uso

Si cambia la UI o el driver, solo se toca el adaptador.


Resultado esperado

  1 passing — "un cliente compra dos productos y completa el pedido"
