import { Credentials } from "../model/Credentials";
import { Customer } from "../model/Customer";
import { Product } from "../model/Product";

/**
 * PUERTO DE SALIDA (driven port).
 *
 * La capa de aplicacion expresa, a traves de esta interfaz, TODO lo que
 * necesita de una "tienda" para ejecutar el caso de uso de compra, sin
 * conocer la tecnologia que lo implementa. Un adaptador de infraestructura
 * (p. ej. Cypress sobre saucedemo.com) provee la implementacion concreta.
 *
 * Las acciones devuelven `void`; las consultas devuelven `Cypress.Chainable`
 * porque el unico backend previsto es web vía Cypress: esa es la frontera
 * explicita de este hexagono. Las aserciones se realizan en el test sobre
 * el valor que devuelven las consultas (el puerto no afirma, solo informa).
 */
export interface ShopPort {
  signIn(credentials: Credentials): void;
  addProductToCart(product: Product): void;
  cartItemCount(): Cypress.Chainable<number>;
  openCart(): void;
  cartProductNames(): Cypress.Chainable<string[]>;
  proceedToCheckout(): void;
  provideCustomerInfo(customer: Customer): void;
  placeOrder(): void;
  orderConfirmationMessage(): Cypress.Chainable<string>;
}
