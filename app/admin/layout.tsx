import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { fontClass } from '@/lib/fonts';
import './admin.css';

export const metadata: Metadata = { title: 'Quản trị | D&N Academy', robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <html lang="vi" className={fontClass} suppressHydrationWarning><body suppressHydrationWarning>{children}</body></html>;
}
