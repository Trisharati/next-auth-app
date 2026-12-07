import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname
    const publicPaths = ['/login', '/register','verifyemail']
    const token = request.cookies.get('token')?.value
    if(token && publicPaths.includes(path)){
        return NextResponse.redirect(new URL('/', request.url))
    }
    if(!token && !publicPaths.includes(path)){
        return NextResponse.redirect(new URL('/login', request.url))
    }    
}

// See "Matching Paths" below to learn more
export const config = {
  matcher:['/', '/register','/login','/verfifyemail','/profile']
}