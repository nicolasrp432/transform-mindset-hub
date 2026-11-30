import ProductJourney from "@/components/landing/ProductJourney";
import ProgramShowcase from "@/components/products/ProgramShowcase";
import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  Brain,
  CalendarHeart,
  HeartHandshake,
  Leaf,
  Moon,
  Shield,
  Sun,
  TimerReset,
  Users,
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
  PriceBand,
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

const AGENDA = PRODUCTS.AGENDA_REFLEXION;

const HERO_TRUST: readonly TrustItem[] = [
  { icon: BadgeCheck, label: "PDF interactivo + imprimible" },
  { icon: Leaf, label: "10 minutos al día" },
  { icon: Shield, label: "7 días de garantía" },
];

const PAIN_POINTS: readonly IconItem[] = [
  {
    icon: Brain,
    title: "Ansiedad y sobrepensamiento",
    text: "La cabeza no para ni al final del día y te cuesta soltar lo que llevas dentro.",
  },
  {
    icon: Users,
    title: "Desconexión interior",
    text: "Cumples con todo, pero hace tiempo que no te detienes a preguntarte cómo estás tú.",
  },
  {
    icon: HeartHandshake,
    title: "Autoexigencia constante",
    text: "Necesitas pasar de juzgarte con dureza a hablarte con calma y compasión.",
  },
];

const FEATURED_BENEFITS = [
  "Mayor claridad emocional desde la primera semana",
  "Menos ruido mental y autocrítica al acabar el día",
  "Un ritual breve que encaja en tu vida real",
  "Fortalecimiento progresivo de tu autoestima",
];

const MODULES: readonly ModuleItem[] = [
  {
    title: "Espacios diarios de reflexión",
    description:
      "Preguntas guiadas para detener el ruido mental y escuchar tus verdaderas necesidades.",
  },
  {
    title: "Ejercicios de autoestima",
    description:
      "Prácticas de autocompasión para desarrollar una relación más amable y paciente contigo misma.",
  },
  {
    title: "Gratitud y mindfulness",
    description:
      "Herramientas para enfocarte en el presente y encontrar calma a través de la gratitud diaria.",
  },
  {
    title: "Rituales de mañana y noche",
    description:
      "Seguimiento sencillo de hábitos emocionales para centrarte al empezar y al cerrar el día.",
  },
];

const INCLUDES: readonly IconItem[] = [
  {
    icon: CalendarHeart,
    title: "Agenda Digital Completa",
    text: "Diseño minimalista en verde bosque y oro pensado para tu paz visual.",
  },
  {
    icon: Leaf,
    title: "Ejercicios de sanación",
    text: "Preguntas guiadas y prácticas breves de autocompasión.",
  },
  {
    icon: TimerReset,
    title: "Rituales mañana y noche",
    text: "Estructura ligera de 5–10 minutos sin exigirte perfección.",
  },
  {
    icon: Shield,
    title: "7 días de garantía",
    text: "Si la agenda no es lo que esperabas, te devolvemos tu inversión.",
  },
];

const TESTIMONIALS: readonly Testimonial[] = [
  {
    quote:
      "Esta agenda se ha convertido en mi momento favorito del día. Escribir me ayuda a bajar la ansiedad y a entenderme mejor.",
    name: "Sofía T.",
    role: "Encontró su calma mental",
    stars: 5,
  },
  {
    quote:
      "Dejé de vivir en piloto automático. Los ejercicios son simples pero muy profundos, y me siento mucho más conectada conmigo misma.",
    name: "Carolina M.",
    role: "Mejoró su autoestima",
    stars: 5,
  },
];

const FAQ: readonly FaqItem[] = [
  {
    question: "¿Para quién es esta agenda?",
    answer:
      "Está diseñada para mujeres que sienten ansiedad, quieren mejorar su autoestima, necesitan volver a escucharse y buscan crear hábitos reales de amor propio.",
  },
  {
    question: "¿En qué formato recibiré la agenda?",
    answer:
      "Es una agenda digital descargable en PDF (interactivo para escribir en tablet/móvil y también listo para imprimir en papel).",
  },
  {
    question: "¿Cuánto tiempo necesito dedicarle?",
    answer:
      "Con 5 a 10 minutos en tu ritual de mañana o de noche empezarás a notar cómo cambia la forma en la que te hablas y te sientes.",
  },
  {
    question: "¿Qué métodos de pago aceptáis?",
    answer:
      "Puedes pagar de forma 100% segura a través de Stripe con Bizum, Tarjeta, Apple Pay, Google Pay o Klarna.",
  },
];

export const metadata: Metadata = {
  title: "Agenda de Reflexión Diaria | Ainara Coaching",
  description:
    "Un refugio diario en PDF interactivo e imprimible para reconectar contigo misma, bajar el ruido mental y fortalecer tu autoestima en 10 minutos al día.",
  openGraph: {
    title: "Agenda de Reflexión Diaria | Ainara Coaching",
    description:
      "Dedica unos minutos al día para cambiar la forma en la que te hablas, te sientes y te relacionas contigo misma.",
    type: "website",
    images: ["/images/editorial/agenda-sanctuary.webp"],
  },
};

const secondaryLink =
  "inline-flex items-center justify-center gap-2 px-7 py-4 border border-border rounded-full font-medium text-[15px] tracking-wide text-text hover:bg-surface transition-colors duration-300";

export default function AgendaReflexionPage() {
  return (
    <main data-accent="verde" className="has-sticky-cta">
      <OfferBanner>
        Agenda de Reflexión Digital · Acceso inmediato —{" "}
        <strong>{AGENDA.displayPrice}</strong> · Bizum, Tarjeta y Klarna
      </OfferBanner>

      <LandingSection
        className="relative overflow-hidden"
        containerClassName="relative z-10"
      >
        <LandingHero
          badge="AUTOCUIDADO DIARIO · PDF INTERACTIVO"
          title={
            <>
              Un momento al día.
              <br />
              <em>Para escucharte.</em>
            </>
          }
          lead="Una agenda de sanación emocional diseñada para transformar diez minutos de tu mañana o tu noche en un refugio real de claridad, gratitud y autoestima."
          trust={HERO_TRUST}
          actions={
            <>
              <CheckoutButton productKey={AGENDA.key} trackingLocation="agenda_hero">
                Descargar ahora — {AGENDA.displayPrice}
              </CheckoutButton>
              <a href="#contenido" className={secondaryLink}>
                Ver qué incluye
              </a>
            </>
          }
          visual={
            <ProgramShowcase
              digital
              imageSrc="/images/editorial/agenda-sanctuary.webp"
              imageAlt="Escritorio tranquilo al atardecer con cuaderno verde bosque, tablet, pluma dorada y vela encendida"
              badge="EDICIÓN DIGITAL · PDF INTERACTIVO"
              eyebrow="TU PAUSA DIARIA"
              title="Agenda de Reflexión"
              detail="Preguntas guiadas, gratitud y rituales de mañana y noche."
            />
          }
        >
          <PaymentMethodsStrip tone="light" className="pt-2" />
          <p className="text-xs sm:text-sm text-[#42534A]">
            Estás viendo la edición digital actual.{" "}
            <Link
              href="/agenda-2027"
              className="font-semibold text-[#1F4236] underline underline-offset-4"
            >
              Descubre también la nueva agenda anual 2027 →
            </Link>
          </p>
        </LandingHero>
      </LandingSection>

      <nav
        className="sales-section-nav container-editorial"
        aria-label="Secciones de este recurso"
      >
        <a href="#ritual">Tu ritual diario</a>
        <a href="#contenido">Qué incluye</a>
        <a href="#precios">Precio y acceso</a>
        <a href="#preguntas">Preguntas frecuentes</a>
      </nav>

      <ProductJourney kind="resource" />

      {/* Bloque sensorial exclusivo de la Agenda: Verde Bosque + Oro */}
      <LandingSection id="ritual" tone="surface">
        <EditorialStoryBand
          theme="forest"
          imagePosition="right"
          imageSrc="/images/editorial/agenda-sanctuary.webp"
          imageAlt="Espacio de reflexión tranquila con luz dorada, cuaderno verde bosque y tablet"
          eyebrow="SANTUARIO DIARIO · SIN PERFECCIONISMO"
          title={
            <>
              Diez minutos para{" "}
              <em className="italic text-[#DEC27D]">soltar el piloto automático</em>
            </>
          }
          description="No es una agenda para llenarte de pendientes ni generarte culpa si un día no escribes. Es tu pausa consciente para bajar revoluciones, mirar qué sientes sin juzgarte y elegir cómo quieres habitar tu día."
          quote="Escribir cinco líneas honestas contigo vale más que pasar tres horas dando vueltas al mismo pensamiento."
          bullets={[
            "Úsala en iPad/tablet con lápiz digital, en el móvil o impresa en papel.",
            "Estructura amable: 5 minutos por la mañana y 5 minutos antes de dormir.",
            "Acceso inmediato y para siempre: puedes reimprimir las hojas cuantas veces quieras.",
          ]}
          action={
            <CheckoutButton
              variant="gold"
              productKey={AGENDA.key}
              trackingLocation="agenda_story"
            >
              Empezar mi agenda hoy — {AGENDA.displayPrice}
            </CheckoutButton>
          }
        />

        {/* Mini ritual visual Mañana / Noche */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-[1.75rem] border border-[#DCE5DE] bg-white p-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FBF5E8] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#7A541A]">
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
              Mañana · 5 minutos
            </div>
            <h3 className="mt-4 font-serif text-2xl text-[#192820]">
              Enfoca tu intención antes del ruido
            </h3>
            <p className="mt-2 text-[15px] text-[#4C5E55] leading-relaxed">
              Define cómo te sientes al despertar, qué necesitas proteger hoy y
              un gesto sencillo de cuidado hacia ti antes de abrir el mundo.
            </p>
          </div>
          <div className="rounded-[1.75rem] border border-[#DCE5DE] bg-white p-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#ECF3ED] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#1F4236]">
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
              Noche · 5 minutos
            </div>
            <h3 className="mt-4 font-serif text-2xl text-[#192820]">
              Descarga la mente para descansar de verdad
            </h3>
            <p className="mt-2 text-[15px] text-[#4C5E55] leading-relaxed">
              Suelta las preocupaciones sobre el papel, reconoce lo que sí
              sostuviste hoy y cierra el día desde la gratitud y la calma.
            </p>
          </div>
        </div>
      </LandingSection>

      <LandingSection>
        <SectionHeading
          eyebrow="Identificación"
          title="¿Sientes que vives en piloto automático?"
        />
        <PainPointGrid items={PAIN_POINTS} />
        <div className="mt-10">
          <BeforeAfterBridge
            accent="emerald"
            beforeTitle="Días que pasan sin escucharte"
            beforeItems={[
              "Acostarte con la cabeza llena de tareas y conversaciones pendientes.",
              "Postergar tu bienestar porque nunca parece haber suficiente tiempo.",
              "Sentir que cuidas de todo el mundo mientras tú quedas para el final.",
            ]}
            afterTitle="Una pausa breve que ordena tu mundo"
            afterItems={[
              "Empezar y cerrar el día con claridad emocional en menos de 10 minutos.",
              "Notar cómo baja tu ansiedad al pasar tus pensamientos al papel.",
              "Construir una relación más paciente, amable y presente contigo misma.",
            ]}
          />
        </div>
      </LandingSection>

      <LandingSection id="contenido" tone="surface">
        <SectionHeading eyebrow="Contenido" title="Más que una agenda tradicional" />
        <ModulesSplitCard
          badge="Tu espacio íntimo"
          title="Transformación y bienestar"
          description="Cada página está creada para ayudarte a detener el ruido mental y volver a tu centro mediante ejercicios simples pero profundamente transformadores."
          benefits={FEATURED_BENEFITS}
          modules={MODULES}
        />
      </LandingSection>

      <LandingSection>
        <SectionHeading eyebrow="Incluido" title="Tu kit de bienestar" />
        <FeatureGrid items={INCLUDES} />
      </LandingSection>

      <LandingSection tone="surface">
        <TestimonialSplit
          eyebrow="Prueba social"
          title="Mujeres que ya han reconectado"
          description="Testimonios de quienes han integrado esta pausa consciente en sus vidas."
          items={TESTIMONIALS}
        />
      </LandingSection>

      <LandingSection id="precios">
        <PriceBand
          productKey={AGENDA.key}
          eyebrow="Acceso inmediato"
          title="Empieza a priorizarte hoy"
          description="Descarga tu Agenda de Reflexión Diaria y comienza hoy mismo a crear un espacio seguro para tu calma emocional."
          badges={[
            { icon: Shield, label: "Bizum · Tarjeta · Klarna" },
            { icon: HeartHandshake, label: "7 días de garantía" },
          ]}
          priceNote="Pago único · acceso de por vida"
          ctaLabel={`Comprar Agenda — ${AGENDA.displayPrice}`}
        />
      </LandingSection>

      <LandingSection tone="surface">
        <GuaranteeBlock
          signature="Ainara"
          signatureRole="Mentora en inteligencia emocional y autoconfianza"
        >
          Tienes 7 días completos para explorar la agenda. Si sientes que no es
          el formato que necesitas ahora, me escribes y te devolvemos el 100%.
        </GuaranteeBlock>
      </LandingSection>

      <LandingSection id="preguntas">
        <SectionHeading
          eyebrow="Preguntas frecuentes"
          title="Aclaramos tus dudas"
        />
        <FaqAccordion items={FAQ} />
      </LandingSection>

      <LandingSection>
        <FinalCtaCard
          icon={Leaf}
          title="Construye tu bienestar desde la calma y la autenticidad."
          description="Dedicarte unos minutos al día puede cambiar la forma en la que te hablas, te sientes y te relacionas contigo misma."
          actions={
            <>
              <CheckoutButton productKey={AGENDA.key} trackingLocation="agenda_final">
                Descargar Agenda — {AGENDA.displayPrice}
              </CheckoutButton>
              <Link href="/herramientas" className={secondaryLink}>
                Ver todas las herramientas
              </Link>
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

      <StickyMobileCta productKey={AGENDA.key} label="Comprar" />
    </main>
  );
}
