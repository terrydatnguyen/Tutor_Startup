import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/admin-controls';
import { Logo } from '@/components/logo';
import { getAdmin } from '@/lib/auth';

export default async function LoginPage() {
  if (await getAdmin()) redirect('/admin');
  return (
    <main className="login-page">
      <Logo />
      <h1>Đăng nhập quản trị</h1>
      <LoginForm />
    </main>
  );
}
