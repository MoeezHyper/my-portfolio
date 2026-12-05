"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/data/resume";
import { easeOutExpo } from "@/lib/utils";
import { Linkify } from "@/components/ui/Linkify";

export function Experience() {
  return (
    <section id="experience" className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-36">
      <SectionHeading
        eyebrow="Experience"
        title="Where I've worked."
        description="Engineering Orenyx products at GixiAI, internships at FIDSOR and Zendev Studios, international freelance clients and applied AI research."
      />

      <ol className="border-t border-white/[0.08]">
        {experience.map((job) => (
          <motion.li
            key={`${job.company}-${job.role}`}
            className="grid grid-cols-1 gap-4 border-b border-white/[0.08] py-10 md:grid-cols-[220px_1fr] md:gap-12 md:py-14"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px 0px" }}
            transition={{ duration: 0.8, ease: easeOutExpo }}
          >
            {/* meta: stays in view while the longer entries scroll past */}
            <div className="md:sticky md:top-28 md:self-start">
              <p className="text-sm font-medium tabular-nums text-white">{job.period}</p>
              <p className="mt-1 text-sm text-mist">{job.type}</p>
              {job.current && (
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-lime">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime animate-pulse-dot" />
                  Current role
                </span>
              )}
            </div>

            <div className="max-w-3xl">
              <h3 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">{job.role}</h3>
              {job.url ? (
                <a
                  href={job.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group/co mt-1 inline-flex items-center gap-1 text-base font-medium text-violet hover:text-white"
                >
                  {job.company}
                  <ArrowUpRight size={15} className="transition-transform group-hover/co:-translate-y-0.5 group-hover/co:translate-x-0.5" />
                </a>
              ) : (
                <p className="mt-1 text-base font-medium text-violet">{job.company}</p>
              )}

              <p className="mt-4 text-[15px] leading-relaxed text-mist">
                <Linkify text={job.summary} />
              </p>

              <ul className="mt-5 space-y-2.5">
                {job.projects.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-white/85">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-white/30" />
                    <span className="min-w-0">
                      <Linkify text={p} />
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm leading-relaxed text-mist">
                <span className="sr-only">Stack: </span>
                {job.stack.join(" · ")}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
