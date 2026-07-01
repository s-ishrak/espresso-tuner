"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { fetchApi } from "@/lib/api"
import Link from "next/link"
import { ArrowLeft, Activity, Plus } from "lucide-react"

export default function BeanDetails() {
  const { id } = useParams()
  const beanId = id as string
  const [shots, setShots] = useState<any[]>([])
  const [analytics, setAnalytics] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetchApi(`/shots?bean_id=${beanId}`).catch(() => []),
      fetchApi(`/analytics/optimize/${beanId}`).catch(() => null)
    ]).then(([shotsData, analyticsData]) => {
      setShots(shotsData || [])
      setAnalytics(analyticsData)
      setLoading(false)
    }).catch(err => {
      console.error(err)
      setLoading(false)
    })
  }, [beanId])

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Link href="/" className="flex items-center text-amber-500 hover:text-amber-400">
          <ArrowLeft size={16} className="mr-2" /> Back to Cellar
        </Link>
        <Link href={`/beans/${beanId}/log`} className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg transition-colors flex items-center text-sm shadow-lg shadow-amber-500/20">
          <Plus size={16} className="mr-1" /> Log Shot
        </Link>
      </div>

      <div className="bg-neutral-800 rounded-xl p-6 border border-neutral-700 shadow-xl">
        <h2 className="text-xl font-bold flex items-center text-amber-500 mb-4">
          <Activity className="mr-2" /> AI Extraction Coach
        </h2>
        {loading ? (
          <div className="text-neutral-400">Analyzing past extractions...</div>
        ) : (
          <div className="space-y-3">
            {analytics?.recommendations?.map((rec: string, i: number) => (
              <div key={i} className={`p-4 rounded-lg text-sm border shadow-md ${rec.startsWith('Action') ? 'bg-amber-900/30 border-amber-700 text-amber-200 font-medium' : 'bg-neutral-900 border-neutral-700 text-neutral-300'}`}>
                {rec}
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h3 className="text-lg font-bold mb-4">Shot History</h3>
        {loading ? (
          <div className="text-neutral-400">Loading history...</div>
        ) : shots.length === 0 ? (
          <div className="text-neutral-400 text-center py-8 bg-neutral-800 rounded-xl border border-neutral-700">No shots logged yet.</div>
        ) : (
          <div className="space-y-4">
            {shots.map((shot: any) => (
              <div key={shot.id} className="bg-neutral-800 border border-neutral-700 rounded-xl p-5 flex flex-col md:flex-row gap-4 justify-between shadow-lg">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 flex-1">
                  <div>
                    <div className="text-xs text-neutral-500 uppercase">Dose</div>
                    <div className="font-bold text-lg">{shot.dose_grams}g</div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500 uppercase">Yield</div>
                    <div className="font-bold text-lg text-amber-500">{shot.yield_grams}g</div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500 uppercase">Time</div>
                    <div className="font-bold text-lg">{shot.total_seconds}s</div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500 uppercase">Grind</div>
                    <div className="font-bold text-lg truncate">{shot.grinder_setting}</div>
                  </div>
                </div>
                
                <div className="flex gap-2 items-center md:border-l border-neutral-700 md:pl-4">
                  <div className="text-center">
                    <div className="text-[10px] text-neutral-500 uppercase">Bal</div>
                    <div className={`font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full ${shot.balance >= 4 ? 'bg-green-900/50 text-green-400 border border-green-700/50' : shot.balance <= 2 ? 'bg-red-900/50 text-red-400 border border-red-700/50' : 'bg-neutral-700 text-neutral-300'}`}>
                      {shot.balance || '-'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] text-neutral-500 uppercase">Sour</div>
                    <div className={`font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full ${shot.sourness >= 4 ? 'bg-amber-900/50 text-amber-400 border border-amber-700/50' : 'bg-neutral-700 text-neutral-300'}`}>
                      {shot.sourness || '-'}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] text-neutral-500 uppercase">Bit</div>
                    <div className={`font-bold text-sm w-8 h-8 flex items-center justify-center rounded-full ${shot.bitterness >= 4 ? 'bg-amber-900/50 text-amber-400 border border-amber-700/50' : 'bg-neutral-700 text-neutral-300'}`}>
                      {shot.bitterness || '-'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
