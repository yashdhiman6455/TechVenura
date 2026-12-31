import * as React from "react";
import { cn } from "@/lib/utils";

/** Headline whose words rise and widen into place on load. CSS only. */
export function RiseText({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <h1 aria-label={text} className={cn(className)}>
      {words.map((word, index) => (
        <React.Fragment key={`${word}-${index}`}>
          <span aria-hidden="true" className="rise-mask">
            <span
              className="rise-word"
              style={{ "--d": `${delay + index * 55}ms` } as React.CSSProperties}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : ""}
        </React.Fragment>
      ))}
    </h1>
  );
}
