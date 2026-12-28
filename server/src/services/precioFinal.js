const IVA = 0.21;

// El margen es un dato comercial: vive en RICOH_MARGEN_PORCENTAJE (server/.env),
// nunca en el código. Sin configurar, precioFinal es null y el panel lo avisa.
export function conPrecioFinal(item, margen = process.env.RICOH_MARGEN_PORCENTAJE) {
  const porcentaje = margen === undefined || margen === "" ? NaN : Number(margen);
  const valido = Number.isFinite(porcentaje) && porcentaje >= 0;
  return {
    ...item,
    precioFinal: valido ? item.precio * (1 + IVA) * (1 + porcentaje / 100) : null,
  };
}
