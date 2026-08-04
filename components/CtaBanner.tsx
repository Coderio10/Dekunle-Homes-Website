import Link from "next/link";
import Reveal from "./Reveal";

export default function CtaBanner() {
  return (
    <section className="bg-navy py-24 md:py-32 text-center relative overflow-hidden">
      <div className="absolute -top-16 -right-16 opacity-[0.15]">
        <svg viewBox="0 0 200 200" fill="none" className="w-64 h-64 md:w-72 md:h-72">
          <circle cx="100" cy="100" r="90" stroke="#C8A24D" strokeWidth="2" />
        </svg>
      </div>
      <div className="max-w-container mx-auto px-5 md:px-8 relative">
        <Reveal>
          <h2 className="text-white text-[30px] md:text-[44px] lg:text-[52px] font-extrabold max-w-3xl mx-auto mb-8 leading-[1.15]">
            Let&rsquo;s Build Something That Lasts.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/contact"
              className="bg-gold text-navy font-bold text-[14.5px] px-8 py-4 border border-gold hover:bg-transparent hover:text-gold transition-colors"
            >
              Partner With Us
            </Link>
            <Link
              href="/projects"
              className="border border-white/40 text-white font-semibold text-[14.5px] px-8 py-4 hover:border-white hover:bg-white/5 transition-colors"
            >
              View Our Work
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
