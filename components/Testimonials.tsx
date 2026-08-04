"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { TESTIMONIALS } from "@/lib/data";

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLDivElement>(".testi-card");
    const width = (card?.offsetWidth ?? 500) + 26;
    track.scrollBy({ left: dir * width, behavior: "smooth" });
  };

  return (
    <section className="py-24 md:py-28 bg-paper">
      <div className="max-w-container mx-auto px-5 md:px-8">
        <Reveal>
          <SectionHead
            icon={
              <svg viewBox="0 0 100 100" fill="none" className="w-6 h-6">
                <rect x="20" y="30" width="60" height="40" stroke="#C8A24D" strokeWidth="4" />
              </svg>
            }
            label="Testimonials"
            title="What our clients and partners say."
          />
        </Reveal>

        <Reveal delay={0.1} className="relative mt-12">
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto no-scrollbar pb-2"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="testi-card shrink-0 w-[min(560px,88vw)] bg-white border border-navy/10 p-9 md:p-11 flex flex-col justify-between"
                style={{ scrollSnapAlign: "start" }}
              >
                <svg viewBox="0 0 32 24" fill="currentColor" className="w-8 h-6 text-gold mb-5">
                  <path d="M0 24V14.4Q0 7.2 3.6 3.6 7.2 0 13.2 0V4.8Q9.6 4.8 7.8 6.6 6 8.4 6 12H13.2V24H0ZM18.8 24V14.4Q18.8 7.2 22.4 3.6 26 0 32 0V4.8Q28.4 4.8 26.6 6.6 24.8 8.4 24.8 12H32V24H18.8Z" />
                </svg>
                <p className="text-[17px] leading-[1.75] text-navy font-medium">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3.5 mt-7">
                  <div className="w-11 h-11 bg-navy text-gold flex items-center justify-center font-display font-bold text-[13px]">
                    {t.initials}
                  </div>
                  <div>
                    <b className="block text-[14.5px] text-navy">{t.name}</b>
                    <span className="text-[12.5px] text-slate2">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-2.5 mt-8">
            <button
              aria-label="Previous testimonial"
              onClick={() => scroll(-1)}
              className="w-11 h-11 border border-navy/10 bg-white flex items-center justify-center hover:bg-navy hover:border-navy transition-colors group"
            >
              <ArrowLeft size={16} className="text-navy group-hover:text-white" />
            </button>
            <button
              aria-label="Next testimonial"
              onClick={() => scroll(1)}
              className="w-11 h-11 border border-navy/10 bg-white flex items-center justify-center hover:bg-navy hover:border-navy transition-colors group"
            >
              <ArrowRight size={16} className="text-navy group-hover:text-white" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
