import Reveal from "./Reveal";
import { Mark } from "./Logo";

export default function PageHero({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <section className="bg-navy pt-40 pb-20 md:pt-48 md:pb-24">
      <div className="max-w-container mx-auto px-5 md:px-8">
        <Reveal>
          <Mark className="w-9 h-9 text-gold opacity-70 mb-5" />
          <h1 className="text-white text-[34px] md:text-[48px] font-extrabold leading-[1.1] max-w-2xl">
            {title}
          </h1>
          {description && (
            <p className="text-white/65 text-[16px] leading-[1.75] max-w-xl mt-5">
              {description}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
