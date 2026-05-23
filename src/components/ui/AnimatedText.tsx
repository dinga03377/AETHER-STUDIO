"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import SplitType from "split-type";

export default function AnimatedText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const split = new SplitType(textRef.current, {
      types: "words",
    });

    gsap.from(split.words, {
      y: 80,
      opacity: 0,
      stagger: 0.06,
      duration: 1,
      ease: "power4.out",
      scrollTrigger: {
        trigger: textRef.current,
        start: "top 85%",
      },
    });

    return () => {
      split.revert();
    };
  }, []);

  return (
    <h2 ref={textRef} className={className}>
      {text}
    </h2>
  );
}