"use client";
import React from "react";
import { Check } from "lucide-react";
import CheckoutButton from "@/components/CheckoutButton";
import ModulesAccordion from "@/components/reconectate/ModulesAccordion";
import PaymentMethodsStrip from "@/components/landing/PaymentMethodsStrip";
import { PRODUCTS } from "@/lib/products";

const Offer = () => {
  const benefits = [
    "Identificarás y desactivarás los patrones de autocrítica que sabotean tu paz",
    "Desarrollarás una relación amable, firme y compasiva contigo misma",
    "Construirás una autoestima sólida que no dependa de la aprobación externa",
    "Recuperarás calma y criterio claro al poner límites y tomar decisiones",
    "Tendrás una Bitácora diaria y ejercicios prácticos para sostener tu avance",
  ];

  return (
    <section id="contenido" className="py-16 sm:py-24 px-4 bg-white">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E5B40]">
            Programa guiado en Mitra · 6 semanas
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-[#192820] text-balance">
            Re-Conéctate
          </h2>
          <p className="text-xl md:text-2xl text-[#2A3D34] max-w-3xl mx-auto leading-relaxed text-balance">
            El camino estructurado hacia tu seguridad interior y una autoestima
            que no tambalea ante la opinión ajena.
          </p>
        </div>

        <div className="bg-[#FAF7F3] border border-[#E7DDD3] rounded-[2rem] p-8 md:p-12 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8E523A]">
            Lo que cambia al recorrer estas 6 semanas
          </p>
          <div className="space-y-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#A6634B] flex items-center justify-center mt-0.5">
                  <Check className="w-3.5 h-3.5 text-white" aria-hidden="true" />
                </div>
                <p className="text-[#22362D] text-[16px] leading-relaxed">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>

        <ModulesAccordion />

        <div className="flex flex-col items-center gap-4 pt-2">
          <CheckoutButton
            variant="terracotta"
            productKey={PRODUCTS.RE_CONECTATE.key}
            trackingLocation="reconectate_offer"
            className="px-9 py-4 text-[16px]"
          >
            Quiero comenzar mi transformación — {PRODUCTS.RE_CONECTATE.displayPrice}
          </CheckoutButton>
          <PaymentMethodsStrip
            tone="light"
            className="items-center text-center [&_div]:justify-center [&_p]:justify-center"
          />
        </div>
      </div>
    </section>
  );
};

export default Offer;
