import {connect} from '@/models/dbConfig/dbConfig'
import User from '@/models/userModel'
import {NextRequest, NextResponse} from 'next/server'
import { log } from 'console'
import bcryptjs from 'bcryptjs'
import jwt from 'jsonwebtoken'

connect()

export async function GET(request:NextRequest){
try {

    const response = NextResponse.json({
        message:'Logged out successfully',
        success:true
    })
    //we want to send cookies (inbuilt in next js) to browser
    response.cookies.set('token','',{httpOnly:true,expires:new Date(0)})
    return response

} catch (error:any) {
    log('Error in log out : ',error)
    return NextResponse.json({error:error.message},{status:500})
}
}