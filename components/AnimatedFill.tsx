"use client";

import { useEffect, useRef } from "react";

/**
 * A progress fill that animates its width from 0 to `value`% on mount,
 * reusing the prototype's `data-w` reveal for work-card / progress / skill bars.
 */
export default function AnimatedFill({
  value,
  className,
}: {
  value: number;
  className: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const id = setTimeout(() => {
      if (ref.current) ref.current.style.width = `${value}%`;
    }, 120);
    return () => clearTimeout(id);
  }, [value]);
  return <div ref={ref} className={className} style={{ width: 0 }} />;
}
