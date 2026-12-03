/**
 * Arma el enlace de WhatsApp (wa.me) de forma segura.
 * Se usa al construir la página y también en el navegador (lista de espera).
 */

const MAX_MENSAJE = 1000;

/** Deja solo números y comprueba que el largo sea el de un teléfono internacional. */
export function limpiarTelefono(valor: string): string {
  const digitos = valor.replace(/\D/g, "");
  if (digitos.length < 8 || digitos.length > 15) {
    throw new Error(
      `Número de WhatsApp inválido: debe tener entre 8 y 15 dígitos (tiene ${digitos.length}).`,
    );
  }
  return digitos;
}

/** Quita caracteres de control (salvo saltos de línea) y recorta el largo. */
export function limpiarMensaje(texto: string): string {
  return texto
    .normalize("NFC")
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F\u200B-\u200F\u202A-\u202E]/g, "")
    .slice(0, MAX_MENSAJE);
}

export function enlaceWhatsApp(telefono: string, mensaje: string): string {
  const tel = limpiarTelefono(telefono);
  const texto = encodeURIComponent(limpiarMensaje(mensaje));
  return `https://wa.me/${tel}?text=${texto}`;
}

/** Reemplaza {clave} por su valor. */
export function rellenar(plantilla: string, valores: Record<string, string>): string {
  return plantilla.replace(/\{(\w+)\}/g, (_, k: string) => valores[k] ?? "");
}
