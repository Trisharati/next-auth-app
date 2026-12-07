import {connect} from '@/models/dbConfig/dbConfig'
import User from '@/models/userModel'
import {NextRequest, NextResponse} from 'next/server'
import { log } from 'console'
import bcryptjs from 'bcryptjs'
import jwt from 'jsonwebtoken'

connect()

export async function POST(request:NextRequest){
try {
    const reqBody = await request.json()
    const {email,password} = reqBody
    const user = await User.findOne({email})
    if(!user){
        return NextResponse.json({loginerror:'User does not exists'},{status:400})
    }

    const validity = await bcryptjs.compare(password,user.password) //compare(string,hashed password) --> returns true or false
        if(!validity){
        return NextResponse.json({loginerror:'Incorrect Password'},{status:400})
    }
    const tokenData = {id:user._id,username:user.username,email:user.email}
    const token = await jwt.sign(tokenData,process.env.TOKEN_SECRET!,{expiresIn:'1h'}) //! - token must be present
    const response = NextResponse.json({
        message:'Logged in successfully',
        success:true
    })
    //we want to send cookies (inbuilt in next js) to browser
    response.cookies.set('token',token,{httpOnly:true})
    return response

} catch (error:any) {
    log('Error in log in : ',error)
    return NextResponse.json({error:error.message},{status:500})
}
}