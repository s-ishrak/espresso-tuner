"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { fetchApi } from "@/lib/api"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NewBean() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    
    try {
      await fetchApi("/beans", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(formData)),
      })
      router.push("/")
    } catch (err) {
      console.error(err)
      alert("Failed to add bean")
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <Link href="/" className="flex items-center text-amber-500 hover:text-amber-400 transition-colors w-max">
        <ArrowLeft size={16} className="mr-2" /> Back to Cellar
      </Link>
      
      <h1 className="text-2xl font-bold">Add New Bean</h1>
      
      <form onSubmit={handleSubmit} className="space-y-4 bg-neutral-800 p-6 rounded-xl border border-neutral-700 shadow-xl">
        <div>
          <label className="block text-sm font-medium text-neutral-400 mb-1">Roaster</label>
          <input required name="roaster" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100" />
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-400 mb-1">Bean Name</label>
          <input required name="name" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">Roast Date</label>
            <input required type="date" name="roast_date" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100 [color-scheme:dark]" />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">Roast Level</label>
            <select required name="roast_level" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100">
              <option>Light</option>
              <option>Medium-Light</option>
              <option>Medium</option>
              <option>Medium-Dark</option>
              <option>Dark</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-400 mb-1">Processing Method</label>
          <select required name="processing" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100">
            <option>Washed</option>
            <option>Natural</option>
            <option>Honey</option>
            <option>Anaerobic</option>
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-400 mb-1">Notes</label>
          <textarea name="notes" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100 min-h-[100px]" />
        </div>
        
        <button disabled={loading} className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-neutral-600 text-white font-medium py-3 rounded-lg mt-6 transition-colors shadow-lg shadow-amber-500/20">
          {loading ? "Adding..." : "Save Bean"}
        </button>
      </form>
    </div>
  )
}
