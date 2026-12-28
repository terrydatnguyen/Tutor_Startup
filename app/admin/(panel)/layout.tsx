import Link from 'next/link';
import type { ReactNode } from 'react';
import { Logo } from '@/components/logo';
import { requireAdmin } from '@/lib/auth';
import { logout } from '../actions';

export default async function PanelLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();
  return (
    <>
      <header className="top">
        <Logo />
        <nav aria-label="Quản trị">
          <Link href="/admin">Tổng quan</Link>
          <Link href="/admin/leads">Yêu cầu tư vấn</Link>
          <a href="/">Xem website</a>
        </nav>
        <form action={logout}><span>{admin.name}</span><button className="plain">Đăng xuất</button></form>
      </header>
      <main>{children}</main>
    </>
  );
}
