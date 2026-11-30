import ProductJourney from "@/components/landing/ProductJourney";
import type { Metadata } from "next";
import ProgramShowcase from "@/components/products/ProgramShowcase";
import Link from "next/link";
import {
  BadgeCheck,
  CheckCircle2,
  HeartHandshake,
  Infinity as InfinityIcon,
  Shield,
  Sparkles,
} from "lucide-react";
import CheckoutButton from "@/components/CheckoutButton";
import {
  BeforeAfterBridge,
  CountdownToMonthEnd,
  EditorialStoryBand,
  FaqAccordion,
  FeatureGrid,
  FinalCtaCard,
  GuaranteeBlock,
  LandingHero,
  LandingSection,
  OfferBanner,
  PainPointGrid,
  PaymentMethodsStrip,
  PriceAnchor,
  SectionHeading,
  StickyMobileCta,
  TestimonialSplit,
  type TrustItem,
} from "@/components/landing";
import LessonsAccordion from "@/components/emulsion/LessonsAccordion";
import { FAQ, PAIN_POINTS, RESOURCES, TESTIMONIALS } from "@/components/emulsion/data";
import { PRODUCTS } from "@/lib/products";

const PRODUCT = PRODUCTS.EMULSION_ENERGETICA;

const HERO_TRUST: readonly TrustItem[] = [
  { icon: BadgeCheck, label: "8 clases + 6 materiales" },
  { icon: InfinityIcon, label: "Acceso de por vida en Mitra" },
  { icon: HeartHandshake, label: "7 días de garantía" },
];

const POSITIONING = [
  "Metodología Ainara para distinguir mente consciente e inconsciente.",
  "Herramientas tácticas para subir tu frecuencia emocional de forma gradual.",
  "Integración de neurociencia, psicología y logoterapia.",
];

export const metadata: Metadata = {
  title: "Emulsión Energética | Formación de regulación emocional",
  description:
    "Ocho leyes universales convertidas en un método de regulación emocional y responsabilidad consciente. Formación terapéutica en Mitra con 6 materiales tácticos.",
  openGraph: {
    title: "Emulsión Energética | Formación de regulación emocional",
    description:
      "Deja de luchar contra tus emociones y aprende la arquitectura mental para crear una vida alineada.",
    type: "website",
    images: ["/images/editorial/emulsion-luz.webp"],
  },
};

const secondaryLink =
  "inline-flex items-center justify-center gap-2 px-7 py-4 border border-border rounded-full font-medium text-[15px] tracking-wide text-text hover:bg-surface transition-colors duration-300";

export default function EmulsionEnergeticaPage() {
  return (
    <main data-accent="stone" className="has-sticky-cta">
      <OfferBanner>
        <CountdownToMonthEnd label="Precio especial de lanzamiento · termina en" />
      </OfferBanner>

      <LandingSection
        className="relative overflow-hidden"
        containerClassName="relative z-10"
      >
        <LandingHero
          category="program"
          badge="MITRA · EMULSIÓN ENERGÉTICA"
          title={
            <>
              Entender lo que sientes.
              <br />
              <em>Dominar cómo respondes.</em>
            </>
          }
          lead="Ocho lecciones y seis materiales tácticos para traducir las leyes universales a neurociencia, regulación emocional y decisiones conscientes. Acceso de por vida en Mitra."
          trust={HERO_TRUST}
          actions={
            <>
              <CheckoutButton
                variant="gold"
                productKey={PRODUCT.key}
                trackingLocation="emulsion_hero"
              >
                Acceder a la formación — {PRODUCT.displayPrice}
              </CheckoutButton>
              <a href="#lecciones" className={secondaryLink}>
                Ver las 8 lecciones
              </a>
            </>
          }
          visual={
            <ProgramShowcase
              imageSrc="/images/editorial/emulsion-luz.webp"
              imageAlt="Luz dorada de atardecer filtrándose entre hojas de olivo sobre un muro de caliza y un jarrón de cristal ámbar"
              badge="MITRA · FORMACIÓN COMPLETA"
              eyebrow="8 CLASES + 6 RECURSOS TÁCTICOS"
              title="Emulsión Energética"
              detail="Ocho leyes universales traducidas a regulación emocional práctica."
            />
          }
        >
          <PaymentMethodsStrip tone="light" className="pt-2" />
        </LandingHero>
      </LandingSection>

      <nav
        className="sales-section-nav container-editorial"
        aria-label="Secciones de este recurso"
      >
        <a href="#metodo">El método</a>
        <a href="#lecciones">8 lecciones</a>
        <a href="#materiales">6 materiales</a>
        <a href="#cta">Precio y acceso</a>
        <a href="#preguntas">Preguntas frecuentes</a>
      </nav>

      <ProductJourney kind="program" />

      {/* Bloque editorial exclusivo Obsidian + Ámbar Solar */}
      <LandingSection id="metodo" tone="surface">
        <EditorialStoryBand
          theme="obsidian"
          imagePosition="right"
          imageSrc="/images/editorial/emulsion-luz.webp"
          imageAlt="Sombras botánicas doradas y cristal ámbar representando claridad y regulación emocional"
          eyebrow="ARQUITECTURA EMOCIONAL · SIN POSITIVISMO TÓXICO"
          title={
            <>
              Un protocolo real para{" "}
              <em className="italic text-[#E2B565]">
                los días en los que llega el bajón
              </em>
            </>
          }
          description="Cuando estás bien, cualquier frase inspiradora parece fácil. Lo difícil es sostenerte cuando el péndulo emocional baja. Emulsión Energética te entrega un sistema concreto: cómo leer lo que sientes, en qué grado estás y qué acción física o mental toca aplicar hoy."
          quote="Tus emociones dejan de mandar sobre tu vida en el instante en que entiendes las leyes que las mueven."
          bullets={[
            "Ocho clases claras en Mitra para avanzar a tu ritmo y repasar siempre.",
            "Termómetro Emocional y Protocolo de Anclaje listos para usar en 5 minutos.",
            "Cero promesas milagro: psicología aplicada, neurociencia y responsabilidad consciente.",
          ]}
          action={
            <CheckoutButton
              variant="gold"
              productKey={PRODUCT.key}
              trackingLocation="emulsion_story"
            >
              Quiero acceder a Emulsión Energética — {PRODUCT.displayPrice}
            </CheckoutButton>
          }
        />
      </LandingSection>

      <LandingSection>
        <SectionHeading
          eyebrow="Identificación"
          title="¿Te reconoces en alguna de estas situaciones?"
        />
        <PainPointGrid items={PAIN_POINTS} />
        <div className="mt-10">
          <BeforeAfterBridge
            accent="gold"
            beforeTitle="Ir a remolque de cada emoción"
            beforeItems={[
              "Un mal día te descoloca la semana entera y tomas decisiones desde el bloqueo.",
              "Has leído y probado mil cosas, pero sigues repitiendo el mismo bucle con distinta cara.",
              "Te sientes culpable cuando tienes un bajón porque crees que «retrocedes».",
            ]}
            afterTitle="Sostener tu centro con estructura"
            afterItems={[
              "Aplicar el Protocolo de Anclaje y el Termómetro Emocional en cuanto notas la activación.",
              "Distinguir con precisión qué nace de tu esencia y qué viene del miedo aprendido.",
              "Usar el espacio entre estímulo y respuesta para decidir en calma y coherencia.",
            ]}
          />
        </div>
      </LandingSection>

      <LandingSection tone="surface">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-start">
          <div>
            <SectionHeading
              eyebrow="Posicionamiento"
              title="Arquitectura emocional premium, sin atajos."
              description="Esta formación está diseñada para mujeres que desean estructura, claridad y responsabilidad radical. Aquí no hay positivismo tóxico: hay método, regulación y un mapa emocional preciso."
              className="max-w-3xl mb-8"
            />
            <ul className="space-y-3">
              {POSITIONING.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 mt-1 text-mark shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-text-muted">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] bg-white p-8 border border-border shadow-sm space-y-4">
            <p className="text-xs uppercase tracking-[0.25em] text-mark-on-soft font-semibold">
              Quién soy
            </p>
            <p className="text-lg text-text">
              Soy Ainara, mentora en autoconfianza y regulación emocional.
            </p>
            <p className="text-text-muted leading-relaxed">
              Pasé años estudiando por qué entender un patrón no basta para
              cambiarlo. Esta formación es el mapa que me habría ahorrado ese
              camino: ocho leyes traducidas a método, con materiales para
              sostener la transformación cuando llega el bajón.
            </p>
          </div>
        </div>
      </LandingSection>

      <LandingSection id="lecciones">
        <SectionHeading
          eyebrow="Programa"
          title="Estructura de las 8 lecciones"
          description="Ocho leyes universales convertidas en un sistema de regulación emocional y responsabilidad consciente."
        />
        <LessonsAccordion />
      </LandingSection>

      <LandingSection id="materiales" tone="surface">
        <SectionHeading
          eyebrow="Materiales tácticos"
          title="Ecosistema de 6 recursos descargables"
          description="Herramientas concretas diseñadas para sostener tu avance en los días reales, no para acumular PDF."
        />
        <FeatureGrid items={RESOURCES} columns={3} />
      </LandingSection>

      <LandingSection>
        <TestimonialSplit
          eyebrow="Prueba social"
          title="Lo que cuentan quienes ya la han hecho"
          description="Mujeres que buscaban estructura y dejaron de depender de la motivación puntual."
          items={TESTIMONIALS}
        />
      </LandingSection>

      <LandingSection id="cta" tone="surface">
        <SectionHeading
          eyebrow="Tu acceso"
          title="Accede hoy a Emulsión Energética"
          description="Acceso inmediato y de por vida en Mitra a las 8 clases, a los 6 materiales descargables y a las actualizaciones futuras."
          align="center"
        />
        <div className="max-w-2xl mx-auto">
          <PriceAnchor
            productKey={PRODUCT.key}
            eyebrow="Lo que incluye y lo que vale"
            ctaLabel={`Sí, quiero transformar mi energía — ${PRODUCT.displayPrice}`}
            note="IVA incluido · pago único · acceso de por vida en Mitra"
          />
          <p className="mt-5 text-center text-sm text-[#8E4426] font-medium">
            <Link href="/black-friday" className="underline underline-offset-4">
              ¿Prefieres llevarte Emulsión + Guía impresa + Agenda digital juntas por 89 €? Ver Pack Black Friday →
            </Link>
          </p>
        </div>
      </LandingSection>

      <LandingSection>
        <GuaranteeBlock
          signature="Ainara"
          signatureRole="Mentora en autoconfianza y regulación emocional"
        >
          Si durante los primeros 7 días sientes que esta formación no es para
          ti, te devolvemos tu inversión completa. Sin preguntas, sin juicios.
        </GuaranteeBlock>
      </LandingSection>

      <LandingSection id="preguntas" tone="surface">
        <SectionHeading eyebrow="Preguntas frecuentes" title="Resuelve tus dudas" />
        <FaqAccordion items={FAQ} />
      </LandingSection>

      <LandingSection>
        <FinalCtaCard
          icon={Sparkles}
          title="Tus emociones dejan de mandar cuando entiendes cómo funcionan."
          description="Ocho lecciones y seis materiales para pasar de reaccionar a decidir, con acceso de por vida en Mitra."
          actions={
            <>
              <CheckoutButton
                variant="gold"
                productKey={PRODUCT.key}
                trackingLocation="emulsion_final"
              >
                Acceder ahora — {PRODUCT.displayPrice}
              </CheckoutButton>
              <a href="#lecciones" className={secondaryLink}>
                Ver el programa
              </a>
            </>
          }
          footnote={
            <>
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              Pago 100% seguro · Stripe · Bizum, Tarjeta y Klarna · 7 días de garantía
            </>
          }
        />
      </LandingSection>

      <LandingSection tone="surface">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <h2>¿Prefieres acompañamiento uno a uno?</h2>
            <p className="mt-4 text-text-muted">
              Si ya has identificado tus bloqueos y quieres trabajarlos con
              acompañamiento directo, puedes reservar una sesión privada.
            </p>
          </div>
          <div className="lg:text-right">
            <Link href="/sesiones" className={secondaryLink}>
              Reservar sesión 1:1
            </Link>
          </div>
        </div>
      </LandingSection>

      <StickyMobileCta productKey={PRODUCT.key} label="Acceder" />
    </main>
  );
}
