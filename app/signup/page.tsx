'use client'
import axios from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

function SignUpPage() {
    const [user,setUser] = useState({username:'',email:'',password:''})
    const [buttonDisabled,setButtonDisabled] = useState(true)
    const [loading,setLoading] = useState(false)

const router = useRouter()

    useEffect(()=>{
        {user.username.length>0 && user.email.length>0 && user.password.length>0 ? setButtonDisabled(false) : setButtonDisabled(true)}
    },[user])

    const handleSubmit = async(e:any) =>{
        try {
            e.preventDefault()
            setLoading(true)  
            let response = await axios.post('/api/users/signup',user)          
            console.log(response.data)
            toast.success(response.data.message)
            setLoading(false)
            router.push('/login')
        } catch (error:any) {
            setLoading(false)
            console.error('Signup error',error.response)
            toast.error(error.response.data ?.error || 'Signup failed')
        }
}

  return (
    <div className='flex flex-col items-center  min-h-screen py-2'>
        <h1>{loading ? 'Loading...' : 'Sign Up Page'}</h1>
        <hr className='w-sm border-gray-300 my-4'/>
        <>
        <label className='left'>Username</label>
        <input type='text'placeholder='Username'
        className='p-2 border border-gray-300 rounded-lg mb-4 
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
        value={user.username}
        onChange={e=>setUser({...user,username:e.target.value})}/>
        </>
        <>
        <label className='left'>Email</label>
        <input type='email'placeholder='Email'
        className='p-2 border border-gray-300 rounded-lg mb-4
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
        value={user.email}
        onChange={e=>setUser({...user,email:e.target.value})}/>
        </>
        <>
        <label className='left'>Password</label>
        <input type='password'placeholder='Password'
        className='p-2 border border-gray-300 rounded-lg mb-4
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
        value={user.password}
        onChange={e=>setUser({...user,password:e.target.value})}/>
        </>
        
        <button className={buttonDisabled ? 'bg-gray-500 font-bold py-2 px-4 rounded cursor-not-allowed' : 
            'bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'} 
            onClick={e=>handleSubmit(e)} type='submit'>Sign Up</button>
            <Link href='/login' className='text-blue-300 hover:text-blue-600 underline mt-4'>
                Login Page
            </Link>
    </div>
  )
}

export default SignUpPage