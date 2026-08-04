import Image from "next/image";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { TIMELINE, VALUES } from "@/lib/data";

export default function About() {
  return (
    <section className="bg-paper py-24 md:py-32" id="about">
      <div className="max-w-container mx-auto px-5 md:px-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-start">
        <Reveal className="relative">
          <div className="relative h-[420px] lg:h-[560px]">
            <Image
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1000&q=80&auto=format"
              alt="Engineering and architecture at Dekunle Homes"
              fill
              className="object-cover"
            />
          </div>
          <div className="relative lg:absolute lg:-left-8 lg:-bottom-8 bg-navy text-white p-7 max-w-[260px] mt-4 lg:mt-0 font-display font-bold text-[15px] leading-[1.5]">
            <b className="block text-gold text-[26px] mb-1.5">12+</b>
            Years spent turning engineering discipline into real estate that
            holds its value
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionHead
              icon={
                <svg viewBox="0 0 100 100" fill="none" className="w-6 h-6">
                  <rect x="30" y="30" width="34" height="34" transform="rotate(45 47 47)" stroke="#C8A24D" strokeWidth="4" />
                </svg>
              }
              label="Who We Are"
              title="An engineering firm that happens to build homes."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="font-display text-[20px] md:text-[22px] font-semibold leading-[1.5] text-navy border-l-[3px] border-gold pl-6 my-8">
              &ldquo;To serve our clients and communities by delivering fast,
              professionally executed, and beautifully designed engineering
              and real estate solutions, without compromise.&rdquo;
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="flex flex-wrap gap-2.5 mb-12">
              {VALUES.map((v) => (
                <span
                  key={v}
                  className="border border-navy/10 bg-white px-4.5 py-2.5 text-[13.5px] font-semibold text-navy"
                >
                  {v}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="border-l border-navy/10 pl-7">
              {TIMELINE.map((t, i) => (
                <div key={t.title} className={`relative ${i !== TIMELINE.length - 1 ? "pb-8" : ""}`}>
                  <span className="absolute -left-[31.5px] top-1 w-2 h-2 rounded-full bg-gold" />
                  <h4 className="text-[16px] font-semibold text-navy mb-1.5">{t.title}</h4>
                  <p className="text-slate2 text-[14.5px] leading-[1.7]">{t.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
