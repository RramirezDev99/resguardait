/**
 * Fecha de un artículo en español. Las fechas del blog no llevan hora y se leen como
 * medianoche UTC: sin fijar la zona, al compilar en México saldrían un día antes.
 */
export const formatDate = (date: Date) =>
  date.toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
