import { Be_Vietnam_Pro, Phudu } from 'next/font/google';

const sans = Be_Vietnam_Pro({ subsets: ['latin', 'vietnamese'], weight: ['400', '500', '600'], variable: '--font-sans', display: 'swap' });
/** Headlines, names and scores: capitals in the manner of hand-painted Vietnamese shop signs. */
const sign = Phudu({ subsets: ['latin', 'vietnamese'], weight: ['600', '700'], variable: '--font-sign', display: 'swap' });

export const fontClass = `${sans.variable} ${sign.variable}`;
