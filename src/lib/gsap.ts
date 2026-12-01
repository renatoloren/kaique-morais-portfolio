"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, CustomEase);
}

let easeOut: string | null = null;

/** Mesma curva usada no CSS (--ease-out): saída forte, resposta imediata */
export function getEaseOut() {
  if (!easeOut) {
    CustomEase.create("kmOut", "0.23, 1, 0.32, 1");
    easeOut = "kmOut";
  }
  return easeOut;
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
