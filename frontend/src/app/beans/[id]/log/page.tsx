"use client"

import { useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { fetchApi } from "@/lib/api"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import NumberInput from "@/components/NumberInput"
import SensoryInput from "@/components/SensoryInput"

export default function LogShot() {
  const router = useRouter()
  const { id } = useParams()
  const beanId = id as string
  const [loading, setLoading] = useState(false)

  const [dose, setDose] = useState(18.0)
  const [yieldGrams, setYieldGrams] = useState(36.0)
  const [time, setTime] = useState(25)
  const [temp, setTemp] = useState(93.0)
  
  const [sourness, setSourness] = useState(3)
  const [bitterness, setBitterness] = useState(3)
  const [sweetness, setSweetness] = useState(3)
  const [body, setBody] = useState(3)
  const [balance, setBalance] = useState(3)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.currentTarget)
    
    try {
      await fetchApi("/shots", {
        method: "POST",
        body: JSON.stringify({
          bean_id: beanId,
          grinder_setting: formData.get("grinder_setting"),
          dose_grams: Number(formData.get("dose_grams")),
          yield_grams: Number(formData.get("yield_grams")),
          total_seconds: Number(formData.get("total_seconds")),
          brew_temp_c: Number(formData.get("brew_temp_c")),
          sourness: Number(formData.get("sourness")),
          bitterness: Number(formData.get("bitterness")),
          sweetness: Number(formData.get("sweetness")),
          body: Number(formData.get("body")),
          balance: Number(formData.get("balance")),
        }),
      })
      router.push(`/beans/${beanId}`)
    } catch (err) {
      console.error(err)
      alert("Failed to log shot")
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto space-y-6 pb-20">
      <Link href={`/beans/${beanId}`} className="flex items-center text-amber-500 hover:text-amber-400 w-max">
        <ArrowLeft size={16} className="mr-2" /> Back to Bean
      </Link>
      
      <h1 className="text-2xl font-bold">Log Extraction</h1>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-neutral-800 p-6 rounded-xl border border-neutral-700 shadow-lg space-y-6">
          <h2 className="text-lg font-bold text-amber-500 border-b border-neutral-700 pb-2">Physical Inputs</h2>
          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-2">Grinder Setting</label>
            <input required name="grinder_setting" placeholder="e.g. 14.5 clicks" className="w-full bg-neutral-900 border border-neutral-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-amber-500 outline-none text-neutral-100" />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <NumberInput label="Dose" name="dose_grams" value={dose} onChange={setDose} unit="g" step={0.1} />
            <NumberInput label="Yield" name="yield_grams" value={yieldGrams} onChange={setYieldGrams} unit="g" step={0.1} />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <NumberInput label="Time" name="total_seconds" value={time} onChange={setTime} unit="s" step={1} />
            <NumberInput label="Temp" name="brew_temp_c" value={temp} onChange={setTemp} unit="°C" step={1} />
          </div>
        </div>

        <div className="bg-neutral-800 p-6 rounded-xl border border-neutral-700 shadow-lg">
          <h2 className="text-lg font-bold text-amber-500 border-b border-neutral-700 pb-2 mb-4">Sensory Profile</h2>
          <SensoryInput label="Sourness" name="sourness" value={sourness} onChange={setSourness} />
          <SensoryInput label="Bitterness" name="bitterness" value={bitterness} onChange={setBitterness} />
          <SensoryInput label="Sweetness" name="sweetness" value={sweetness} onChange={setSweetness} />
          <SensoryInput label="Body" name="body" value={body} onChange={setBody} />
          <SensoryInput label="Balance" name="balance" value={balance} onChange={setBalance} />
        </div>

        <button disabled={loading} className="w-full bg-amber-600 hover:bg-amber-500 disabled:bg-neutral-600 text-white font-bold py-4 rounded-xl transition-colors shadow-xl shadow-amber-500/20 text-lg sticky bottom-4 z-10">
          {loading ? "Saving..." : "Save Extraction Log"}
        </button>
      </form>
    </div>
  )
}
