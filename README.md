# QA Automation Challenge — E2E + APIs

Resolución del reto técnico de QA: un ejercicio de **automatización E2E** y un ejercicio de **automatización de APIs**, cada uno desarrollado con su herramienta y empaquetado en este único repositorio.

| Ejercicio | Opción desarrollada | Herramienta | Objetivo |
|-----------|---------------------|-------------|----------|
| **E2E**   | Opción 2 — `saucedemo.com` | Cypress 14 + TypeScript (hexagonal) | Flujo de compra: login → 2 productos → carrito → checkout → confirmación |
| **APIs**  | Opción 2 — PetStore (`pet`) | Karate 1.4.1 (capas dominio/aplicación/adaptador) | CRUD de mascota: crear → consultar → actualizar a `sold` → consultar por estatus → eliminar |

Ambos ejercicios aplican **arquitectura hexagonal (Ports & Adapters)**: el caso de uso de negocio no conoce la tecnología; los detalles (Cypress / HTTP) viven en un adaptador aislado.

---

## Estructura del repositorio

```
qa-automation-challenge/
├── e2e-cypress/                Ejercicio E2E (Cypress + TypeScript, hexagonal)
│   ├── src/
│   │   ├── domain/             entidades puras + puerto (ShopPort)
│   │   ├── application/        caso de uso (PurchaseProductsUseCase)
│   │   └── infrastructure/     adaptador Cypress (SauceDemoShopAdapter)
│   ├── cypress/e2e/            test = composition root
│   ├── readme.txt              → instrucciones paso a paso de ejecución
│   └── conclusiones.txt        → hallazgos y conclusiones
└── api-karate/                 Ejercicio de APIs (Karate + JUnit5 + Maven)
    ├── src/test/java/com/qa/petstore/
    │   ├── application/        pet-crud.feature (escenarios de negocio)
    │   ├── adapters/           pet-api-client.feature (cliente HTTP)
    │   └── domain/             pet-factory.js (entidad Pet)
    ├── readme.txt              → instrucciones paso a paso de ejecución
    └── conclusiones.txt        → hallazgos y conclusiones
```

---

## E2E — Cypress (saucedemo.com)

**Requisitos:** Node.js 18+ y npm.

```bash
cd e2e-cypress
npm install
npm test          # cypress run (headless)
```

Reporte HTML: `e2e-cypress/cypress/reports/index.html`

Resultado:

```
Flujo E2E de compra en saucedemo.com
  √ Compra dos productos y finaliza hasta la confirmación del pedido
1 passing
```

Detalle completo en [`e2e-cypress/readme.txt`](e2e-cypress/readme.txt).

---

## APIs — Karate (PetStore Swagger v2)

**Requisitos:** JDK 17 y Apache Maven 3.8+.

```bash
cd api-karate
mvn test
```

Reporte HTML: `api-karate/target/karate-reports/karate-summary.html`

Resultado:

```
Tests run: 2, Failures: 0, Errors: 0, Skipped: 0
BUILD SUCCESS
```

Endpoints probados (`https://petstore.swagger.io/v2`):

| Caso | Método | Endpoint |
|------|--------|----------|
| Añadir mascota | `POST` | `/pet` |
| Consultar por ID | `GET` | `/pet/{id}` |
| Actualizar nombre + estatus `sold` | `PUT` | `/pet` |
| Consultar por estatus | `GET` | `/pet/findByStatus?status=sold` |
| Eliminar mascota (cierra el CRUD) | `DELETE` | `/pet/{id}` |
| Verificar borrado (camino negativo) | `GET` | `/pet/{id}` → `404` |

Los 4 pasos requeridos por la Opción 2 se cubren íntegros; se añaden `DELETE` + verificación `404` para completar el ciclo CRUD y aportar una prueba de camino negativo.

Detalle completo en [`api-karate/readme.txt`](api-karate/readme.txt).

---

## Arquitectura hexagonal (Ports & Adapters)

Ambos ejercicios separan el **negocio** de la **infraestructura**, aplicando inversión de dependencias:

| Capa | E2E (Cypress + TS) | API (Karate) |
|------|--------------------|--------------|
| **Dominio** | entidades `Credentials`/`Product`/`Customer` | `pet-factory.js` (entidad `Pet`) |
| **Puerto** | `ShopPort` (interfaz) | tags de operación del adaptador |
| **Aplicación** | `PurchaseProductsUseCase` (sin Cypress) | `pet-crud.feature` (sin HTTP) |
| **Adaptador** | `SauceDemoShopAdapter` (única clase con `cy`) | `pet-api-client.feature` (única con HTTP) |

Beneficio: un cambio de UI o de contrato HTTP se aísla en el adaptador; dominio y aplicación no se tocan.

## Otras decisiones técnicas

- **E2E:** TypeScript `strict` + `typecheck`, localizadores estables vía `data-test`, aserciones de URL por transición, aislamiento de estado (`localStorage`), datos en fixture JSON, reporte Mochawesome con capturas.
- **APIs:** `id` dinámico por ejecución, `retry until` configurado (count/interval) para tolerar la latencia eventual del mock, verificación autoritativa del estatus vía `GET /pet/{id}`, `DELETE` + verificación `404` (camino negativo) y prueba de contrato (schema).

> Ambas suites se ejecutan contra los sitios/servicios reales y pasan en verde.
