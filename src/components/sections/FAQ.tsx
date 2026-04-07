import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "¿Necesito instalar algo para usar VeteVite?",
    a: "No. VeteVite funciona 100% en el navegador. Accedes desde cualquier computadora, tablet o celular sin instalar ninguna aplicación.",
  },
  {
    q: "¿Puedo importar los datos de mi sistema actual?",
    a: "Sí. Ofrecemos importación de historiales desde hojas de cálculo (Excel/CSV) y desde los sistemas más comunes del sector. El equipo de soporte te acompaña en el proceso.",
  },
  {
    q: "¿Mis datos están seguros?",
    a: "Tus datos están encriptados en reposo y en tránsito. Realizamos backups automáticos diarios y cumplimos con las normativas de privacidad vigentes.",
  },
  {
    q: "¿Cuántos usuarios puede tener mi clínica?",
    a: "Puedes agregar todos los miembros de tu equipo — veterinarios, recepcionistas y auxiliares — con roles y permisos diferenciados.",
  },
  {
    q: "¿Qué pasa cuando termine la beta gratuita?",
    a: "Te avisaremos con anticipación antes de cualquier cobro. Nunca activaremos un plan de pago sin tu confirmación explícita.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-muted/40">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Preguntas frecuentes
          </h2>
          <p className="mt-4 text-muted-foreground">
            Si tu pregunta no está aquí, escríbenos a{" "}
            <a href="mailto:hola@vetevite.com" className="text-primary underline underline-offset-4 hover:text-primary/80">
              hola@vetevite.com
            </a>
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full divide-y divide-border rounded-xl border border-border bg-card shadow-xs">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="px-6">
              <AccordionTrigger className="text-base font-medium py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
