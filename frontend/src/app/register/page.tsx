"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Coffee } from "lucide-react"

export default function Register() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")
    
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
      const res = await fetch(`${apiUrl}/auth/register`, {
        method: "POST",
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          password: password,
        }),
        headers: { "Content-Type": "application/json" }
      })

      if (!res.ok) {
        const data = await res.json()
        throw new Error(data.error || "Failed to register")
      }

      setSuccess(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <div className="bg-neutral-800 p-8 rounded-2xl border border-neutral-700 shadow-xl w-full max-w-md text-center">
          <Coffee size={48} className="text-amber-500 mb-6 mx-auto" />
          <h1 className="text-2xl font-bold mb-4">Check Your Email</h1>
          <p className="text-neutral-400 mb-6">We've sent a verification link to your email address. Please click it to activate your account.</p>
          <Link href="/login" className="bg-amber-600 hover:bg-amber-500 text-white font-bold py-2 px-6 rounded-xl transition-colors">
            Go to Login
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <div className="bg-neutral-800 p-8 rounded-2xl border border-neutral-700 shadow-xl w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <Coffee size={48} className="text-amber-500 mb-4" />
          <h1 className="text-2xl font-bold">Create Account</h1>
          <p className="text-neutral-400 text-sm mt-1">Join the Espresso Tuner platform</p>
        </div>

        {error && <div className="bg-red-900/30 border border-red-700 text-red-400 p-3 rounded-lg mb-6 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">Name</label>
            <input required type="text" name="name" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100" />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">Email</label>
            <input required type="email" name="email" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100" />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">Password</label>
            <input required type="password" name="password" minLength={6} className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100" />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">Confirm Password</label>
            <input required type="password" name="confirm_password" minLength={6} className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100" />
          </div>
          
          <button disabled={loading} className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-neutral-600 text-white font-bold py-3 rounded-xl mt-6 transition-colors shadow-lg shadow-amber-500/20">
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-neutral-400">
          Already have an account? <Link href="/login" className="text-amber-500 hover:underline">Sign in</Link>
        </div>
      </div>
    </div>
  )
}
