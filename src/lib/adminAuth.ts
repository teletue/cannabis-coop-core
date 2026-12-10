import { cookies } from 'next/headers';

const ADMIN_COOKIE = 'weeds_admin_token';

/**
 * Verifies the admin session cookie against ADMIN_SECRET.
 */
export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  const expected = process.env.ADMIN_SECRET;
  return Boolean(expected && token === expected);
}
