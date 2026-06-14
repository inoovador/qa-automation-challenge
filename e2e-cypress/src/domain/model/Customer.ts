/**
 * Capa de DOMINIO. Datos del cliente requeridos para completar la compra.
 */
export interface Customer {
  readonly firstName: string;
  readonly lastName: string;
  readonly postalCode: string;
}
