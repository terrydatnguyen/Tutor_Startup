import { Be_Vietnam_Pro, Noto_Serif_Display } from 'next/font/google';

const serif = Noto_Serif_Display({ subsets: ['latin', 'vietnamese'], variable: '--font-serif', display: 'swap' });
const sans = Be_Vietnam_Pro({ subsets: ['latin', 'vietnamese'], weight: ['400', '500', '600'], variable: '--font-sans', display: 'swap' });

export const fontClass = `${serif.variable} ${sans.variable}`;
