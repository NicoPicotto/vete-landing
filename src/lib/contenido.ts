// Contenido compartido por la página, los datos estructurados (JSON-LD) y /llms.txt.
// Solo funciones que la app tiene hoy (ver CLAUDE.md: "Qué hace la app HOY").
import { DIAS_DE_PRUEBA } from './precios';
import { DIAS_CONSERVACION_TRAS_BAJA } from './legal';

export const NOMBRE = 'Hocico';
export const BAJADA = 'Gestión simple para veterinarias';
export const DESCRIPCION =
  `Historia clínica, turnos, vacunas, ventas, stock y cuentas corrientes de tu veterinaria en un solo lugar. Probalo ${DIAS_DE_PRUEBA} días gratis, sin tarjeta.`;
export const EMAIL = 'hola@hocico.ar';

export const FUNCIONALIDADES = [
  {
    icon: 'clipboard-list',
    titulo: 'Ficha de cada paciente',
    texto: 'Historia clínica con peso, temperatura y hora, un estudio adjunto en PDF o imagen, y el historial de vacunas y desparasitaciones.',
  },
  {
    icon: 'calendar-days',
    titulo: 'Turnos',
    texto: 'Agenda de día, semana y mes que avisa si el horario está ocupado. Del turno pasás a la consulta con un click.',
  },
  {
    icon: 'bell',
    titulo: 'Recordatorios',
    texto: 'Refuerzos y controles que programás desde la consulta. Ves a quién contactar esta semana y reprogramás en un toque.',
  },
  {
    icon: 'receipt',
    titulo: 'Ventas y cuenta corriente',
    texto: 'Productos o ítems sueltos (un baño, una consulta), descuentos y recargo por método de pago. Lo que no se paga queda en la cuenta del tutor, con pagos parciales.',
  },
  {
    icon: 'message-circle',
    titulo: 'Estado de cuenta por WhatsApp',
    texto: 'El saldo de cada tutor, listo para copiar y mandar con tu alias para transferir. Y mensajes rápidos para lo de todos los días.',
  },
  {
    icon: 'package',
    titulo: 'Stock',
    texto: 'Productos con stock ideal y alertas de reposición. Admite cantidades con decimales.',
  },
  {
    icon: 'layout-dashboard',
    titulo: 'Dashboard',
    texto: 'Turnos de hoy, próximos recordatorios, deuda total y cómo vienen las ventas y la cobranza mes a mes.',
  },
  {
    icon: 'clock',
    titulo: 'Fácil de empezar',
    texto: 'Te registrás, ponés el nombre de tu clínica y listo. Cada sección tiene una guía corta la primera vez que entrás.',
  },
];

// Máximo seis ítems (regla de PricingCard del sistema de diseño).
export const PLAN_INCLUYE = [
  'Clientes y pacientes ilimitados',
  'Historia clínica, vacunas y desparasitaciones',
  'Turnos y recordatorios de refuerzos y controles',
  'Ventas, cuenta corriente y estado de cuenta para WhatsApp',
  'Productos y stock con alertas de reposición',
  'Soporte por email',
];

export const FAQS = [
  {
    q: '¿Tengo que instalar algo?',
    a: 'No. Hocico funciona en el navegador: computadora, tablet o celular.',
  },
  {
    q: '¿Cuánto tardo en empezar?',
    a: 'Un minuto: te registrás, ponés el nombre de tu clínica y listo. Cada sección tiene una guía corta la primera vez que entrás.',
  },
  {
    q: 'Ya uso otro sistema. ¿Puedo traer mis datos?',
    a: `Sí. Escribinos a ${EMAIL} contándonos qué sistema usás y qué datos tenés (clientes, mascotas, historias clínicas). Somos desarrolladores: buscamos la forma de pasar tu información a Hocico para que no arranques de cero.`,
  },
  {
    q: '¿Puedo usarlo desde varias computadoras?',
    a: 'Sí. Con tu cuenta entrás desde la PC de recepción, la del consultorio o el celular, al mismo tiempo.',
  },
  {
    q: '¿Cómo llevo las deudas de mis clientes?',
    a: 'Cada tutor tiene su cuenta corriente: lo que no se paga en el momento queda anotado, registrás pagos parciales y copiás el estado de cuenta listo para WhatsApp, con tu alias para transferir.',
  },
  {
    q: '¿Me ayuda a no olvidarme de los refuerzos y controles?',
    a: 'Sí. Cargás recordatorios desde la consulta (por ejemplo, la antirrábica en un año) y Hocico te muestra a quién contactar esta semana. Los mensajes los mandás vos, con plantillas listas para copiar.',
  },
  {
    q: '¿Se puede usar Hocico con inteligencia artificial?',
    a: `Sí. Podemos conectar Hocico con tu asistente de IA (por ejemplo, Claude) para que le preguntes cosas como "¿quién tiene vacunas pendientes esta semana?" o le pidas que registre una consulta. Lo configuramos a pedido: escribinos a ${EMAIL}.`,
  },
  {
    q: '¿Mis datos están seguros?',
    a: 'Cada clínica tiene sus datos aislados a nivel de base de datos, la conexión va cifrada, los estudios adjuntos se guardan en un espacio privado y hay copias de seguridad diarias.',
  },
  {
    q: '¿Los datos son míos? ¿Me puedo ir cuando quiera?',
    a: `Sí y sí. No hay permanencia ni renovación automática. Si dejás de usarlo, conservamos tus datos ${DIAS_CONSERVACION_TRAS_BAJA} días por si volvés y podés pedirnos una copia.`,
  },
  {
    q: `¿Qué pasa cuando terminan los ${DIAS_DE_PRUEBA} días de prueba?`,
    a: 'Elegís el plan mensual o anual y pagás con MercadoPago. Si pagás antes de que termine la prueba, no perdés los días que te quedan.',
  },
];
