import ProgramShowcase from "@/components/products/ProgramShowcase";
import { BookOpen, HeartHandshake, Layers } from "lucide-react";
import LandingHero from "@/components/landing/LandingHero";
import LandingSection from "@/components/landing/LandingSection";
import PaymentMethodsStrip from "@/components/landing/PaymentMethodsStrip";
import { PRODUCTS } from "@/lib/products";
import CheckoutButton from "@/components/CheckoutButton";

export default function Hero() {
  return (
    <LandingSection className="relative overflow-hidden">
      <LandingHero
        category="program"
        badge="MITRA · RE-CONÉCTATE"
        title={
          <>
            Vuelve a escucharte.
            <br />
            <em>Reconecta contigo.</em>
          </>
        }
        lead="Un programa guiado de seis semanas para transformar tu autocrítica en seguridad interior real y dejar de depender de la aprobación externa. Acceso de por vida en Mitra."
        trust={[
          { icon: BookOpen, label: "6 semanas de contenido" },
          { icon: Layers, label: "3 bonos incluidos" },
          { icon: HeartHandshake, label: "7 días de garantía" },
        ]}
        actions={
          <>
            <CheckoutButton
              variant="terracotta"
              productKey={PRODUCTS.RE_CONECTATE.key}
              trackingLocation="reconectate_hero"
            >
              Empezar Re-Conéctate — {PRODUCTS.RE_CONECTATE.displayPrice}
            </CheckoutButton>
            <a className="editorial-link" href="#contenido">
              Explorar las 6 semanas
            </a>
          </>
        }
        visual={
          <ProgramShowcase
            imageSrc="/images/editorial/reconectate-hogar.webp"
            imageAlt="Rincón luminoso de calma con sillón de lino, manta terracota y eucalipto bajo luz cálida de mañana"
            badge="MITRA · PROGRAMA 6 SEMANAS"
            eyebrow="VOLVER A TU HOGAR INTERIOR"
            title="Re-Conéctate"
            detail="6 semanas guiadas + Bitácora de Autoestima + Mini curso crítico interno."
          />
        }
      >
        <PaymentMethodsStrip tone="light" className="pt-2" />
      </LandingHero>
    </LandingSection>
  );
}
