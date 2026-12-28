import type { Lang } from '@/lib/routes';
import { en } from './en';
import { vi, type Content } from './vi';

export type { Content };
export const content: Record<Lang, Content> = { vi, en };
