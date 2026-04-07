"use client";

import { useEffect, useState } from "react";

type Options = {
  text: string;
  charDelayMs?: number;
  startDelayMs?: number;
};

export function useTypewriter({
  text,
  charDelayMs = 38,
  startDelayMs = 650,
}: Options): string {
  const [value, setValue] = useState("");

  useEffect(() => {
    let i = 0;
    let intervalId: number | undefined;
    const start = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        i += 1;
        setValue(text.slice(0, i));
        if (i >= text.length && intervalId !== undefined) {
          window.clearInterval(intervalId);
        }
      }, charDelayMs);
    }, startDelayMs);
    return () => {
      window.clearTimeout(start);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [text, charDelayMs, startDelayMs]);

  return value;
}
