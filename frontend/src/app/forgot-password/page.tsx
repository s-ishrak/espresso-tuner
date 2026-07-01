"use client"

import { useState } from "react"
import Link from "next/link"
import { Coffee, ArrowLeft } from "lucide-react"

export default function ForgotPassword() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")
    
    const formData = new FormData(e.currentTarget)

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'
      const res = await fetch(`${apiUrl}/auth/forgot-password`, {
        method: "POST",
        body: JSON.stringify({ email: formData.get("email") }),
        headers: { "Content-Type": "application/json" }
      })

      if (!res.ok) throw new Error("Failed to process request")
      
      setSuccess(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <div className="bg-neutral-800 p-8 rounded-2xl border border-neutral-700 shadow-xl w-full max-w-md">
        <Link href="/login" className="flex items-center text-neutral-400 hover:text-amber-500 mb-6 text-sm">
          <ArrowLeft size={16} className="mr-2" /> Back to Login
        </Link>

        <div className="flex flex-col items-center mb-8">
          <Coffee size={48} className="text-amber-500 mb-4" />
          <h1 className="text-2xl font-bold">Reset Password</h1>
          <p className="text-neutral-400 text-sm mt-1 text-center">Enter your email and we'll send you a reset link.</p>
        </div>

        {success ? (
          <div className="bg-green-900/30 border border-green-700 text-green-400 p-4 rounded-lg text-center">
            If an account with that email exists, we have sent a password reset link. Please check your inbox.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="bg-red-900/30 border border-red-700 text-red-400 p-3 rounded-lg text-sm">{error}</div>}
            
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">Email</label>
              <input required type="email" name="email" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100" />
            </div>
            
            <button disabled={loading} className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-neutral-600 text-white font-bold py-3 rounded-xl mt-6 transition-colors shadow-lg shadow-amber-500/20">
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
