import DOMPurify from "dompurify";

// Sanitiza HTML potencialmente inseguro (ej. descripciones de la API).
// Permite solo etiquetas de formato básicas; elimina scripts, onerror, etc.
export function sanitizeHtml(dirty: string): string {
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: ["b", "i", "em", "strong", "p", "ul", "ol", "li", "br", "span"],
    ALLOWED_ATTR: [],
  });
}
