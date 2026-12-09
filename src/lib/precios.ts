// Precios de Hocico en ARS. Deben coincidir con la app:
// supabase/functions/_shared/plans.ts (lo que cobra MercadoPago), BillingView y legalData.
export const PRECIO_MENSUAL = 36000;
export const PRECIO_ANUAL = 360000; // 2 meses sin cargo: 36.000 × 10
export const PRECIO_ANUAL_POR_MES = PRECIO_ANUAL / 12; // 30.000
export const DIAS_DE_PRUEBA = 14;

/** Formato argentino: 36000 → "$ 36.000". */
export const pesos = (monto: number) => `$ ${monto.toLocaleString('es-AR')}`;
