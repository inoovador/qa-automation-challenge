import { Credentials } from "../domain/model/Credentials";
import { Customer } from "../domain/model/Customer";
import { Product } from "../domain/model/Product";
import { ShopPort } from "../domain/ports/ShopPort";

/**
 * Capa de APLICACION. Caso de uso: compra de productos por un cliente.
 *
 * Depende UNICAMENTE del puerto `ShopPort` (inyectado por constructor), nunca
 * de Cypress ni de selectores: es la regla central de la arquitectura
 * hexagonal. Agrupa los pasos de negocio en operaciones cohesivas para que el
 * test lea como una intencion y pueda intercalar verificaciones entre ellas.
 */
export class PurchaseProductsUseCase {
  constructor(private readonly shop: ShopPort) {}

  /** Autentica al cliente y agrega los productos indicados al carrito. */
  addProductsToCart(credentials: Credentials, products: Product[]): void {
    this.shop.signIn(credentials);
    products.forEach((product) => this.shop.addProductToCart(product));
  }

  /** Desde el carrito, completa el checkout hasta confirmar el pedido. */
  completeCheckout(customer: Customer): void {
    this.shop.proceedToCheckout();
    this.shop.provideCustomerInfo(customer);
    this.shop.placeOrder();
  }
}
