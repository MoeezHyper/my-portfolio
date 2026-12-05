"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { certifications, courses, degree, priorSchooling } from "@/data/resume";

const VIOLET = "139, 123, 255";
const CYAN = "69, 227, 255";

export function Education() {
  return (
    <section id="education" className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeading eyebrow="Education" title="Computer science degree, plus ongoing AI training." />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* Degree: the feature card. Grade gets its own large figure instead of a trailing label. */}
        <Reveal className="h-full">
          <SpotlightCard color={VIOLET} className="h-full">
            <div className="flex h-full flex-col p-7 sm:p-10">
              <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-6">
                <div>
                  <p className="text-sm font-medium text-mist">Bachelor&apos;s degree</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {degree.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-violet">{degree.school}</p>
                </div>
                <div className="sm:text-right">
                  <p className="font-display text-5xl font-semibold tracking-tight text-white tabular-nums sm:text-6xl">
                    {degree.gpa}
                    <span className="text-2xl text-mist sm:text-3xl"> / {degree.gpaScale}</span>
                  </p>
                  <p className="mt-1 text-sm text-mist">CGPA</p>
                </div>
              </div>

              <div className="mt-9 border-t border-white/[0.08] pt-7">
                <h4 className="text-sm font-medium text-mist">Core coursework</h4>
                <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {degree.courses.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85 sm:text-[15px]">
                      <span aria-hidden className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-violet" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>

              {/* pinned to the card bottom so it lines up with the certification column */}
              <div className="mt-auto pt-9">
                <p className="flex flex-wrap gap-x-2 gap-y-1 border-t border-white/[0.08] pt-6 text-sm">
                  <span className="text-mist">Before university:</span>
                  <span className="text-white/85">
                    {priorSchooling.title}, {priorSchooling.school}
                  </span>
                </p>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Certifications: the two programs as cards, short online courses grouped on one line. */}
        <div className="flex flex-col gap-5">
          {certifications.map((c, i) => (
            <Reveal key={c.title} delay={0.08 * (i + 1)} className="flex-1">
              <SpotlightCard color={CYAN} className="h-full">
                <div className="flex h-full flex-col p-7 sm:p-8">
                  <p className="text-sm font-medium text-mist">Certification</p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/75">{c.detail}</p>
                  <p className="mt-auto pt-5 text-sm font-medium text-cyan">{c.issuer}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}

          <Reveal delay={0.24}>
            <p className="rounded-3xl border border-white/[0.07] px-7 py-5 text-sm leading-relaxed sm:px-8">
              <span className="text-mist">Also completed on {courses.provider}: </span>
              <span className="text-white/85">{courses.items.join(", ")}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
