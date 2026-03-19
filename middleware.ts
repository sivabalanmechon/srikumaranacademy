import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  // 1. Check if the user is trying to access the /admin page
  if (req.nextUrl.pathname.startsWith('/admin')) {
    
    // 2. Look for the authorization header
    const basicAuth = req.headers.get('authorization');

    if (basicAuth) {
      // 3. Decode the username and password from the browser
      const authValue = basicAuth.split(' ')[1];
      const [user, pwd] = atob(authValue).split(':');

      // 4. Compare it to your .env.local variables
      const validUser = process.env.ADMIN_USERNAME;
      const validPwd = process.env.ADMIN_PASSWORD;

      if (user === validUser && pwd === validPwd) {
        // If correct, let them in!
        return NextResponse.next();
      }
    }

    // 5. If no password or wrong password, trigger the browser's login popup
    return new NextResponse('Authentication required', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Sri Kumaran Academy Admin Area"',
      },
    });
  }
}

// 6. Tell Next.js to only run this middleware on the /admin route
export const config = {
  matcher: ['/admin/:path*'],
};