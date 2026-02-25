// middleware/auth.js
import { verifyToken } from '@/lib/auth';
import { cookies } from 'next/headers';
 

export async function requireAuth() {
  const cookieStore =await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    return {
      authenticated: false,
      user: null,
      message: 'Please login.',
    };
  }

  try {
    const decoded = await verifyToken(token);
    if (!decoded) {
      return {
        authenticated: false,
        user: null,
        message: 'Please login again.',
      };
    }
    const user = {
      id: decoded.id,
      name: decoded.name,
      email: decoded.email,
      role: decoded.role, // include role for admin checks
    };

    return { authenticated: true, user, message: 'Authenticated' };
  } catch (err) {
    return {
      authenticated: false,
      user: null,
      message: 'Some Error occured',
    };
  }
}

/**
 * Optional helper for admin-only routes
 */
export async function requireAdmin() {
  const auth = await requireAuth();
  if (!auth.authenticated || auth.user.role !== 'admin') {
    return {
      authenticated: false,
      user: null,
      message: 'Unauthorized',
    };
  }
  return auth;
}
