import Image from "next/image";
import type { ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";

interface EditorialStoryBandProps {
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  quote?: string;
  bullets?: readonly string[];
  action?: ReactNode;
  imagePosition?: "left" | "right";
  theme?: "light" | "forest" | "obsidian" | "warm";
}

const THEME_MAP = {
  light: {
    wrap: "bg-white border border-[#DCE5DE] text-[#192820]",
    eyebrow: "text-[#8E523A]",
    title: "text-[#192820]",
    body: "text-[#42534A]",
    quote: "border-l-2 border-[#C98A6F] text-[#22362D] bg-[#FAF8F4]",
    bullet: "text-[#22362D]",
    icon: "text-[#284B40]",
  },
  warm: {
    wrap: "bg-[#FAF5EB] border border-[#E5D7BC] text-[#1E1A14]",
    eyebrow: "text-[#8A5F20]",
    title: "text-[#1E1A14]",
    body: "text-[#4A4135]",
    quote: "border-l-2 border-[#B8893A] text-[#2B2318] bg-white/75",
    bullet: "text-[#2B2318]",
    icon: "text-[#946922]",
  },
  forest: {
    wrap: "bg-[#15241D] border border-white/10 text-[#F6F2EA]",
    eyebrow: "text-[#DEC27D]",
    title: "text-white",
    body: "text-[#CBD6CE]",
    quote: "border-l-2 border-[#DEC27D] text-[#F6F2EA] bg-white/[0.05]",
    bullet: "text-[#E5ECE7]",
    icon: "text-[#DEC27D]",
  },
  obsidian: {
    wrap: "bg-[#191713] border border-[#B8893A]/25 text-[#F6F2EA]",
    eyebrow: "text-[#E2B565]",
    title: "text-white",
    body: "text-[#D4CEC2]",
    quote: "border-l-2 border-[#E2B565] text-[#F6F2EA] bg-white/[0.04]",
    bullet: "text-[#EAE4D8]",
    icon: "text-[#E2B565]",
  },
} as const;

export default function EditorialStoryBand({
  imageSrc,
  imageAlt,
  eyebrow,
  title,
  description,
  quote,
  bullets,
  action,
  imagePosition = "left",
  theme = "light",
}: EditorialStoryBandProps) {
  const t = THEME_MAP[theme];

  return (
    <div
      className={`rounded-[2rem] overflow-hidden shadow-[0_20px_50px_-28px_rgba(20,29,23,0.22)] ${t.wrap}`}
    >
      <div className="grid lg:grid-cols-2 items-stretch">
        <div
          className={`relative min-h-[290px] sm:min-h-[380px] ${
            imagePosition === "right" ? "lg:order-2" : ""
          }`}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
          <p
            className={`text-xs font-semibold uppercase tracking-[0.24em] ${t.eyebrow}`}
          >
            {eyebrow}
          </p>
          <h2 className={`mt-3 font-serif text-3xl sm:text-4xl leading-[1.1] ${t.title}`}>
            {title}
          </h2>
          <p className={`mt-4 text-[15px] sm:text-[16px] leading-relaxed ${t.body}`}>
            {description}
          </p>

          {quote && (
            <blockquote
              className={`mt-5 rounded-r-xl px-4 py-3.5 font-serif italic text-lg sm:text-xl leading-snug ${t.quote}`}
            >
              “{quote}”
            </blockquote>
          )}

          {bullets && bullets.length > 0 && (
            <ul className="mt-5 space-y-2.5">
              {bullets.map((b) => (
                <li
                  key={b}
                  className={`flex items-start gap-2.5 text-[15px] ${t.bullet}`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 mt-1 shrink-0 ${t.icon}`}
                    aria-hidden="true"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          {action && <div className="mt-7">{action}</div>}
        </div>
      </div>
    </div>
  );
}
