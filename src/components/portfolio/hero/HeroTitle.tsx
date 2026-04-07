"use client";

import type { MutableRefObject, ReactNode } from "react";

type HeroTitleProps = {
  title: string;
  titleCharsRef: MutableRefObject<(HTMLSpanElement | null)[]>;
};

export function HeroTitle({ title, titleCharsRef }: HeroTitleProps) {
  const words = title.split(/\s+/);
  let idx = 0;
  const nodes: ReactNode[] = [];

  words.forEach((word, wi) => {
    nodes.push(
      <span
        key={`word-${wi}`}
        className="block whitespace-nowrap lg:inline-block"
      >
        {word.split("").map((ch, ci) => {
          const i = idx++;
          return (
            <span
              key={`${wi}-${ci}`}
              ref={(el) => {
                titleCharsRef.current[i] = el;
              }}
              className="inline-block will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              {ch}
            </span>
          );
        })}
      </span>,
    );
    if (wi < words.length - 1) {
      const spaceIdx = idx++;
      nodes.push(
        <span
          key={`space-${wi}`}
          ref={(el) => {
            titleCharsRef.current[spaceIdx] = el;
          }}
          className="hidden shrink-0 lg:inline-block lg:w-[0.2em]"
          aria-hidden
        >
          &#160;
        </span>,
      );
    }
  });

  return <>{nodes}</>;
}
