/**
 * Capa de DOMINIO. Credenciales de acceso de un cliente.
 * Modelo puro: no conoce Cypress ni ningun detalle de infraestructura.
 */
export interface Credentials {
  readonly username: string;
  readonly password: string;
}
