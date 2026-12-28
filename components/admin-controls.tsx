'use client';

import { useActionState } from 'react';
import { changeStatus, login } from '@/app/admin/actions';
import { statusLabels } from '@/lib/labels';
import { statuses, type Status } from '@/lib/lead';

export function LoginForm() {
  const [error, action, pending] = useActionState(login, '');
  return (
    <form action={action} className="login">
      <label>Email<input name="email" type="email" autoComplete="username" required /></label>
      <label>Mật khẩu<input name="password" type="password" autoComplete="current-password" required /></label>
      <div role="alert">{error && <p className="error">{error}</p>}</div>
      <button disabled={pending}>{pending ? 'Đang đăng nhập…' : 'Đăng nhập'}</button>
    </form>
  );
}

/** Saves as soon as a new status is chosen. */
export function StatusSelect({ id, status, name }: { id: string; status: Status; name: string }) {
  return (
    <form action={changeStatus}>
      <input type="hidden" name="id" value={id} />
      <select key={status} name="status" defaultValue={status} data-status={status} aria-label={`Trạng thái của ${name}`} onChange={(event) => event.currentTarget.form?.requestSubmit()}>
        {statuses.map((key) => <option key={key} value={key}>{statusLabels[key]}</option>)}
      </select>
    </form>
  );
}
