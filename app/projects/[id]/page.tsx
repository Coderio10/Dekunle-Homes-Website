import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import CtaBanner from "@/components/CtaBanner";
import { PROJECTS, PROJECT_FILTERS } from "@/lib/data";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = PROJECTS.find((p) => p.id === params.id);
  if (!project) return notFound();

  return (
    <main>
      <section className="relative h-[56vh] min-h-[380px]">
        <Image src={project.image} alt={project.name} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-navy/10" />
        <div className="absolute bottom-0 left-0 right-0 pt-32 pb-12">
          <div className="max-w-container mx-auto px-5 md:px-8">
            <Link href="/projects" className="text-white/70 text-[13.5px] hover:text-gold">
              ← Back to Projects
            </Link>
            <div className="text-[11px] font-bold tracking-wide text-gold uppercase mt-6 mb-2">
              {project.status}
            </div>
            <h1 className="text-white text-[32px] md:text-[46px] font-extrabold">{project.name}</h1>
            <p className="text-white/70 mt-2 text-[15px]">
              {project.location} · {PROJECT_FILTERS.find((f) => f.value === project.category)?.label}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="max-w-container mx-auto px-5 md:px-8 grid lg:grid-cols-[2fr_1fr] gap-14">
          <Reveal>
            <h2 className="text-[26px] font-extrabold text-navy mb-5">Project overview</h2>
            <p className="text-slate2 text-[15.5px] leading-[1.8] mb-4">
              {project.name} was engineered and supervised in-house from the
              earliest planning stages through to {project.status.toLowerCase()}.
              As with every Dekunle Homes development, structural, civil and
              MEP design decisions were reviewed before ground was broken, and
              progress was tracked against a documented schedule shared with
              stakeholders at every milestone.
            </p>
            <p className="text-slate2 text-[15.5px] leading-[1.8]">
              Interested in a similar development, or in a joint investment
              stake in a project like this one? Our team can walk you through
              the current opportunity pipeline.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="border border-navy/10 p-8 bg-paper">
              <h3 className="text-[15px] font-display font-bold text-navy mb-5">Project details</h3>
              <dl className="space-y-4 text-[14px]">
                <div className="flex justify-between border-b border-navy/10 pb-3">
                  <dt className="text-slate2">Location</dt>
                  <dd className="text-navy font-medium">{project.location}</dd>
                </div>
                <div className="flex justify-between border-b border-navy/10 pb-3">
                  <dt className="text-slate2">Category</dt>
                  <dd className="text-navy font-medium">
                    {PROJECT_FILTERS.find((f) => f.value === project.category)?.label}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate2">Status</dt>
                  <dd className="text-navy font-medium">{project.status}</dd>
                </div>
              </dl>
              <Link
                href="/contact"
                className="block text-center mt-7 bg-navy text-white font-bold text-[13.5px] px-6 py-3.5 hover:bg-navy-light transition-colors"
              >
                Enquire About This Project
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
