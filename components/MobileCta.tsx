import Link from "next/link";
import { CONTACT } from "@/lib/data";

export default function MobileCta() {
  return (
    <div className="lg:hidden fixed left-0 right-0 bottom-0 z-[900] bg-navy flex items-center justify-between gap-3 px-4.5 py-3.5 shadow-[0_-6px_20px_rgba(0,0,0,0.2)]">
      <a
        href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
        className="flex-1 text-center py-3.5 font-bold text-[13.5px] text-white border border-white/30"
      >
        Call Us
      </a>
      <Link
        href="/contact"
        className="flex-1 text-center py-3.5 font-bold text-[13.5px] bg-gold text-navy"
      >
        Partner With Us
      </Link>
    </div>
  );
}
