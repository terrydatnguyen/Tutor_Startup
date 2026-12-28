// Server only: import this from server components so unpublished details never reach the browser.
// Phone numbers and emails live in environment variables because the code repository can be public.
// A founder's details appear on the website only when CONTACT_..._PUBLIC is 1, after that founder agrees.
const env = process.env;

const contacts = [
  { name: 'Nguyễn Tấn Đạt', isPublic: env.CONTACT_DAT_PUBLIC === '1', phone: env.CONTACT_DAT_PHONE, email: env.CONTACT_DAT_EMAIL },
  { name: 'Huỳnh Lâm Nguyên', isPublic: env.CONTACT_NGUYEN_PUBLIC === '1', phone: env.CONTACT_NGUYEN_PHONE, email: env.CONTACT_NGUYEN_EMAIL },
];

export const publicContacts = contacts.flatMap(({ name, isPublic, phone, email }) => (isPublic && phone && email ? [{ name, phone, email }] : []));
