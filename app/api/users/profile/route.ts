import {connect} from '@/models/dbConfig/dbConfig'
import User from '@/models/userModel'
import {NextRequest, NextResponse} from 'next/server'
import { log } from 'console'
import { getDataFromToken } from '@/helpers/dataFromToken'


connect()

export async function GET(request:NextRequest){
const id = await getDataFromToken(request)
log('id',id)
const user = await User.findOne({_id:id}).select('-password') //means don't send password from mongo

if(!id){
return NextResponse.json({message:'Please login'})
}
return NextResponse.json({message:'User found',data:user})
}