import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import ServiceIcon from "./ServiceIcons";
import { SERVICES } from "@/lib/data";

export default function Services() {
  return (
    <section className="py-24 md:py-32 bg-white" id="services">
      <div className="max-w-container mx-auto px-5 md:px-8">
        <div className="flex justify-between items-end gap-10 flex-wrap mb-14">
          <Reveal>
            <SectionHead
              icon={
                <svg viewBox="0 0 100 100" fill="none" className="w-6 h-6">
                  <circle cx="50" cy="50" r="30" stroke="#C8A24D" strokeWidth="4" />
                </svg>
              }
              label="What We Do"
              title="Seven disciplines, one standard of execution."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-[340px] text-slate2 text-[15px] leading-[1.7]">
              Every service below is delivered under the same
              engineering-first philosophy, from the first site survey to the
              last tenant handover.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-navy/10 border border-navy/10">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="bg-white p-9 min-h-[270px] flex flex-col justify-between transition-all duration-300 hover:bg-navy hover:-translate-y-1 group"
              >
                <span className="font-display text-[13px] font-bold text-slate2 group-hover:text-gold transition-colors">
                  {s.num}
                </span>
                <div className="my-5 text-gold">
                  <ServiceIcon icon={s.icon} />
                </div>
                <div>
                  <h3 className="text-[19px] font-semibold text-navy group-hover:text-white transition-colors mb-2.5">
                    {s.title}
                  </h3>
                  <p className="text-[14px] text-slate2 group-hover:text-white/75 transition-colors leading-[1.65]">
                    {s.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
