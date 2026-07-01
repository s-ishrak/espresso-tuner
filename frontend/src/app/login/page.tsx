"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Coffee } from "lucide-react"

export default function Login() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const formData = new FormData(e.currentTarget)
    
    const res = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
    })

    if (res?.error) {
      setError("Invalid email or password")
      setLoading(false)
    } else {
      router.push("/")
      router.refresh()
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <div className="bg-neutral-800 p-8 rounded-2xl border border-neutral-700 shadow-xl w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <Coffee size={48} className="text-amber-500 mb-4" />
          <h1 className="text-2xl font-bold">Welcome Back</h1>
          <p className="text-neutral-400 text-sm mt-1">Sign in to your Espresso Tuner</p>
        </div>

        {error && <div className="bg-red-900/30 border border-red-700 text-red-400 p-3 rounded-lg mb-6 text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">Email</label>
            <input required type="email" name="email" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100" />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-sm font-medium text-neutral-400">Password</label>
              <Link href="/forgot-password" className="text-xs text-amber-500 hover:underline">Forgot Password?</Link>
            </div>
            <input required type="password" name="password" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100" />
          </div>
          
          <button disabled={loading} className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-neutral-600 text-white font-bold py-3 rounded-xl mt-6 transition-colors shadow-lg shadow-amber-500/20">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-neutral-400">
          Don't have an account? <Link href="/register" className="text-amber-500 hover:underline">Register here</Link>
        </div>
      </div>
    </div>
  )
}
