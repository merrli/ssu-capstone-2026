import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Skip API routes and static files - let them be handled normally
  if (pathname.startsWith('/api/') || pathname.startsWith('/_next') || /\.(js|css|png|jpg|jpeg|svg|ico|gif|webp)$/.test(pathname)) {
    return NextResponse.next();
  }

  // For non-API, non-static routes, rewrite to index.html for SPA routing
  if (!pathname.startsWith('/api/') && pathname !== '/') {
    request.nextUrl.pathname = '/index.html';
  }

  // handle preflight requests
  if (request.method === "OPTIONS") {
    const response = NextResponse.next();
    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set(
      "Access-Control-Allow-Methods",
      "GET, POST, PUT, PATCH, DELETE, OPTIONS"
    );
    response.headers.set(
      "Access-Control-Allow-Headers",
      "Content-Type, Authorization"
    );
    response.headers.set("Access-Control-Allow-Credentials", "true");
    return response;
  }

  const response = NextResponse.next();
  response.headers.set("Access-Control-Allow-Origin", "*");
  response.headers.set(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, PATCH, DELETE, OPTIONS"
  );
  response.headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );
  response.headers.set("Access-Control-Allow-Credentials", "true");
  return response;
}
