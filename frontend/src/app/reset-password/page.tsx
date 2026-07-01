"use client"

import { useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Coffee } from "lucide-react"
import { Suspense } from "react"

function ResetPasswordForm() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const token = searchParams.get("token")
  
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")
    
    if (!token) {
      setError("Invalid or missing reset token")
      setLoading(false)
      return
    }

    const formData = new FormData(e.currentTarget)
    const password = formData.get("password") as string
    const confirm = formData.get("confirm_password") as string

    if (password !== confirm) {
      setError("Passwords do not match")
      setLoading(false)
      return
    }

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'
      const res = await fetch(`${apiUrl}/auth/reset-password`, {
        method: "POST",
        body: JSON.stringify({ token, password }),
        headers: { "Content-Type": "application/json" }
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed to reset password")
      }
      
      setSuccess(true)
      setTimeout(() => router.push("/login"), 3000)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (!token) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <div className="bg-neutral-800 p-8 rounded-2xl border border-neutral-700 shadow-xl w-full max-w-md text-center">
          <h1 className="text-2xl font-bold mb-4 text-red-500">Invalid Link</h1>
          <p className="text-neutral-400 mb-6">This password reset link is invalid or missing.</p>
          <Link href="/forgot-password" className="text-amber-500 hover:underline">Request a new link</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <div className="bg-neutral-800 p-8 rounded-2xl border border-neutral-700 shadow-xl w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <Coffee size={48} className="text-amber-500 mb-4" />
          <h1 className="text-2xl font-bold">Set New Password</h1>
          <p className="text-neutral-400 text-sm mt-1">Please enter your new secure password.</p>
        </div>

        {success ? (
          <div className="text-center">
            <div className="bg-green-900/30 border border-green-700 text-green-400 p-4 rounded-lg mb-6">
              Password has been successfully reset! Redirecting to login...
            </div>
            <Link href="/login" className="bg-amber-600 hover:bg-amber-500 text-white font-bold py-2 px-6 rounded-xl transition-colors">
              Go to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <div className="bg-red-900/30 border border-red-700 text-red-400 p-3 rounded-lg text-sm">{error}</div>}
            
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">New Password</label>
              <input required type="password" name="password" minLength={6} className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">Confirm New Password</label>
              <input required type="password" name="confirm_password" minLength={6} className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100" />
            </div>
            
            <button disabled={loading} className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-neutral-600 text-white font-bold py-3 rounded-xl mt-6 transition-colors shadow-lg shadow-amber-500/20">
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

export default function ResetPassword() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <div className="bg-neutral-800 p-8 rounded-2xl border border-neutral-700 shadow-xl w-full max-w-md text-center">
          <p className="text-neutral-400">Loading...</p>
        </div>
      </div>
    }>
      <ResetPasswordForm />
    </Suspense>
  )
}
