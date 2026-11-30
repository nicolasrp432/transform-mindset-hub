"use client";

import { useState } from "react";
import { AlertCircle, Loader2 } from "lucide-react";
import { findProduct, type ProductKey } from "@/lib/products";
import { trackEvent } from "@/lib/analytics";

interface CheckoutButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "inverse" | "terracotta" | "gold";
  productKey?: ProductKey;
  trackingLocation?: string;
}

export default function CheckoutButton({
  children,
  className = "",
  variant = "primary",
  productKey = "guia-practica",
  trackingLocation = "page",
}: CheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  const product = findProduct(productKey);

  const handleCheckout = async () => {
    setFailed(false);

    trackEvent("checkout_click", {
      productKey,
      price: product?.displayPrice ?? "",
      location: trackingLocation,
      mode: product?.stripePaymentLink ? "payment_link" : "api_session",
    });

    // Redirección directa al Payment Link oficial de Stripe (Bizum, Klarna, Tarjeta, Apple/Google Pay)
    if (product?.stripePaymentLink) {
      window.location.href = product.stripePaymentLink;
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productKey }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
        return;
      }

      console.error("No checkout URL returned", data);
      setFailed(true);
    } catch (error) {
      console.error("Checkout error:", error);
      setFailed(true);
    }

    setLoading(false);
  };

  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-7 sm:px-8 py-4 rounded-full font-semibold tracking-wide text-[15px] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none cursor-pointer";

  const variants = {
    primary: "bg-[#284B40] hover:bg-[#1E3A31] text-white shadow-lg shadow-[#284B40]/20",
    inverse:
      "bg-white text-[#1E3A31] border border-border shadow-sm hover:bg-[#F5F8F6]",
    terracotta:
      "bg-[#C98A6F] hover:bg-[#D6987D] text-[#141D17] shadow-lg shadow-[#C98A6F]/30",
    gold:
      "bg-[#B8893A] hover:bg-[#C79744] text-[#181510] shadow-lg shadow-[#B8893A]/25",
  };

  return (
    <>
      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Procesando…
          </>
        ) : (
          <>{children}</>
        )}
      </button>
      {failed && (
        <p
          role="alert"
          className="mt-3 flex items-center justify-center gap-1.5 text-sm text-red-700"
        >
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          No hemos podido abrir el pago. Inténtalo de nuevo en unos segundos.
        </p>
      )}
    </>
  );
}
