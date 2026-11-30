import ProductJourney from "@/components/landing/ProductJourney";
import type { Metadata } from "next";
import Hero from "@/components/reconectate/Hero";
import AnnouncementBar from "@/components/reconectate/AnnouncementBar";
import Problem from "@/components/reconectate/Problem";
import Differentiator from "@/components/reconectate/Differentiator";
import Authority from "@/components/reconectate/Authority";
import Testimonials from "@/components/reconectate/Testimonials";
import Offer from "@/components/reconectate/Offer";
import Bonuses from "@/components/reconectate/Bonuses";
import Guarantee from "@/components/reconectate/Guarantee";
import FAQ from "@/components/reconectate/FAQ";
import FinalCTA from "@/components/reconectate/FinalCTA";
import StickyMobileCta from "@/components/landing/StickyMobileCta";
import CheckoutButton from "@/components/CheckoutButton";
import {
  BeforeAfterBridge,
  EditorialStoryBand,
  LandingSection,
} from "@/components/landing";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Re-Conéctate | Programa de autoestima y seguridad interior",
  description:
    "Programa guiado de 6 semanas para transformar tu autocrítica en confianza real, sin depender de la aprobación externa. Acceso de por vida en Mitra y garantía de 7 días.",
  openGraph: {
    title: "Re-Conéctate | Programa de autoestima y seguridad interior",
    description:
      "Libérate de tu mente crítica y reconstruye tu seguridad interior en 6 semanas, con el método de Ainara.",
    type: "website",
    images: ["/images/editorial/reconectate-hogar.webp"],
  },
};

export default function ReConectatePage() {
  return (
    <main className="flex flex-col min-h-screen bg-base has-sticky-cta">
      <AnnouncementBar />
      <Hero />
      <ProductJourney kind="program" />

      {/* Bloque sensorial exclusivo de Re-Conéctate: Lino + Terracota (Volver a tu hogar interior) */}
      <LandingSection tone="surface">
        <EditorialStoryBand
          theme="light"
          imageSrc="/images/editorial/reconectate-hogar.webp"
          imageAlt="Rincón luminoso con sillón de lino cálido, manta terracota y eucalipto representando seguridad interior"
          eyebrow="VOLVER A HABITARTE · 6 SEMANAS EN MITRA"
          title={
            <>
              Dejar de buscar permiso fuera para{" "}
              <em className="italic text-[#A6634B]">
                sentirte en casa dentro de ti
              </em>
            </>
          }
          description="Re-Conéctate no va de repetir afirmaciones delante del espejo mientras por dentro te exiges sin descanso. Son seis semanas guiadas para desmontar tu mente crítica, aprender a sostener límites sin culpa y reconstruir una seguridad interior real."
          quote="La autoestima no consiste en no dudar nunca, sino en no abandonarte cuando aparece la duda."
          bullets={[
            "6 semanas ordenadas paso a paso dentro de la plataforma Mitra.",
            "Incluye Bitácora de Autoestima Diaria + Mini curso contra la voz crítica.",
            "Acceso de por vida, a tu ritmo real y con 7 días de garantía.",
          ]}
          action={
            <CheckoutButton
              variant="terracotta"
              productKey={PRODUCTS.RE_CONECTATE.key}
              trackingLocation="reconectate_story"
            >
              Entrar en Re-Conéctate — {PRODUCTS.RE_CONECTATE.displayPrice}
            </CheckoutButton>
          }
        />

        <div className="mt-10">
          <BeforeAfterBridge
            accent="terracotta"
            beforeTitle="Dependiendo de la aprobación externa"
            beforeItems={[
              "Dudar de tus decisiones hasta que alguien más te confirma que haces bien.",
              "Decir que sí por miedo a decepcionar aunque por dentro estés agotada.",
              "Vivir con una voz interna que minimiza tus logros y amplifica cada error.",
            ]}
            afterTitle="Sosteniendo tu seguridad interior"
            afterItems={[
              "Poner límites claros con serenidad, sin culpa ni explicaciones interminables.",
              "Transformar el diálogo autocrítico en un aliado firme y compasivo.",
              "Sentir paz contigo misma al tomar decisiones alineadas con lo que necesitas.",
            ]}
          />
        </div>
      </LandingSection>

      <Problem />
      <Differentiator />
      <Authority />
      <Testimonials />
      <Offer />
      <Bonuses />
      <Guarantee />
      <FAQ />
      <FinalCTA />
      <StickyMobileCta
        productKey={PRODUCTS.RE_CONECTATE.key}
        label="Empezar"
      />
    </main>
  );
}
