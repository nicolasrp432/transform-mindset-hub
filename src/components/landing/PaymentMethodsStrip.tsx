import { Lock, ShieldCheck, Smartphone, CreditCard } from "lucide-react";

interface PaymentMethodsStripProps {
  tone?: "light" | "dark";
  showShippingSpain?: boolean;
  className?: string;
}

export default function PaymentMethodsStrip({
  tone = "light",
  showShippingSpain = false,
  className = "",
}: PaymentMethodsStripProps) {
  const isDark = tone === "dark";

  const pillClass = isDark
    ? "border-white/15 bg-white/[0.06] text-[#F6F2EA]"
    : "border-[#DCE5DE] bg-white text-[#1E332A]";

  const mutedClass = isDark ? "text-[#B8C6BD]" : "text-[#4D5E55]";
  const accentClass = isDark ? "text-[#E2A58A]" : "text-[#284B40]";

  return (
    <div className={`space-y-2.5 ${className}`}>
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold ${pillClass}`}
        >
          <Smartphone className={`w-3.5 h-3.5 ${accentClass}`} aria-hidden="true" />
          Bizum
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold ${pillClass}`}
        >
          <CreditCard className={`w-3.5 h-3.5 ${accentClass}`} aria-hidden="true" />
          Tarjeta · Apple / Google Pay
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-semibold ${pillClass}`}
        >
          Klarna · pago a plazos
        </span>
      </div>
      <p className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs ${mutedClass}`}>
        <span className="inline-flex items-center gap-1.5">
          <Lock className={`w-3.5 h-3.5 ${accentClass}`} aria-hidden="true" />
          Pago seguro con Stripe (SSL)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className={`w-3.5 h-3.5 ${accentClass}`} aria-hidden="true" />
          7 días de garantía
        </span>
        {showShippingSpain && <span>· Envío físico en España</span>}
      </p>
    </div>
  );
}
