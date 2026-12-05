"use client";

import { cn } from "@/lib/utils";
import { Linkify } from "./Linkify";
import { Reveal, SplitWords } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-4 sm:mb-16",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <Reveal>
        <p className="text-sm font-medium text-violet">{eyebrow}</p>
      </Reveal>
      <h2 className="max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
        <SplitWords text={title} />
      </h2>
      {description && (
        <Reveal delay={0.15}>
          <p
            className={cn(
              "max-w-2xl text-pretty text-base leading-relaxed text-mist sm:text-lg",
              align === "center" && "mx-auto",
            )}
          >
            <Linkify text={description} />
          </p>
        </Reveal>
      )}
    </div>
  );
}
