import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { PROCESS_STEPS } from "@/lib/data";

export default function Process() {
  return (
    <section className="bg-navy py-24 md:py-32" id="process">
      <div className="max-w-container mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHead
            icon={
              <svg viewBox="0 0 100 100" fill="none" className="w-6 h-6">
                <path d="M10 50H90M70 30L90 50L70 70" stroke="#C8A24D" strokeWidth="4" />
              </svg>
            }
            label="Our Process"
            title="Six stages. No shortcuts."
            light
          />
        </Reveal>

        <div className="relative flex flex-col lg:flex-row lg:justify-between gap-9 lg:gap-0 mt-16">
          <div className="hidden lg:block absolute top-[17px] left-0 right-0 h-px bg-white/15" />
          {PROCESS_STEPS.map((s, i) => (
            <Reveal key={s.n} delay={(i % 3) * 0.1} className="flex-1 lg:pr-5 relative">
              <div className="w-[34px] h-[34px] border border-gold rounded-full flex items-center justify-center bg-navy font-display text-[12.5px] font-bold text-gold mb-5 relative z-[2]">
                {s.n}
              </div>
              <h4 className="text-[15.5px] text-white mb-2 font-semibold">{s.title}</h4>
              <p className="text-[13px] text-white/60 leading-[1.6]">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
