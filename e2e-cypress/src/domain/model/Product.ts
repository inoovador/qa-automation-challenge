/**
 * Capa de DOMINIO. Producto del catalogo.
 * `sku` es el identificador estable del producto; `name` es su nombre visible.
 */
export interface Product {
  readonly sku: string;
  readonly name: string;
}
