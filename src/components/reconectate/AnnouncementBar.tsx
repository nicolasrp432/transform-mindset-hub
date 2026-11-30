"use client";
import React from "react";
import CountdownToMonthEnd from "@/components/landing/CountdownToMonthEnd";

const AnnouncementBar = () => {
  const handleCTA = () => {
    const ctaSection = document.getElementById("cta");
    if (ctaSection) ctaSection.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="offer-banner w-full bg-[#192820] text-white py-2.5 px-4">
      <div className="container-editorial flex items-center justify-center gap-2 sm:gap-4 text-center text-xs sm:text-sm">
        <CountdownToMonthEnd label="Re-Conéctate (47 € · Bizum, Tarjeta y Klarna) · termina en" />
        <button
          type="button"
          onClick={handleCTA}
          className="hidden lg:block ml-4 font-semibold text-[#E2A58A] underline underline-offset-4 hover:text-white transition-colors"
        >
          Ver acceso →
        </button>
      </div>
    </div>
  );
};

export default AnnouncementBar;
