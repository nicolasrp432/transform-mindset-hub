"use client";
import React from "react";
import { Gift, BookOpen, Users } from "lucide-react";
import CheckoutButton from "@/components/CheckoutButton";
import { formatAmount, PRODUCTS } from "@/lib/products";

const BONUS_VALUES = PRODUCTS.RE_CONECTATE.valueStack.slice(1);

const Bonuses = () => {
  const icons = [
    <Gift key="gift" className="w-6 h-6 text-[#A6634B]" aria-hidden="true" />,
    <BookOpen key="book" className="w-6 h-6 text-[#A6634B]" aria-hidden="true" />,
    <Users key="users" className="w-6 h-6 text-[#A6634B]" aria-hidden="true" />,
  ];

  const bonusesData = BONUS_VALUES.map((bonus, index) => ({
    icon: icons[index],
    title: bonus.label,
    value: formatAmount(bonus.amount, PRODUCTS.RE_CONECTATE.currency),
  }));

  const bonusesTotal = formatAmount(
    BONUS_VALUES.reduce((sum, bonus) => sum + bonus.amount, 0),
    PRODUCTS.RE_CONECTATE.currency
  );

  return (
    <section className="py-16 sm:py-24 px-4 bg-[#FAF7F3] border-y border-[#E7DDD3]">
      <div className="max-w-5xl mx-auto text-center space-y-12">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#9E5B40]">
            Bonos incluidos sin coste extra
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-[#192820] leading-tight text-balance">
            Tres recursos extra para sostener tu cambio
          </h2>
          <p className="text-[16px] md:text-lg text-[#4D5E55] max-w-2xl mx-auto leading-relaxed text-balance">
            Al entrar en Re-Conéctate recibes también estos tres complementos
            valorados en {bonusesTotal}.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {bonusesData.map((bonus) => (
            <div
              key={bonus.title}
              className="bg-white rounded-[1.75rem] p-7 space-y-4 shadow-sm border border-[#E7DDD3] text-left flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex justify-center items-center w-12 h-12 rounded-2xl bg-[#FBF1EC]">
                    {bonus.icon}
                  </div>
                  <span className="rounded-full bg-[#ECF3ED] px-3 py-1 text-xs font-semibold text-[#1F4236]">
                    Incluido
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-serif text-[#192820] leading-snug">
                  {bonus.title}
                </h3>
              </div>
              <p className="pt-3 border-t border-[#F0EAE3] text-sm font-semibold text-[#8E523A]">
                Valor por separado: {bonus.value}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-5 pt-2">
          <p className="text-xl md:text-2xl font-serif text-[#192820]">
            Valor total en bonos:{" "}
            <span className="line-through text-[#6B7A72]">{bonusesTotal}</span>{" "}
            <span className="text-[#284B40] font-semibold">· Hoy incluidos</span>
          </p>
          <CheckoutButton
            variant="terracotta"
            productKey={PRODUCTS.RE_CONECTATE.key}
            trackingLocation="reconectate_bonuses"
            className="px-9 py-4 text-[16px]"
          >
            Quiero Re-Conéctate + los 3 bonos — {PRODUCTS.RE_CONECTATE.displayPrice}
          </CheckoutButton>
        </div>
      </div>
    </section>
  );
};

export default Bonuses;
