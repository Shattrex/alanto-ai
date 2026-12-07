import { ENGAGEMENT } from "../data/content";
import { CTA, SECTION } from "../config/site";
import BookButton from "./ui/BookButton";
import CornerMarks from "./ui/CornerMarks";
import { Check } from "./ui/Icons";
import Reveal from "./ui/Reveal";
import { Section, SectionHeader } from "./ui/Section";

/** Custom high-ticket engagement panel. No public prices. */
export default function EngagementPanel() {
  const e = ENGAGEMENT;
  return (
    <Section id={SECTION.pricing} tone="raised">
      <div className="shell">
        <SectionHeader
          eyebrow="THE ENGAGEMENT"
          title="NOT A PACKAGE. A PRIVATE DEPLOYMENT."
          sub="If one seller finding you first is worth six figures, the question is not the price of Alanto. It is whether your expertise is findable when they start looking."
        />

        <Reveal y={36}>
          <div className="relative border border-line-strong bg-base">
            <CornerMarks size={14} inset={-5} />
            <div className="absolute inset-x-0 top-0 h-px hair-top" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_0%_0%,rgba(185,217,255,0.07),transparent_50%)]" />

            <div className="relative grid lg:grid-cols-[1.05fr_1fr]">
              <div className="border-b border-line p-7 md:p-12 lg:border-b-0 lg:border-r">
                <div className="label-xs mb-5 flex items-center gap-2 text-ice">
                  <span className="dot-live h-1.5 w-1.5 rounded-full bg-ice" />
                  BY CONVERSATION ONLY
                </div>
                <h3 className="display text-[clamp(1.9rem,3.8vw,3.3rem)]">{e.title}</h3>
                <p className="mt-5 max-w-md text-[16px] leading-relaxed text-mute">{e.sub}</p>

                <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-3">
                  {e.stakes.map((s) => (
                    <div key={s.label} className="bg-r1 p-5 md:p-6">
                      <div className="label-xs mb-4 text-dim">{s.label}</div>
                      <div className="font-display text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-none tracking-[-0.03em] text-fg">
                        {s.value}
                      </div>
                      <p className="mt-4 text-[14px] leading-relaxed text-mute">{s.note}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <BookButton label={CTA.discuss} size="lg" arrow className="w-full sm:w-auto" />
                  <p className="label-xs mt-5 normal-case tracking-[0.03em] text-dim">{e.fine}</p>
                </div>
              </div>

              <div className="p-7 md:p-12">
                <div className="label-xs mb-6 text-fg">WHAT A DEPLOYMENT INCLUDES</div>
                <ul className="divide-y divide-line border-y border-line">
                  {e.includes.map((it, i) => (
                    <li key={it} className="flex items-center gap-4 py-3.5">
                      <span className="label-xs w-6 text-dim">0{i + 1}</span>
                      <span className="flex-1 text-[16px] text-fg/90">{it}</span>
                      <Check size={13} className="text-ice/80" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
