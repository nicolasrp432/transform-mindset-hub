"use client";
import React from "react";
import { Check } from "lucide-react";
import CheckoutButton from "@/components/CheckoutButton";
import CountdownToMonthEnd from "@/components/landing/CountdownToMonthEnd";
import PaymentMethodsStrip from "@/components/landing/PaymentMethodsStrip";
import {
  formatAmount,
  getValueStackTotal,
  PRODUCTS,
} from "@/lib/products";

const PRODUCT = PRODUCTS.RE_CONECTATE;
const VALUE_TOTAL = getValueStackTotal(PRODUCT);

const FinalCTA = () => {
  const includes = [
    "6 semanas de contenido transformador en Mitra",
    "Acceso de por vida desde cualquier dispositivo",
    "Bitácora de Autoestima Diaria descargable",
    "Sesión de grupo en vivo con Ainara",
    "Mini curso para silenciar la voz crítica",
    "Garantía total de tranquilidad de 7 días",
  ];

  return (
    <section id="cta" className="py-16 sm:py-24 px-4 bg-white">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E5B40]">
            Tu acceso en Mitra
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-[#192820] leading-tight text-balance">
            Tu mente puede ser tu aliada. Solo necesitas aprender a escucharla
            con calma y estructura.
          </h2>
        </div>

        <div className="rounded-[2rem] bg-[#16231C] text-[#F6F2EA] p-6 sm:p-10 space-y-8 shadow-2xl border border-[#C98A6F]/30">
          <div className="rounded-2xl bg-[#101A15] border border-white/10 p-6 space-y-3">
            <p className="text-xs uppercase tracking-[0.24em] text-[#E2A58A] font-semibold mb-4">
              Lo que recibes y lo que vale
            </p>
            {PRODUCT.valueStack?.map((item) => (
              <div
                key={item.label}
                className="flex items-start justify-between gap-4 text-sm"
              >
                <span className="flex items-start gap-2.5 text-[#DDE4DE]">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#C98A6F]/20 flex items-center justify-center mt-0.5">
                    <Check className="w-3 h-3 text-[#E2A58A]" aria-hidden="true" />
                  </span>
                  {item.label}
                </span>
                <span className="text-[#9FB0A4] whitespace-nowrap">
                  {formatAmount(item.amount, PRODUCT.currency)}
                </span>
              </div>
            ))}
            {VALUE_TOTAL && (
              <div className="pt-4 mt-4 border-t border-white/12 flex items-center justify-between gap-4">
                <span className="font-medium text-white">
                  Valor total del programa
                </span>
                <span className="text-xl text-[#9FB0A4] line-through">
                  {VALUE_TOTAL}
                </span>
              </div>
            )}
          </div>

          <div className="text-center space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] text-[#E2A58A] font-semibold">
              Tu inversión hoy · Pago único
            </p>
            <p className="text-6xl md:text-7xl font-serif text-white leading-none">
              {PRODUCT.displayPrice}
            </p>
            <p className="text-sm text-[#C4D0C7]">
              IVA incluido · acceso de por vida en Mitra
            </p>
            <p className="text-sm text-[#E2A58A]">
              <CountdownToMonthEnd label="El precio de lanzamiento termina en" />
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 pt-2">
            {includes.map((item) => (
              <div key={item} className="flex items-start gap-2.5">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#C98A6F]/25 flex items-center justify-center mt-0.5">
                  <Check className="w-3 h-3 text-[#E2A58A]" aria-hidden="true" />
                </div>
                <p className="text-sm text-[#DDE4DE]">{item}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 space-y-5 flex flex-col items-center">
            <CheckoutButton
              variant="terracotta"
              productKey={PRODUCT.key}
              trackingLocation="reconectate_final"
              className="px-8 py-4 text-[16px] sm:text-[17px] w-full"
            >
              Sí, quiero mi seguridad interior — {PRODUCT.displayPrice}
            </CheckoutButton>
            <PaymentMethodsStrip
              tone="dark"
              className="items-center text-center [&_div]:justify-center [&_p]:justify-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
