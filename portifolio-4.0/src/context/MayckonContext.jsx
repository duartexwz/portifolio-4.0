import { createContext, useContext } from "react";
import { useReducedMotion } from "motion/react";

export const EASE = [0.16, 1, 0.3, 1];

export const DEFAULT_MOTION = {
    delays: { nav: 0, first: 0.1, last: 0.25, portrait: 0.4, book: 0.6, pad: 0.7, intro: 0.8, socials: 1.15 },
    letterStagger: 0.055,
    depth: { portrait: 14, first: 6, last: 9 },
    letter: { perCharacter: 0.075, pauseAfterPunctuation: 0.36, beforeSeal: 1.4, press: 0.8, sealHold: 4.8 },
    bookTilt: 14,
    bookOpen: 34,
    bookCycle: 3,
    spotlight: { radius: 145, readyAfter: 2.1 },
    cursor: { dot: 10, ring: 44, disc: 72, readLabel: "Click" }
};

export const DEFAULT_SPLASH = {
    drawAt: 0.1,
    drawDuration: 0.75,
    floodAt: 0.7,
    floodDuration: 0.65,
    openAt: 1.4,
    openDuration: 0.85,
    fontTimeout: 1.2
};

export const MEDIA = {
    finePointer: "(hover: hover) and (pointer: fine)",
    composition: "(min-width: 1024px) and (min-aspect-ratio: 5/4)",
    reducedMotion: "(prefers-reduced-motion: reduce)"
};

export const EMPTY_LETTER = {
    eyebrow: "", greeting: "", stamp: "", postmark: "", seal: "", sealing: "", messages: [], counter: ""
};

export const MayckonContext = createContext(null);
export const IntroContext = createContext(true);
export const OnScreenContext = createContext(true);

export const useMayckon = () => {
    const value = useContext(MayckonContext);
    if (!value) throw new Error("Componentes devem estar dentro de <MayckonContext.Provider>");
    return value; // <-- Faltava retornar o valor aqui
};

export const useReduce = () => {
    const { REDUCED } = useMayckon();
    const system = useReducedMotion();
    return REDUCED ?? system;
};

export const useIntroStarted = () => useContext(IntroContext);
export const useHeroOnScreen = () => useContext(OnScreenContext);

export const reveal = (reduceMotion, delay, duration = 1) => {
    return reduceMotion ? { duration: 0 } : { delay, duration, ease: EASE };
};