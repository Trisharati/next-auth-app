"use client"

import axios from 'axios'
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

function VerifyEmail() {
    const [loading, setLoading] = useState(false)
    const [token, setToken] = useState('')
    const [verified, setVerified] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        const urlToken = new URLSearchParams(window.location.search).get('token')
        setToken(urlToken || '')
    }, [])

    const handleClick = async () => {
        try {
            setLoading(true)
            setError('')
            await axios.post('/api/users/verifyemail', { token })
            setVerified(true)
        }
        catch (error: unknown) {
            setError(error instanceof Error ? error.message : 'Email verification failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="flex flex-col items-center gap-4 p-8">
            <h1 className="text-2xl font-semibold">Verify your email</h1>
            {verified ? (
                <p role="status">Email verified successfully.</p>
            ) : (
                <p>
                    {loading
                        ? 'Verifying...'
                        : token
                            ? 'Click the button to verify your email.'
                            : 'No verification token was found in the URL.'}
                </p>
            )}
            {error ? <p role="alert" className="text-red-500">{error}</p> : null}
            <button
                type="button"
                onClick={handleClick}
                disabled={!token || loading || verified}
                className="rounded bg-blue-500 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
                Verify Email
            </button>
            <Link href="/login" className='text-blue-300 hover:text-blue-600 underline mt-4'>Login</Link>
        </main>
    )
}

export default VerifyEmail