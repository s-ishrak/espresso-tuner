"use client"

import { useEffect, useState } from "react"
import { fetchApi } from "@/lib/api"
import { useSession } from "next-auth/react"
import Link from "next/link"
import { Plus, Coffee } from "lucide-react"

export default function Home() {
  const { data: session, status } = useSession()
  const [beans, setBeans] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === "authenticated") {
      fetchApi("/beans")
        .then(data => {
          setBeans(data || [])
          setLoading(false)
        })
        .catch(console.error)
    } else if (status === "unauthenticated") {
      setLoading(false)
    }
  }, [status])

  if (status === "loading") return <div className="p-8 text-center text-neutral-400">Loading...</div>
  if (status === "unauthenticated") return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <Coffee size={64} className="text-amber-600 mb-6" />
      <h1 className="text-4xl font-bold text-neutral-100 mb-4">Welcome to Espresso Tuner</h1>
      <p className="text-neutral-400 max-w-md">Sign in to manage your digital bean cellar, log precision extractions, and get AI-powered diagnostic coaching.</p>
    </div>
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Digital Bean Cellar</h1>
        <Link href="/beans/new" className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg transition-colors flex items-center shadow-lg shadow-amber-500/20">
          <Plus size={20} className="mr-1" /> Add Bean
        </Link>
      </div>

      {loading ? (
        <div className="text-neutral-400">Loading cellar...</div>
      ) : beans.length === 0 ? (
        <div className="bg-neutral-800 rounded-xl p-8 text-center border border-neutral-700 shadow-xl">
          <p className="text-neutral-400 mb-4">Your cellar is empty.</p>
          <Link href="/beans/new" className="text-amber-500 hover:underline">Add your first coffee bean</Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {beans.map(bean => (
            <Link key={bean.id} href={`/beans/${bean.id}`} className="block bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-xl p-5 transition-colors group shadow-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg text-neutral-100 group-hover:text-amber-500 transition-colors">{bean.name}</h3>
                  <p className="text-sm text-neutral-400">{bean.roaster}</p>
                </div>
                <span className="text-xs font-medium bg-neutral-700 px-2 py-1 rounded text-neutral-300">
                  {bean.roast_level}
                </span>
              </div>
              <div className="mt-4 flex space-x-4 text-xs text-neutral-500">
                <span>Process: {bean.processing}</span>
                <span>Roasted: {new Date(bean.roast_date).toLocaleDateString()}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
