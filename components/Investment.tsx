import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { INVESTMENT_STEPS } from "@/lib/data";

export default function Investment() {
  return (
    <section className="py-24 md:py-32 bg-white" id="investment">
      <div className="max-w-container mx-auto px-5 md:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div>
          <Reveal>
            <SectionHead
              icon={
                <svg viewBox="0 0 100 100" fill="none" className="w-6 h-6">
                  <circle cx="50" cy="50" r="30" stroke="#C8A24D" strokeWidth="4" />
                  <circle cx="50" cy="50" r="10" stroke="#C8A24D" strokeWidth="4" />
                </svg>
              }
              label="Investment Opportunities"
              title="Joint investment, built on engineering transparency."
              description="Partner with us on selected developments and hold a real, documented stake, from land acquisition through to delivery and returns."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col mt-10">
              {INVESTMENT_STEPS.map((s, i) => (
                <div
                  key={s.n}
                  className={`flex gap-5 py-6 ${i !== 0 ? "border-t border-navy/10" : ""}`}
                >
                  <span className="font-display font-extrabold text-[15px] text-gold min-w-[34px]">
                    {s.n}
                  </span>
                  <div>
                    <h4 className="text-[17px] font-semibold text-navy mb-1.5">{s.title}</h4>
                    <p className="text-[14px] text-slate2 leading-[1.65]">{s.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <Link
              href="/contact"
              className="inline-block mt-9 bg-navy text-white border border-navy font-bold text-[14.5px] px-8 py-4 hover:bg-transparent hover:text-navy transition-colors"
            >
              Discuss an Investment
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative">
          <div className="relative h-[340px] lg:h-[520px]">
            <Image
              src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=900&q=80&auto=format"
              alt="Construction site representing investment growth"
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute top-4 right-4 lg:-top-6 lg:-right-6 bg-gold text-navy p-5 text-center font-display w-[130px]">
            <b className="block text-[24px] font-extrabold">8+</b>
            <span className="block text-[11px] font-semibold mt-1">
              Active Opportunities
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
