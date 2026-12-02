import ProductJourney from "@/components/landing/ProductJourney";
import type { Metadata } from "next";
import Link from "next/link";
import BookShowcase from "@/components/products/BookShowcase";
import BookPreview from "@/components/memory-book/BookPreview";
import { GUIDE_SAMPLES } from "@/lib/product-samples";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenText,
  Brain,
  CheckCircle2,
  Flame,
  HeartHandshake,
  Shield,
  Sparkles,
  Users,
  TimerReset,
  Zap,
} from "lucide-react";
import CheckoutButton from "@/components/CheckoutButton";
import {
  BeforeAfterBridge,
  EditorialStoryBand,
  FaqAccordion,
  FeatureGrid,
  FinalCtaCard,
  GuaranteeBlock,
  LandingHero,
  LandingSection,
  ModulesSplitCard,
  OfferBanner,
  PainPointGrid,
  PaymentMethodsStrip,
  SectionHeading,
  StickyMobileCta,
  TestimonialSplit,
  type FaqItem,
  type IconItem,
  type ModuleItem,
  type Testimonial,
  type TrustItem,
} from "@/components/landing";
import { PRODUCTS } from "@/lib/products";

const PDF = PRODUCTS.GUIA_PRACTICA;
const IMPRESA = PRODUCTS.GUIA_PRACTICA_IMPRESA;

const HERO_TRUST: readonly TrustItem[] = [
  { icon: BadgeCheck, label: "80 págs. prácticas" },
  { icon: TimerReset, label: "15 min al día" },
  { icon: HeartHandshake, label: "7 días de garantía" },
];

const PAIN_POINTS: readonly IconItem[] = [
  {
    icon: Flame,
    title: "Crítico interno agresivo",
    text: "Te hablas con dureza y te exiges más de lo que darías a cualquier persona que amas.",
  },
  {
    icon: Brain,
    title: "Ansiedad constante",
    text: "Te cuesta apagar la mente y sientes que todo se acumula al mismo tiempo.",
  },
  {
    icon: Users,
    title: "Desconexión contigo",
    text: "Has dejado tus necesidades en segundo plano para cumplir y sostener a los demás.",
  },
];

const FEATURED_BENEFITS = [
  "Silenciar la mente crítica sin pelear con ella",
  "Reconectar con tu autoestima desde ejercicios prácticos",
  "Gestionar ansiedad y emociones con un método claro",
  "Aplicar un sistema de seguimiento para sostener tu avance",
];

const MODULES: readonly ModuleItem[] = [
  {
    title: "Inteligencia emocional aplicada",
    description:
      "Aprende a identificar, nombrar y responder a tus emociones con más calma y claridad.",
  },
  {
    title: "Rueda de la vida",
    description:
      "Visualiza dónde estás hoy y qué áreas necesitan más atención para recuperar equilibrio.",
  },
  {
    title: "Mindfulness y respiración",
    description:
      "Pequeñas prácticas para bajar la activación y volver al presente en pocos minutos.",
  },
  {
    title: "Diario de gratitud",
    description:
      "Escritura guiada para reordenar tu enfoque interno y reforzar una narrativa más amable.",
  },
];

const INCLUDES: readonly IconItem[] = [
  {
    icon: BookOpenText,
    title: "Guía completa (+80 págs.)",
    text: "Disponible en PDF inmediato o edición impresa física en España.",
  },
  {
    icon: Zap,
    title: "Ejercicios paso a paso",
    text: "Cada bloque aterriza la teoría en actividades concretas para avanzar.",
  },
  {
    icon: Brain,
    title: "Audio de meditación",
    text: "Sesión guiada de mindfulness para integrar en tu rutina diaria.",
  },
  {
    icon: Shield,
    title: "7 días de garantía",
    text: "Si no es para ti, te devolvemos el 100% de tu inversión sin preguntas.",
  },
];

const TESTIMONIALS: readonly Testimonial[] = [
  {
    quote:
      "La estructura de la guía me ayudó a entender qué me estaba pasando y a sentirme mucho más en control.",
    name: "María G.",
    role: "Recuperó su autoestima",
    stars: 5,
  },
  {
    quote:
      "Dejé de luchar contra mi ansiedad y empecé a escucharla. Eso cambió por completo mi forma de vivir el día a día.",
    name: "Carlos R.",
    role: "Gestionó mejor su ansiedad",
    stars: 5,
  },
];

const FAQ: readonly FaqItem[] = [
  {
    question: "¿En qué formatos puedo conseguir la guía?",
    answer: `En PDF digital por ${PDF.displayPrice} (acceso inmediato para leer en móvil, tablet o computadora) o en edición impresa: ${IMPRESA.compareAtDisplayPrice} en Amazon o ${IMPRESA.displayPrice} pagando directamente por Stripe en esta página con envío en España.`,
  },
  {
    question: "¿Por qué es más barata por Stripe que en Amazon?",
    answer: `Al pagar la edición impresa directamente por Stripe te aplicamos un descuento (${IMPRESA.displayPrice} en lugar de los ${IMPRESA.compareAtDisplayPrice} de Amazon), porque evitamos las comisiones del marketplace.`,
  },
  {
    question: "¿Puedo pagar con Bizum o a plazos?",
    answer:
      "Sí. Todos los pagos se realizan en la pasarela oficial de Stripe y puedes elegir Bizum, Tarjeta (Visa/Mastercard), Apple Pay, Google Pay o Klarna.",
  },
  {
    question: "¿Necesito experiencia previa?",
    answer:
      "No. Está pensada para empezar desde cero, con un lenguaje simple y pasos concretos para avanzar sin abrumarte.",
  },
  {
    question: "¿Cuánto tiempo necesito al día?",
    answer:
      "Con 15 a 20 minutos diarios puedes integrar el método sin complicarte y empezar a notar cambios sostenibles.",
  },
];

export const metadata: Metadata = {
  title: "Guía Práctica de Transformación Integral | Ainara",
  description:
    "Silencia tu mente crítica, gestiona la ansiedad y reconecta con tu autoestima en menos de 21 días. Guía práctica en PDF o edición impresa con ejercicios y mindfulness.",
  openGraph: {
    title: "Guía Práctica de Transformación Integral | Ainara",
    description:
      "Un método claro de 80 páginas para reducir ansiedad, ordenar emociones y reconectar con tu poder interior.",
    type: "website",
    images: ["/images/editorial/guia-ritual.webp"],
  },
};

const secondaryLink =
  "inline-flex items-center justify-center gap-2 px-7 py-4 border border-border rounded-full font-medium text-[15px] tracking-wide text-text hover:bg-surface transition-colors duration-300";

export default function GuiaPracticaPage() {
  return (
    <main data-accent="stone" className="has-sticky-cta">
      <OfferBanner>
        Guía Integral de 80 páginas desde <strong>{PDF.displayPrice}</strong> ·
        PDF inmediato o edición impresa · Bizum y Tarjeta
      </OfferBanner>

      <LandingSection
        className="relative overflow-hidden"
        containerClassName="relative z-10"
      >
        <LandingHero
          badge="GUÍA PRÁCTICA · PDF + EDICIÓN IMPRESA"
          title={
            <>
              Menos autocrítica.
              <br />
              <em>Más espacio para ti.</em>
            </>
          }
          lead="80 páginas de lecturas claras, rueda de la vida y ejercicios guiados para bajar la ansiedad, ordenar lo que sientes y reconstruir tu diálogo interno a tu ritmo."
          trust={HERO_TRUST}
          actions={
            <>
              <CheckoutButton productKey={PDF.key} trackingLocation="guia_hero_pdf">
                Descargar PDF — {PDF.displayPrice}
              </CheckoutButton>
              <a href="#precios" className={secondaryLink}>
                Ver edición impresa ({IMPRESA.displayPrice})
              </a>
            </>
          }
          visual={<BookShowcase product="guide" priority />}
        >
          <PaymentMethodsStrip tone="light" className="pt-2" />
        </LandingHero>
      </LandingSection>

      <nav
        className="sales-section-nav container-editorial"
        aria-label="Secciones de este recurso"
      >
        <a href="#por-dentro">Páginas reales</a>
        <a href="#contenido">Qué incluye</a>
        <a href="#precios">Formatos y precio</a>
        <a href="#preguntas">Preguntas frecuentes</a>
      </nav>

      <ProductJourney kind="resource" />

      <LandingSection id="por-dentro">
        <SectionHeading
          eyebrow="PÁGINAS REALES"
          title="Antes de elegirla, ábrela."
          description="Explora páginas reales de la edición impresa para comprobar su claridad, tono y enfoque práctico."
        />
        <div className="max-w-4xl mx-auto">
          <BookPreview
            samples={GUIDE_SAMPLES}
            basePath="/images/products"
            aspectRatio="792 / 612"
          />
        </div>
      </LandingSection>

      <LandingSection tone="surface">
        <EditorialStoryBand
          imageSrc="/images/editorial/guia-ritual.webp"
          imageAlt="Cuaderno abierto junto a una taza de infusión y una rama de olivo bajo luz suave de mañana"
          eyebrow="UN RITUAL QUE SÍ PUEDES SOSTENER"
          title={
            <>
              Quince minutos sin pantallas para{" "}
              <em className="italic text-[#284B40]">escucharte en calma</em>
            </>
          }
          description="Esta guía nació para sacarte del ruido de las redes y las frases rápidas. Te sientas con un bolígrafo, respondes preguntas pensadas desde la psicología y la inteligencia emocional, y empiezas a ver claridad sobre el papel."
          quote="Cuando pones nombre a lo que sientes, deja de arrastrarte y empieza a mostrarte qué necesitas."
          bullets={[
            "Pensada para leer, subrayar y volver a ella cada vez que lo necesites.",
            "Sin teoría densa ni ejercicios imposibles: pasos claros para la vida real.",
            "Ideal tanto en formato PDF inmediato como en libro impreso en casa.",
          ]}
          action={
            <a href="#precios" className="inline-flex items-center gap-2 font-semibold text-[#284B40] underline underline-offset-4">
              Elegir formato PDF o impreso
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          }
        />
      </LandingSection>

      <LandingSection>
        <SectionHeading
          eyebrow="Identificación"
          title="¿Te suena familiar alguna de estas situaciones?"
        />
        <PainPointGrid items={PAIN_POINTS} />
        <div className="mt-10">
          <BeforeAfterBridge
            accent="olive"
            beforeTitle="Vivir atrapada en el ruido mental"
            beforeItems={[
              "Hablar contigo misma con una dureza que jamás usarías con alguien a quien quieres.",
              "Sentir ansiedad difusa sin saber exactamente qué emoción te está pidiendo atención.",
              "Leer consejos sueltos que se olvidan en cuanto llega una semana complicada.",
            ]}
            afterTitle="Volver a tu centro con un mapa claro"
            afterItems={[
              "Detectar al momento cuándo habla tu crítico interno y responderle con calma.",
              "Usar la Rueda de la Vida y ejercicios escritos para ordenar tus prioridades.",
              "Tener un cuaderno práctico y un audio guiado a los que volver siempre.",
            ]}
          />
        </div>
      </LandingSection>

      <LandingSection id="contenido" tone="surface">
        <SectionHeading eyebrow="Contenido" title="Lo que descubrirás dentro" />
        <ModulesSplitCard
          badge="Módulo central"
          title="Inteligencia emocional aplicada"
          description="Aprende a identificar, validar y responder mejor a lo que sientes para dejar de reaccionar desde el caos."
          benefits={FEATURED_BENEFITS}
          modules={MODULES}
        />
      </LandingSection>

      <LandingSection>
        <SectionHeading eyebrow="Incluido" title="Todo lo que recibes" />
        <FeatureGrid items={INCLUDES} />
      </LandingSection>

      <LandingSection tone="surface">
        <TestimonialSplit
          eyebrow="Prueba social"
          title="Historias reales de transformación"
          description="Personas como tú que decidieron dar el paso y hoy viven con más calma y claridad."
          items={TESTIMONIALS}
        />
      </LandingSection>

      <LandingSection id="precios">
        <SectionHeading
          eyebrow="Formatos y precios"
          title="Elige cómo quieres tu guía"
          description="El mismo contenido de 80 páginas en dos formatos. Pago directo por Stripe con Bizum, Tarjeta o Klarna."
        />

        <div className="grid gap-6 lg:grid-cols-2 items-stretch">
          <article className="relative flex flex-col justify-between rounded-[2rem] bg-[#162720] text-white p-8 md:p-10 shadow-xl overflow-hidden">
            <div
              className="pointer-events-none absolute top-0 right-0 w-72 h-72 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[#C98A6F]/25 border border-[#C98A6F]/50 text-xs font-semibold uppercase tracking-[0.22em] text-[#F1C3AE]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Acceso inmediato
              </span>
              <h3 className="mt-5 text-white text-3xl">{PDF.shortName}</h3>
              <p className="mt-2 text-[#CBD6CE]">
                Descarga al instante tras el pago para leer en móvil, tablet o imprimir.
              </p>
              <div className="mt-6 flex items-baseline gap-2.5">
                <span className="text-5xl font-serif text-white">
                  {PDF.displayPrice}
                </span>
                <span className="text-sm text-[#B4C3B9]">pago único · IVA incluido</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-[#E5ECE7]">
                {[
                  "+80 páginas prácticas en PDF",
                  "Ejercicios paso a paso + audio de meditación",
                  "Descarga inmediata tras el pago",
                  "7 días de garantía sin preguntas",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#E2A58A] shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative z-10 mt-8 space-y-4">
              <CheckoutButton
                variant="terracotta"
                productKey={PDF.key}
                trackingLocation="guia_pricing_pdf"
                className="w-full"
              >
                Descargar PDF — {PDF.displayPrice}
              </CheckoutButton>
              <p className="text-center text-xs text-[#B4C3B9]">
                Bizum · Tarjeta · Apple / Google Pay · Klarna
              </p>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-[2rem] bg-white border border-[#DCE5DE] p-8 md:p-10 shadow-sm">
            <div>
              <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[#ECF3ED] text-xs font-semibold uppercase tracking-[0.22em] text-[#1F4236]">
                <BookOpenText className="w-3.5 h-3.5" aria-hidden="true" /> Edición impresa · España
              </span>
              <h3 className="mt-5 text-3xl text-[#192820]">Guía impresa en tu casa</h3>
              <p className="mt-2 text-[#4D5E55]">
                El libro físico de 80 páginas para leer sin pantallas, subrayar y conservar.
              </p>
              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-5xl font-serif text-[#192820]">
                  {IMPRESA.displayPrice}
                </span>
                <span className="text-lg text-[#6B7A72] line-through">
                  {IMPRESA.compareAtDisplayPrice}
                </span>
                <span className="rounded-full bg-[#F7EBE3] px-2.5 py-0.5 text-xs font-semibold text-[#8E4426]">
                  Ahorras 2,50 € directo
                </span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-[#2B3E35]">
                {[
                  "Edición impresa física de 80 páginas",
                  "Envío directo a cualquier dirección de España",
                  "Precio más bajo que en Amazon al comprar directo",
                  "Pago seguro con Bizum, Tarjeta o Klarna",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#284B40] shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 flex flex-col gap-3">
              <CheckoutButton
                productKey={IMPRESA.key}
                trackingLocation="guia_pricing_impresa"
                className="w-full"
              >
                Comprar impresa — {IMPRESA.displayPrice}
              </CheckoutButton>
              <a
                href={IMPRESA.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${secondaryLink} w-full`}
              >
                O comprar en Amazon — {IMPRESA.compareAtDisplayPrice}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-[#DCE5DE] bg-[#FAF8F4] px-6 py-4">
          <PaymentMethodsStrip tone="light" showShippingSpain />
          <Link
            href="/pack"
            className="text-sm font-semibold text-[#8E4426] hover:underline shrink-0"
          >
            ¿Quieres la guía impresa + agenda + formación? Ver Pack Especial 89 € →
          </Link>
        </div>
      </LandingSection>

      <LandingSection tone="surface">
        <GuaranteeBlock
          signature="Ainara"
          signatureRole="Mentora en inteligencia emocional y autoconfianza"
        >
          Si en los primeros 7 días sientes que esta guía no te aporta claridad
          ni encaja contigo, me escribes y te devolvemos el 100% de tu inversión.
          Sin preguntas.
        </GuaranteeBlock>
      </LandingSection>

      <LandingSection id="preguntas">
        <SectionHeading eyebrow="Preguntas frecuentes" title="Resuelve tus dudas" />
        <FaqAccordion items={FAQ} />
      </LandingSection>

      <LandingSection>
        <FinalCtaCard
          icon={Sparkles}
          title="Tu transformación comienza con una decisión."
          description="Si quieres salir del ruido mental y volver a sentirte en control, esta guía es el punto de partida."
          actions={
            <>
              <CheckoutButton productKey={PDF.key} trackingLocation="guia_final_pdf">
                Descargar PDF — {PDF.displayPrice}
              </CheckoutButton>
              <CheckoutButton
                variant="inverse"
                productKey={IMPRESA.key}
                trackingLocation="guia_final_impresa"
              >
                Comprar impresa — {IMPRESA.displayPrice}
              </CheckoutButton>
            </>
          }
          footnote={
            <>
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              Pago 100% seguro · Stripe · Bizum, Tarjeta y Klarna
            </>
          }
        />
      </LandingSection>

      <StickyMobileCta productKey={PDF.key} label="Comprar PDF" />
    </main>
  );
}
