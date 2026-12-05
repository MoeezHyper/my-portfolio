"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, education } from "@/data/resume";

function ColumnLabel({ children }: { children: string }) {
  return <h3 className="mb-2 text-sm font-medium text-mist">{children}</h3>;
}

export function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeading
        eyebrow="Education"
        title="Computer science degree, plus ongoing AI training."
      />

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
        <Reveal>
          <ColumnLabel>Degrees</ColumnLabel>
          <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {education.map((e) => (
              <li key={e.degree} className="py-7">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h4 className="font-display text-2xl font-semibold tracking-tight text-white">{e.degree}</h4>
                  {e.grade && <span className="text-sm font-medium tabular-nums text-white/90">{e.grade}</span>}
                </div>
                <p className="mt-1 text-sm text-mist">{e.school}</p>
                {e.courses.length > 0 && (
                  <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75">
                    <span className="text-mist">Coursework: </span>
                    {e.courses.join(", ")}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <ColumnLabel>Certifications</ColumnLabel>
          <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {certifications.map((c) => (
              <li key={c.title} className="py-5">
                <p className="font-medium leading-snug text-white">{c.title}</p>
                <p className="mt-1 text-sm text-mist">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
