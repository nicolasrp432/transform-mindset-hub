import { CheckCircle2, X } from "lucide-react";

interface BeforeAfterBridgeProps {
  beforeEyebrow?: string;
  beforeTitle: string;
  beforeItems: readonly string[];
  afterEyebrow?: string;
  afterTitle: string;
  afterItems: readonly string[];
  accent?: "olive" | "gold" | "terracotta" | "emerald";
}

const ACCENT_STYLES = {
  olive: {
    afterCard: "border-[#284B40]/25 bg-[#E9F2EC]",
    afterEyebrow: "text-[#1F4236]",
    afterIcon: "text-[#284B40]",
  },
  gold: {
    afterCard: "border-[#B8893A]/35 bg-[#FBF5E8]",
    afterEyebrow: "text-[#7A541A]",
    afterIcon: "text-[#946922]",
  },
  terracotta: {
    afterCard: "border-[#A6634B]/30 bg-[#FBF1EC]",
    afterEyebrow: "text-[#8A4A34]",
    afterIcon: "text-[#A6634B]",
  },
  emerald: {
    afterCard: "border-[#1B3B2E]/25 bg-[#E8F1EC]",
    afterEyebrow: "text-[#1B3B2E]",
    afterIcon: "text-[#1B3B2E]",
  },
} as const;

export default function BeforeAfterBridge({
  beforeEyebrow = "Antes · Sin estructura",
  beforeTitle,
  beforeItems,
  afterEyebrow = "Después · Con este método",
  afterTitle,
  afterItems,
  accent = "olive",
}: BeforeAfterBridgeProps) {
  const styles = ACCENT_STYLES[accent];

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="rounded-[1.75rem] border border-[#E5DFD6] bg-[#F7F4EE] p-7 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8E523A]">
          {beforeEyebrow}
        </p>
        <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#192820]">
          {beforeTitle}
        </h3>
        <ul className="mt-5 space-y-3">
          {beforeItems.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#46544D]"
            >
              <X
                className="w-4 h-4 mt-1 text-[#A45840] shrink-0"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={`rounded-[1.75rem] border p-7 sm:p-8 ${styles.afterCard}`}>
        <p
          className={`text-xs font-semibold uppercase tracking-[0.22em] ${styles.afterEyebrow}`}
        >
          {afterEyebrow}
        </p>
        <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#14231C]">
          {afterTitle}
        </h3>
        <ul className="mt-5 space-y-3">
          {afterItems.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#1F3329]"
            >
              <CheckCircle2
                className={`w-4 h-4 mt-1 shrink-0 ${styles.afterIcon}`}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
