import type { Metadata } from 'next';
import { Logo } from '@/components/logo';
import { content } from '@/content';
import { fontClass } from '@/lib/fonts';
import './site.css';

export const metadata: Metadata = { title: 'Không tìm thấy trang | D&N Academy' };

export default function GlobalNotFound() {
  const { vi, en } = content;
  return (
    <html lang="vi" className={fontClass}>
      <body>
        <main className="section container not-found">
          <Logo />
          <h1 className="title">{vi.notFound.title}</h1>
          <p className="lead">{vi.notFound.text}</p>
          <a className="button" href="/">{vi.notFound.back}</a>
          <p lang="en">{en.notFound.title}. <a href="/en">{en.notFound.back}</a></p>
        </main>
      </body>
    </html>
  );
}
