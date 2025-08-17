import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET!;

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  // Allow login/signup API routes without token
  if (
    req.nextUrl.pathname.startsWith("/api/auth/login") ||
    req.nextUrl.pathname.startsWith("/api/auth/signup")
  ) {
    return NextResponse.next();
  }

  // Check token only for other API routes
  if (req.nextUrl.pathname.startsWith("/api/")) {
    if (!token) {
      return NextResponse.json(
        { message: "Authentication failed. Token not found." },
        { status: 401 }
      );
    }

    try {
      jwt.verify(token, JWT_SECRET);
      return NextResponse.next();
    } catch (err) {
      return NextResponse.json(
        { message: "Authentication failed. Invalid token." },
        { status: 401 }
      );
    }
  }

  // For all other page routes, just allow
  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*", "/chat/:path*"], // only intercept API routes and chat pages
};
