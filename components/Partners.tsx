import Reveal from "./Reveal";
import { PARTNERS } from "@/lib/data";

export default function Partners() {
  return (
    <section className="py-20 bg-white border-y border-navy/10">
      <div className="max-w-container mx-auto px-5 md:px-8">
        <Reveal>
          <p className="text-[13px] font-bold tracking-wide text-slate2 uppercase mb-10 text-center">
            Trusted by institutions and partners
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-px bg-navy/10 border border-navy/10">
            {PARTNERS.map((p) => (
              <div
                key={p}
                className="bg-white h-[110px] flex items-center justify-center px-5 grayscale opacity-55 hover:opacity-100 transition-opacity"
              >
                <span className="font-display font-extrabold text-[15px] text-navy tracking-wide text-center">
                  {p}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
