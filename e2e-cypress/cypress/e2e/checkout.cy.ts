import checkout from "../fixtures/checkout.json";
import { PurchaseProductsUseCase } from "../../src/application/PurchaseProductsUseCase";
import { SauceDemoShopAdapter } from "../../src/infrastructure/cypress/SauceDemoShopAdapter";

describe("Compra E2E en saucedemo.com (arquitectura hexagonal)", () => {
  // Composition root: se inyecta el adaptador concreto (Cypress) en el caso de uso.
  const shop = new SauceDemoShopAdapter();
  const purchase = new PurchaseProductsUseCase(shop);

  beforeEach(() => {
    // Aislamiento: saucedemo persiste el carrito en localStorage; limpiar
    // garantiza que la prueba sea reproducible en re-ejecuciones manuales.
    cy.clearCookies();
    cy.clearAllLocalStorage();
    cy.clearAllSessionStorage();
  });

  it("un cliente compra dos productos y completa el pedido", () => {
    // Paso 1-2: autenticarse y agregar dos productos al carrito.
    purchase.addProductsToCart(checkout.user, checkout.products);
    shop.cartItemCount().should("eq", checkout.products.length);

    // Paso 3: visualizar el carrito y verificar su contenido.
    shop.openCart();
    shop.cartProductNames().should((names) => {
      expect(names).to.have.length(checkout.products.length);
      checkout.products.forEach((product) =>
        expect(names).to.include(product.name)
      );
    });

    // Paso 4-5: completar el formulario y finalizar la compra.
    purchase.completeCheckout(checkout.buyer);

    // Verificacion final: confirmacion del pedido.
    shop.orderConfirmationMessage().should((message) => {
      expect(message.toUpperCase()).to.contain("THANK YOU FOR YOUR ORDER");
    });
  });
});
