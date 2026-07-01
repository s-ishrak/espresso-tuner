"use client"
import { signIn, signOut, useSession } from "next-auth/react"
import Link from "next/link"
import { Coffee } from "lucide-react"

export default function Navigation() {
  const { data: session } = useSession()

  return (
    <nav className="bg-neutral-800 border-b border-neutral-700 p-4">
      <div className="container mx-auto max-w-4xl flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2 text-amber-500 font-bold text-xl">
          <Coffee />
          <span>Espresso Tuner</span>
        </Link>
        <div>
          {session ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm text-neutral-300">{session.user?.name}</span>
              <button 
                onClick={() => signOut()}
                className="bg-neutral-700 hover:bg-neutral-600 px-4 py-2 rounded-lg text-sm transition-colors"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <Link 
              href="/login"
              className="bg-amber-600 hover:bg-amber-500 text-white font-medium px-4 py-2 rounded-lg text-sm transition-colors shadow-lg shadow-amber-500/20"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
