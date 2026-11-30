import ProductJourney from "@/components/landing/ProductJourney";
import type { Metadata } from "next";
import BookShowcase from "@/components/products/BookShowcase";
import Link from "next/link";
import {
  BadgeCheck,
  BookOpenText,
  CheckCircle2,
  Crown,
  Gift,
  HeartHandshake,
  Shield,
  Sparkles,
  Truck,
} from "lucide-react";
import CheckoutButton from "@/components/CheckoutButton";
import {
  EditorialStoryBand,
  FaqAccordion,
  FeatureGrid,
  FinalCtaCard,
  GuaranteeBlock,
  LandingHero,
  LandingSection,
  OfferBanner,
  PaymentMethodsStrip,
  PriceBand,
  SectionHeading,
  StickyMobileCta,
  TestimonialSplit,
  type FaqItem,
  type IconItem,
  type Testimonial,
  type TrustItem,
} from "@/components/landing";
import { getProduct, PRODUCTS, type ProductKey } from "@/lib/products";

const BLANDA = PRODUCTS.LIBRO_PRINCESA_TAPA_BLANDA;
const DURA = PRODUCTS.LIBRO_PRINCESA_TAPA_DURA;

const EDITIONS: readonly {
  productKey: ProductKey;
  badge: string;
  featured?: boolean;
  description: string;
  bullets: readonly string[];
}[] = [
  {
    productKey: BLANDA.key,
    badge: "Lectura ligera",
    description:
      "Edición física cómoda y ligera para llevar contigo, leer sin prisas y subrayar tus frases favoritas.",
    bullets: [
      "Encuadernación flexible de tacto agradable",
      "Envío físico directo a cualquier dirección en España",
      "Pago seguro con Bizum, Tarjeta o Klarna",
    ],
  },
  {
    productKey: DURA.key,
    badge: "Edición coleccionista · Regalo",
    featured: true,
    description:
      "Edición premium en tapa dura diseñada para atesorar en tu mesilla o regalar a una mujer especial.",
    bullets: [
      "Acabado rígido de larga duración para conservar o regalar",
      "Ideal para compartir con hijas, madres o amigas",
      "Envío físico a España · Pago con Bizum, Tarjeta o Klarna",
    ],
  },
];

const HERO_TRUST: readonly TrustItem[] = [
  { icon: BookOpenText, label: "Tapa blanda y tapa dura" },
  { icon: Truck, label: "Envío en España" },
  { icon: Shield, label: "Bizum · Tarjeta · Klarna" },
];

const FEATURED_BENEFITS = [
  "Un cuento simbólico y adulto sobre recuperar tu valor propio",
  "Metáforas delicadas para sanar heridas del pasado sin dureza",
  "Disponible en tapa blanda y edición regalo en tapa dura",
  "Cobro seguro en Stripe con envío directo a tu domicilio en España",
];

const INCLUDES: readonly IconItem[] = [
  {
    icon: BookOpenText,
    title: "Edición física cuidada",
    text: "Un libro impreso para leer despacio, atesorar y volver a él.",
  },
  {
    icon: Crown,
    title: "Símbolo de empoderamiento",
    text: "Una metáfora poderosa sobre dejar de buscar aprobación fuera.",
  },
  {
    icon: Gift,
    title: "Regalo con significado",
    text: "Muchas lectoras lo regalan a sus hijas, hermanas o amigas.",
  },
  {
    icon: Truck,
    title: "Envío en España",
    text: "Recogemos tu dirección en Stripe para enviártelo a casa.",
  },
];

const TESTIMONIALS: readonly Testimonial[] = [
  {
    quote:
      "Un cuento precioso que me hizo reflexionar sobre mi propio valor. Se lo he leído a mi hija y ambas lo amamos.",
    name: "Laura M.",
    role: "Conectó con la historia",
    stars: 5,
  },
  {
    quote:
      "La metáfora de la corona es tan poderosa. Me ayudó a darme cuenta de que mi verdadero valor no está en lo que esperan de mí.",
    name: "Elena S.",
    role: "Encontró su fuerza interior",
    stars: 5,
  },
];

const FAQ: readonly FaqItem[] = [
  {
    question: "¿Qué diferencia hay entre tapa blanda y tapa dura?",
    answer:
      "El contenido literario es el mismo. La tapa blanda (22,37 €) es ligera y manejable para lectura cotidiana; la tapa dura (26,84 €) tiene un acabado rígido de colección, ideal para conservar o regalar.",
  },
  {
    question: "¿Dónde realizáis el envío físico?",
    answer:
      "Realizamos envíos a toda España. En la pasarela segura de Stripe podrás indicar tu dirección postal y teléfono de contacto para la entrega.",
  },
  {
    question: "¿Puedo pagar con Bizum o Klarna?",
    answer:
      "Sí. Al elegir tu edición accederás al checkout oficial de Stripe donde puedes pagar con Bizum, Tarjeta, Apple Pay, Google Pay o Klarna.",
  },
  {
    question: "¿Es un libro infantil o para mujeres adultas?",
    answer:
      "Es un cuento simbólico pensado principalmente para mujeres adultas que desean sanar su autoestima y recuperar su voz propia, aunque muchas madres también lo comparten con sus hijas.",
  },
];

export const metadata: Metadata = {
  title: "La Princesa que perdió su corona | Libro físico",
  description:
    "Un cuento simbólico sobre empoderamiento femenino, sanación emocional y valor propio. Disponible en tapa blanda y tapa dura con envío en España.",
  openGraph: {
    title: "La Princesa que perdió su corona | Libro físico",
    description:
      "Tapa blanda y tapa dura de colección. Paga de forma segura con Stripe (Bizum, Tarjeta o Klarna).",
    type: "website",
    images: ["/images/editorial/princesa-corona.webp"],
  },
};

const secondaryLink =
  "inline-flex items-center justify-center gap-2 px-7 py-4 border border-border rounded-full font-medium text-[15px] text-text hover:bg-surface transition-colors duration-300";

export default function LibroPrincesaPage() {
  return (
    <main data-accent="stone" className="has-sticky-cta">
      <OfferBanner>
        Edición física disponible · Tapa blanda ({BLANDA.displayPrice}) y Tapa
        dura ({DURA.displayPrice}) · Envío en España
      </OfferBanner>

      <LandingSection
        className="relative overflow-hidden"
        containerClassName="relative z-10"
      >
        <LandingHero
          ratio="balanced"
          badge="CUENTO SIMBÓLICO · EDICIÓN FÍSICA"
          title={
            <>
              La Princesa que perdió{" "}
              <em>su corona</em>
            </>
          }
          lead="Un relato íntimo sobre el empoderamiento femenino, la sanación de heridas del pasado y el momento exacto en el que dejas de entregar tu valor a quien no sabe sostenerlo."
          trust={HERO_TRUST}
          actions={
            <>
              <CheckoutButton
                productKey={BLANDA.key}
                trackingLocation="princesa_hero_blanda"
              >
                Tapa blanda — {BLANDA.displayPrice}
              </CheckoutButton>
              <CheckoutButton
                variant="gold"
                productKey={DURA.key}
                trackingLocation="princesa_hero_dura"
              >
                Tapa dura — {DURA.displayPrice}
              </CheckoutButton>
            </>
          }
          visual={<BookShowcase product="princess" priority />}
        >
          <PaymentMethodsStrip tone="light" showShippingSpain className="pt-1" />

          <ul className="grid gap-2.5 text-sm text-text-muted">
            {FEATURED_BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2">
                <BadgeCheck
                  className="w-4 h-4 text-mark shrink-0"
                  aria-hidden="true"
                />
                {benefit}
              </li>
            ))}
          </ul>
        </LandingHero>
      </LandingSection>

      <nav
        className="sales-section-nav container-editorial"
        aria-label="Secciones de este recurso"
      >
        <a href="#historia">La historia</a>
        <a href="#contenido">Elegir edición</a>
        <a href="#resenas">Lectores</a>
        <a href="#preguntas">Preguntas frecuentes</a>
      </nav>

      <ProductJourney kind="resource" />

      {/* Bloque poético exclusivo: Pergamino cálido + Corona en oro cepillado */}
      <LandingSection id="historia" tone="surface">
        <EditorialStoryBand
          theme="warm"
          imageSrc="/images/editorial/princesa-corona.webp"
          imageAlt="Corona minimalista dorada forjada a mano descansando sobre lino crema junto a una rama de olivo bajo luz de tarde"
          eyebrow="EL SÍMBOLO DE LA CORONA"
          title={
            <>
              Hay historias que no se leen solo con los ojos:{" "}
              <em className="italic text-[#8A5F20]">se sienten como un espejo</em>
            </>
          }
          description="A veces perdemos nuestra corona sin darnos cuenta: cediendo límites, intentando encajar o buscando que alguien desde fuera confirme cuánto valemos. Este libro te acompaña con ternura y lucidez a recordar que tu valor nunca estuvo en manos ajenas."
          quote="La corona verdadera no la coloca nadie desde fuera: se elige cuando vuelves a mirarte con voz propia."
          bullets={[
            "Para ti, si estás cerrando una etapa y quieres recordar tu fuerza interior.",
            "Para regalar a una hija, hermana o amiga que merece volver a brillar.",
            "Lectura cálida, evocadora y atemporal que se queda contigo para siempre.",
          ]}
          action={
            <CheckoutButton
              variant="gold"
              productKey={DURA.key}
              trackingLocation="princesa_story_dura"
            >
              Conseguir edición tapa dura — {DURA.displayPrice}
            </CheckoutButton>
          }
        />
      </LandingSection>

      <LandingSection id="contenido">
        <SectionHeading
          eyebrow="Versiones disponibles"
          title="Elige tu edición física"
          description="Ambas ediciones se envían directamente a tu dirección en España a través de nuestra pasarela segura de Stripe."
        />

        <div className="grid gap-6 md:grid-cols-2 items-stretch">
          {EDITIONS.map((edition) => {
            const product = getProduct(edition.productKey);
            return (
              <article
                key={edition.productKey}
                className={`flex flex-col justify-between rounded-[2rem] p-7 md:p-9 transition-shadow duration-300 ${
                  edition.featured
                    ? "bg-[#192921] text-white border border-[#C49A45]/45 shadow-xl"
                    : "bg-white border border-[#DCE5DE] shadow-sm hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${
                          edition.featured
                            ? "bg-[#C49A45]/20 text-[#EBD08A]"
                            : "bg-[#ECF3ED] text-[#1F4236]"
                        }`}
                      >
                        <Crown className="w-3.5 h-3.5" aria-hidden="true" />
                        {edition.badge}
                      </span>
                      <h3
                        className={`mt-4 text-3xl ${
                          edition.featured ? "text-white" : "text-[#192820]"
                        }`}
                      >
                        {product.shortName}
                      </h3>
                    </div>
                    <div className="text-right shrink-0">
                      <p
                        className={`text-[11px] uppercase tracking-[0.2em] ${
                          edition.featured ? "text-[#B4C3B9]" : "text-[#5D6F65]"
                        }`}
                      >
                        Precio final
                      </p>
                      <p
                        className={`mt-1 font-serif text-4xl font-medium ${
                          edition.featured ? "text-[#EBD08A]" : "text-[#192820]"
                        }`}
                      >
                        {product.displayPrice}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`mt-4 text-[15px] leading-relaxed ${
                      edition.featured ? "text-[#D3DDD6]" : "text-[#4D5E55]"
                    }`}
                  >
                    {edition.description}
                  </p>

                  <ul
                    className={`mt-5 space-y-2.5 text-sm ${
                      edition.featured ? "text-[#E6ECE7]" : "text-[#253A32]"
                    }`}
                  >
                    {edition.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            edition.featured ? "text-[#EBD08A]" : "text-[#284B40]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-3">
                  <CheckoutButton
                    variant={edition.featured ? "gold" : "primary"}
                    productKey={edition.productKey}
                    trackingLocation={`princesa_card_${edition.productKey}`}
                    className="w-full"
                  >
                    Comprar {product.shortName} — {product.displayPrice}
                  </CheckoutButton>
                  <p
                    className={`text-center text-xs ${
                      edition.featured ? "text-[#B4C3B9]" : "text-[#5D6F65]"
                    }`}
                  >
                    Bizum · Tarjeta · Klarna · Envío en España
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </LandingSection>

      <LandingSection tone="surface">
        <SectionHeading
          eyebrow="Lo que hace único a este libro"
          title="Un objeto cuidado para leer y regalar"
        />
        <FeatureGrid items={INCLUDES} />
      </LandingSection>

      <LandingSection id="resenas">
        <TestimonialSplit
          eyebrow="Reseñas"
          title="Lo que dicen quienes ya lo han leído"
          description="Una historia para quienes quieren reconectar con su valor y su voz interior."
          items={TESTIMONIALS}
        />
      </LandingSection>

      <LandingSection id="precios" tone="surface">
        <PriceBand
          productKey={BLANDA.key}
          eyebrow="Edición física · España"
          title="Llévate esta historia a casa"
          description="Elige tu edición y completa tu pedido en 30 segundos con Bizum, Tarjeta o Klarna."
          badges={[
            { icon: Shield, label: "Bizum · Tarjeta · Klarna" },
            { icon: HeartHandshake, label: "Envío en España" },
          ]}
          priceLabel="Desde"
          priceNote="Tapa blanda · pago único"
          ctaLabel={`Comprar ahora — ${BLANDA.displayPrice}`}
        />
      </LandingSection>

      <LandingSection>
        <GuaranteeBlock
          signature="Ainara"
          signatureRole="Autora de «La Princesa que perdió su corona»"
        >
          Tu compra está protegida por Stripe y nuestro acompañamiento directo.
          Si tienes cualquier duda con tu envío o quieres dedicarlo como regalo,
          escríbeme y lo cuidamos juntas.
        </GuaranteeBlock>
      </LandingSection>

      <LandingSection tone="surface" id="preguntas">
        <SectionHeading eyebrow="Preguntas frecuentes" title="Resuelve tus dudas" />
        <FaqAccordion items={FAQ} />
      </LandingSection>

      <LandingSection>
        <FinalCtaCard
          icon={Sparkles}
          title="La corona verdadera se elige en voz propia."
          description="Lleva contigo esta historia en el formato que prefieras y completa tu compra con Stripe."
          actions={
            <>
              <CheckoutButton
                productKey={BLANDA.key}
                trackingLocation="princesa_final_blanda"
              >
                Tapa blanda — {BLANDA.displayPrice}
              </CheckoutButton>
              <CheckoutButton
                variant="gold"
                productKey={DURA.key}
                trackingLocation="princesa_final_dura"
              >
                Tapa dura — {DURA.displayPrice}
              </CheckoutButton>
            </>
          }
          footnote={
            <>
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              Envío en España · Stripe · Bizum, Tarjeta y Klarna
            </>
          }
        >
          <div className="mt-8">
            <Link href="/herramientas" className={secondaryLink}>
              Ver todas las herramientas
            </Link>
          </div>
        </FinalCtaCard>
      </LandingSection>

      <StickyMobileCta productKey={BLANDA.key} label="Comprar" />
    </main>
  );
}
