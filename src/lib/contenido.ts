// Contenido compartido por la página, los datos estructurados (JSON-LD) y /llms.txt.
// Solo funciones que la app tiene hoy (ver CLAUDE.md: "Qué hace la app HOY").
import { DIAS_DE_PRUEBA } from './precios';

export const NOMBRE = 'Hocico';
export const BAJADA = 'Gestión simple para veterinarias';
export const DESCRIPCION =
  `Historia clínica, turnos, vacunas, ventas, stock y cuentas corrientes de tu veterinaria en un solo lugar. Probalo ${DIAS_DE_PRUEBA} días gratis, sin tarjeta.`;
export const EMAIL = 'hola@hocico.ar';

export const FUNCIONALIDADES = [
  {
    icon: 'clipboard-list',
    titulo: 'Historia clínica',
    texto: 'Cada consulta con peso, temperatura y hora, y un estudio adjunto en PDF o imagen.',
  },
  {
    icon: 'syringe',
    titulo: 'Vacunas y desparasitaciones',
    texto: 'El registro de cada paciente, a mano en el momento de la consulta.',
  },
  {
    icon: 'calendar-days',
    titulo: 'Turnos',
    texto: 'Agenda con vista de día, semana y mes. Te avisa si el horario ya está ocupado.',
  },
  {
    icon: 'receipt',
    titulo: 'Ventas y cuenta corriente',
    texto: 'Descuentos, recargo por método de pago y pagos parciales. Lo que queda sin pagar pasa a la cuenta del tutor.',
  },
  {
    icon: 'package',
    titulo: 'Stock',
    texto: 'Productos con stock ideal y alertas de reposición. Admite cantidades con decimales.',
  },
  {
    icon: 'message-circle',
    titulo: 'Estado de cuenta por WhatsApp',
    texto: 'El saldo de cada tutor, listo para copiar y mandar. Y mensajes rápidos para lo de todos los días.',
  },
];

export const PLAN_INCLUYE = [
  'Clientes y pacientes ilimitados',
  'Historia clínica, vacunas y desparasitaciones',
  'Turnos con vista de día, semana y mes',
  'Ventas, pagos parciales y cuenta corriente',
  'Productos y stock con alertas de reposición',
  'Soporte por email',
];

export const FAQS = [
  {
    q: '¿Tengo que instalar algo?',
    a: 'No. Hocico funciona en el navegador: entrás desde la computadora, la tablet o el celular.',
  },
  {
    q: '¿Puedo pasar los datos de mi sistema actual?',
    a: 'Por ahora no hay importación desde Excel o CSV. Los tutores y pacientes se cargan desde la app.',
  },
  {
    q: '¿Mis datos están seguros?',
    a: 'Cada clínica tiene sus datos aislados: nadie más puede verlos. La conexión con la app va siempre cifrada (HTTPS).',
  },
  {
    q: '¿Cuántas personas pueden usarlo?',
    a: 'Cada cuenta corresponde a una clínica, con un solo usuario. Todavía no hay usuarios ni permisos separados por persona.',
  },
  {
    q: `¿Qué pasa cuando terminan los ${DIAS_DE_PRUEBA} días de prueba?`,
    a: 'Elegís el plan mensual o anual y pagás con MercadoPago. Los planes no se renuevan solos: no se cobra nada sin que lo confirmes.',
  },
];
