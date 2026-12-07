'use client'
import axios from 'axios'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'


const Profile = ()=>{
    const [data,setData] = useState({username:'',email:''})
    const [hide,setHide] = useState(false)
    const [loading,setLoading] = useState(false)
    const router = useRouter()
    const handleProfile=async()=>{
        setLoading(true)
        const res = await axios.get('/api/users/profile')
        setLoading(false)
        console.log('profile data1',res.data)
        console.log('profile data2',res.data.data)
        setData(res.data.data)
        res.data.data && setHide(true)
    }     
    
    const handleClick=async()=>{
        const res = await axios.get('/api/users/logout')
        console.log('Logout response:', res.data)
        router.replace('/login')
    }
  return (
    <div className
    ='flex flex-col items-center  min-h-screen py-2'>
        {loading ? <h1>Loading...</h1> : <h1>Profile</h1>}
        <hr />
        {!hide && <Link href='/profile'>
        <button className='bg-green-500 hover:bg-green-700 text-white rounded py-2 px-4 mt-4'        
        onClick={handleProfile}>About Me</button></Link>}
        
        {data.username && data.email && (
          <>
          <hr className="w-sm border-gray-300 my-4" />
          <div>
      <p>USERNAME: {data.username}</p>
      <p>EMAIL: {data.email}</p>
    </div></>)}
        <button onClick={handleClick} 
        className='bg-blue-500 hover:bg-blue-700 text-white rounded py-2 px-4 mt-4'>Logout</button>
    </div>
  )
}

export default Profile