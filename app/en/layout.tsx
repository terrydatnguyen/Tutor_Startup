import type { ReactNode } from 'react';
import { SiteLayout } from '@/components/site';
import '../site.css';

export { viewport } from '@/components/site';

export default function Layout({ children }: { children: ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
