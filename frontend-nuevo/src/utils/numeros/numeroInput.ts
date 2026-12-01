/**
 * Valor que toma un input numérico mientras el usuario escribe.
 * "" representa el campo vacío, para poder borrar el 0 inicial o el valor
 * actual sin que se vuelva a pintar un 0 delante (ej: "012").
 */
export type ValorNumerico = number | "";

/**
 * Convierte el texto de un <input type="number"> al estado del formulario.
 * El vacío se conserva como "" (no como 0); cualquier otro texto se
 * convierte a número. La validación y el envío ya trabajan con el valor final.
 */
export const parsearNumeroInput = (valor: string): ValorNumerico =>
    valor === "" ? "" : Number(valor);
