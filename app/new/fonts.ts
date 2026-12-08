import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans, Source_Sans_3 } from "next/font/google";

// The /new front page uses an editorial type system of its own:
// Archivo for headlines, Source Sans 3 for text, IBM Plex Sans for UI and IBM Plex Mono for labels.
export const headline = Archivo({ subsets: ["latin", "latin-ext"], weight: ["700"], variable: "--font-headline" });
export const text = Source_Sans_3({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], variable: "--font-text" });
export const ui = IBM_Plex_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-ui" });
export const mono = IBM_Plex_Mono({ subsets: ["latin", "latin-ext"], weight: ["400", "600"], variable: "--font-mono" });
