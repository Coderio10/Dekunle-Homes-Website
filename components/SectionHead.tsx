import { ReactNode } from "react";

export default function SectionHead({
  icon,
  label,
  title,
  description,
  light = false,
  className = "",
}: {
  icon: ReactNode;
  label: string;
  title: string;
  description?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <div className="flex items-center gap-2.5 mb-4">
        {icon}
        <b className="text-[13px] font-bold text-gold tracking-wide">{label}</b>
      </div>
      <h2
        className={`text-[28px] md:text-[38px] lg:text-[44px] font-extrabold leading-[1.12] ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4.5 text-[16.5px] leading-[1.75] ${
            light ? "text-white/65" : "text-slate2"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
