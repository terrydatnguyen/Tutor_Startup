const time = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short', timeStyle: 'short', timeZone: 'Asia/Ho_Chi_Minh' });
export const formatTime = (value: number) => time.format(value);

/** 0901234567 → 0901 234 567. The spaces also stop spreadsheets from dropping the leading zero. */
export const formatPhone = (phone: string) => phone.replace(/^(0\d{3})(\d{3})(\d{3})$/, '$1 $2 $3');
