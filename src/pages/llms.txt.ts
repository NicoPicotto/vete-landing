import type { APIRoute } from 'astro';
import { NOMBRE, BAJADA, EMAIL, FUNCIONALIDADES, PLAN_INCLUYE, FAQS } from '../lib/contenido';
import { PRECIO_MENSUAL, PRECIO_ANUAL, PRECIO_ANUAL_POR_MES, DIAS_DE_PRUEBA, pesos } from '../lib/precios';
import { APP_URL, REGISTRO_URL, TERMINOS_URL, PRIVACIDAD_URL, INSTAGRAM_URL } from '../lib/links';

// /llms.txt (https://llmstxt.org): resumen en texto plano para asistentes de IA (GEO).
// Se arma con el mismo contenido que la página, así no queda desactualizado.
export const GET: APIRoute = ({ site }) => {
  const texto = `# ${NOMBRE}

> ${NOMBRE} (${BAJADA.toLowerCase()}) es un software de gestión para clínicas veterinarias de Argentina: historia clínica, turnos, vacunas, ventas, stock y cuentas corrientes en un solo lugar. Tiene ${DIAS_DE_PRUEBA} días de prueba gratis, sin tarjeta.

${NOMBRE} se usa desde el navegador, sin instalar nada, en computadora, tablet o celular. Cada cuenta corresponde a una clínica, con un solo usuario. Está en español rioplatense.

## Funcionalidades

${FUNCIONALIDADES.map((f) => `- **${f.titulo}**: ${f.texto}`).join('\n')}

## Precios (en pesos argentinos)

- Plan mensual: ${pesos(PRECIO_MENSUAL)} por mes.
- Plan anual: ${pesos(PRECIO_ANUAL)} por año (equivale a ${pesos(PRECIO_ANUAL_POR_MES)} por mes, 2 meses sin cargo).
- Los dos planes incluyen lo mismo: ${PLAN_INCLUYE.join('; ')}.
- Prueba gratis de ${DIAS_DE_PRUEBA} días, sin tarjeta. El pago es con MercadoPago y los planes no se renuevan solos.

## Preguntas frecuentes

${FAQS.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## Links

- [Sitio](${site!.href}): presentación, capturas de la app y precios.
- [Crear cuenta (prueba de ${DIAS_DE_PRUEBA} días)](${REGISTRO_URL})
- [App](${APP_URL})
- [Términos y condiciones](${new URL(TERMINOS_URL, site).href})
- [Política de privacidad](${new URL(PRIVACIDAD_URL, site).href})
- Contacto: ${EMAIL}
- [Instagram](${INSTAGRAM_URL}): @hocico.oficial
`;
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
