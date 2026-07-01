"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Coffee, CheckCircle, XCircle } from "lucide-react"
import { Suspense } from "react"

function VerifyEmailContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const token = searchParams.get("token")
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading")

  useEffect(() => {
    if (!token) {
      setStatus("error")
      return
    }

    const verify = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api'
        const res = await fetch(`${apiUrl}/auth/verify-email`, {
          method: "POST",
          body: JSON.stringify({ token }),
          headers: { "Content-Type": "application/json" }
        })

        if (!res.ok) throw new Error("Verification failed")
        
        setStatus("success")
        setTimeout(() => router.push("/login"), 3000)
      } catch (e) {
        setStatus("error")
      }
    }

    verify()
  }, [token, router])

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <div className="bg-neutral-800 p-8 rounded-2xl border border-neutral-700 shadow-xl w-full max-w-md text-center">
        <Coffee size={48} className="text-amber-500 mb-6 mx-auto" />
        
        {status === "loading" && (
          <div>
            <h1 className="text-2xl font-bold mb-2">Verifying Email</h1>
            <p className="text-neutral-400">Please wait while we verify your account...</p>
          </div>
        )}

        {status === "success" && (
          <div>
            <CheckCircle size={48} className="text-green-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Email Verified!</h1>
            <p className="text-neutral-400 mb-6">Your account is ready. Redirecting to login...</p>
            <Link href="/login" className="bg-amber-600 hover:bg-amber-500 text-white font-bold py-2 px-6 rounded-xl transition-colors">
              Go to Login
            </Link>
          </div>
        )}

        {status === "error" && (
          <div>
            <XCircle size={48} className="text-red-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold mb-2">Verification Failed</h1>
            <p className="text-neutral-400 mb-6">The link is invalid or has expired.</p>
            <Link href="/login" className="text-amber-500 hover:underline">
              Return to Login
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default function VerifyEmail() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <div className="bg-neutral-800 p-8 rounded-2xl border border-neutral-700 shadow-xl w-full max-w-md text-center">
          <Coffee size={48} className="text-amber-500 mb-6 mx-auto" />
          <h1 className="text-2xl font-bold mb-2">Verifying Email</h1>
          <p className="text-neutral-400">Please wait while we verify your account...</p>
        </div>
      </div>
    }>
      <VerifyEmailContent />
    </Suspense>
  )
}
