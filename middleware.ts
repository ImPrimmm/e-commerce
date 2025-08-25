import { NextRequest, NextResponse } from "next/server";
import {auth} from "@/auth";

const ProtectedRoutes = ["/order", "/dashboard", "/manageproducts",'/checkout'];

export async function middleware(request: NextRequest) {
    const session = await auth();
    const isLoggedIn = !!session?.user;
    const role = session?.user.role;
    const {pathname} = request.nextUrl;

  // 1. Redirect ke /signin jika belum login dan mengakses protected route
  if (!isLoggedIn && ProtectedRoutes.some(route => pathname.startsWith(route))) {
    return NextResponse.redirect(new URL("/signin", request.url));
  }

  // 2. Hanya admin yang boleh ke /admin
  if (isLoggedIn && pathname.startsWith("/admin") && role !== "admin") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // 3. Kalau sudah login, jangan bisa akses /signin
  if (isLoggedIn && pathname.startsWith("/signin")) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next(); // ✅ Jangan lupa untuk mengembalikan response normal
}

export const config = {
    matcher:["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}