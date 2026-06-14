import { Credentials } from "../../domain/model/Credentials";
import { Customer } from "../../domain/model/Customer";
import { Product } from "../../domain/model/Product";
import { ShopPort } from "../../domain/ports/ShopPort";

/**
 * ADAPTADOR DE INFRAESTRUCTURA (driven adapter).
 *
 * Implementa `ShopPort` para saucedemo.com usando Cypress. Es el UNICO lugar
 * del proyecto que conoce el navegador, los selectores y la API de `cy`. Si
 * cambiara la UI (o se quisiera otro driver), solo cambia este archivo: el
 * dominio y la aplicacion permanecen intactos.
 *
 * Selectores basados en atributos `data-test`, estables e independientes del
 * estilo. Cada transicion de pagina se verifica por URL.
 */
const selectors = {
  username: '[data-test="username"]',
  password: '[data-test="password"]',
  loginButton: '[data-test="login-button"]',
  pageTitle: '[data-test="title"]',
  addToCart: (sku: string) => `[data-test="add-to-cart-${sku}"]`,
  cartBadge: '[data-test="shopping-cart-badge"]',
  cartLink: '[data-test="shopping-cart-link"]',
  inventoryItemName: '[data-test="inventory-item-name"]',
  checkout: '[data-test="checkout"]',
  firstName: '[data-test="firstName"]',
  lastName: '[data-test="lastName"]',
  postalCode: '[data-test="postalCode"]',
  continue: '[data-test="continue"]',
  finish: '[data-test="finish"]',
  completeHeader: '[data-test="complete-header"]',
} as const;

export class SauceDemoShopAdapter implements ShopPort {
  signIn(credentials: Credentials): void {
    cy.visit("/");
    cy.get(selectors.username).clear().type(credentials.username);
    cy.get(selectors.password).clear().type(credentials.password, { log: false });
    cy.get(selectors.loginButton).click();
    cy.url().should("include", "/inventory.html");
    cy.get(selectors.pageTitle).should("have.text", "Products");
  }

  addProductToCart(product: Product): void {
    cy.get(selectors.addToCart(product.sku)).click();
  }

  cartItemCount(): Cypress.Chainable<number> {
    return cy
      .get(selectors.cartBadge)
      .invoke("text")
      .then((text) => Number(text.trim()));
  }

  openCart(): void {
    cy.get(selectors.cartLink).click();
    cy.url().should("include", "/cart.html");
  }

  cartProductNames(): Cypress.Chainable<string[]> {
    return cy
      .get(selectors.inventoryItemName)
      .then(($items) => $items.toArray().map((el) => el.innerText.trim()));
  }

  proceedToCheckout(): void {
    cy.get(selectors.checkout).click();
    cy.url().should("include", "/checkout-step-one.html");
  }

  provideCustomerInfo(customer: Customer): void {
    cy.get(selectors.firstName).clear().type(customer.firstName);
    cy.get(selectors.lastName).clear().type(customer.lastName);
    cy.get(selectors.postalCode).clear().type(customer.postalCode);
    cy.get(selectors.continue).click();
    cy.url().should("include", "/checkout-step-two.html");
  }

  placeOrder(): void {
    cy.get(selectors.finish).click();
    cy.url().should("include", "/checkout-complete.html");
  }

  orderConfirmationMessage(): Cypress.Chainable<string> {
    return cy
      .get(selectors.completeHeader)
      .invoke("text")
      .then((text) => text.trim());
  }
}
