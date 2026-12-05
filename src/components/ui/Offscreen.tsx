"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Mounts its children only while they are near the viewport (and `active`), so the
 * infinite animations and timers inside decorative visuals stop when nobody can see
 * them. While unmounted it keeps the last measured height, so layout never shifts.
 */
export function Offscreen({
  children,
  className,
  active = true,
  margin = "200px 0px",
}: {
  children: ReactNode;
  className?: string;
  /** Extra gate on top of viewport visibility, e.g. "not covered by another card". */
  active?: boolean;
  margin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(true);
  const [height, setHeight] = useState(0);
  const show = near && active;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);

  // Track the rendered height while mounted; reused as a placeholder once unmounted.
  useEffect(() => {
    const el = ref.current;
    if (!el || !show) return;
    const ro = new ResizeObserver(([e]) => setHeight(e.borderBoxSize?.[0]?.blockSize ?? el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [show]);

  return (
    <div ref={ref} className={className} style={show ? undefined : { minHeight: height }}>
      {show ? children : null}
    </div>
  );
}
