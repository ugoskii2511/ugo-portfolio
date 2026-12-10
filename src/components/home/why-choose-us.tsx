import { BriefcaseBusiness, CodeXml, Cpu, Gauge, LifeBuoy, Lightbulb, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { WHY_CHOOSE_US } from "@/lib/capabilities";

const ICONS: Record<(typeof WHY_CHOOSE_US)[number]["key"], LucideIcon> = {
  innovation: Lightbulb,
  quality: CodeXml,
  modern: Cpu,
  business: BriefcaseBusiness,
  performance: Gauge,
  support: LifeBuoy,
};

/// Six reasons, as a hairline grid of cards.
export function WhyChooseUs() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {WHY_CHOOSE_US.map((item, index) => {
        const Icon = ICONS[item.key];
        return (
          <Reveal as="li" key={item.key} delay={(index % 3) * 60} className="bg-canvas p-7 sm:p-8">
            <span
              aria-hidden
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent-soft text-accent-bright"
            >
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-6 text-lg font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">{item.text}</p>
          </Reveal>
        );
      })}
    </ul>
  );
}
