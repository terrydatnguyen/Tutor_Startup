import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/admin-controls';
import { getAdmin } from '@/lib/auth';

export default async function LoginPage() {
  if (await getAdmin()) redirect('/admin');
  return (
    <main className="login-page">
      <p className="brand">D&amp;N Academy</p>
      <h1>Đăng nhập quản trị</h1>
      <LoginForm />
    </main>
  );
}
