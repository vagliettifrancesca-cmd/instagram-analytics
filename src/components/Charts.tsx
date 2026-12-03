import { ComposedChart, Bar, Line, BarChart, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { MONTHLY_HISTORY } from '../data/mockData'

const TT = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-surface-700 border border-white/10 rounded-xl px-3 py-2 shadow-xl text-xs">
      <p className="text-gray-400 mb-1">{label}</p>
      {payload.map((p: any) => (
        <p key={p.dataKey} className="text-white font-semibold">
          {p.name}: {p.dataKey === 'avgEngagementRate' || p.dataKey === 'completion' ? `${p.value}%` : (p.value / 1000 >= 1 ? `${(p.value/1000).toFixed(1)}K` : p.value.toLocaleString('it-IT'))}
        </p>
      ))}
    </div>
  )
}

// Il grafico dei follower giornalieri e stato rimosso: mostrava sempre maggio
// 2026, scritto fisso, su qualunque mese si selezionasse. Non e ricostruibile
// per i mesi passati perche Meta espone follower_count solo per gli ultimi
// 30 giorni (errore #100 su qualunque data precedente). Meglio niente che un
// grafico che non si puo giustificare.

export function ReachERChart() {
  return (
    <div className="bg-surface-800 border border-white/5 rounded-2xl p-5">
      <div className="mb-5"><p className="text-white font-semibold">Reach & Engagement Rate</p><p className="text-xs text-gray-500 mt-0.5">Nov 2025 → Nov 2026 · dati Meta</p></div>
      <ResponsiveContainer width="100%" height={190}>
        <ComposedChart data={MONTHLY_HISTORY} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1A141014" />
          <XAxis dataKey="label" tick={{ fill: '#6F655C', fontSize: 10 }} tickLine={false} axisLine={false} />
          <YAxis yAxisId="l" tick={{ fill: '#6F655C', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}K`} width={38} />
          <YAxis yAxisId="r" orientation="right" tick={{ fill: '#6F655C', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => `${v}%`} width={32} />
          <Tooltip content={<TT />} />
          <Bar yAxisId="l" dataKey="totalReach" name="Reach" fill="#FF5740" fillOpacity={0.7} radius={[4,4,0,0]} />
          <Line yAxisId="r" type="monotone" dataKey="avgEngagementRate" name="ER" stroke="#2E7D32" strokeWidth={2.5} dot={{ fill: '#2E7D32', r: 4, strokeWidth: 0 }} activeDot={{ r: 5, strokeWidth: 0 }} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}

export function EngagementStackedChart() {
  return (
    <div className="bg-surface-800 border border-white/5 rounded-2xl p-5">
      <div className="mb-5"><p className="text-white font-semibold">Engagement mensile</p><p className="text-xs text-gray-500 mt-0.5">Like · Commenti · Salvataggi · Condivisioni · 13 mesi</p></div>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={MONTHLY_HISTORY} margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1A141014" />
          <XAxis dataKey="label" tick={{ fill: '#6F655C', fontSize: 10 }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fill: '#6F655C', fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}K`} width={38} />
          <Tooltip content={<TT />} />
          <Bar dataKey="totalLikes" name="Like" fill="#FF7060" fillOpacity={0.85} radius={[0,0,0,0]} stackId="a" />
          <Bar dataKey="totalComments" name="Commenti" fill="#2F86DB" fillOpacity={0.85} stackId="a" />
          <Bar dataKey="totalSaves" name="Salvataggi" fill="#2E7D32" fillOpacity={0.85} stackId="a" />
          <Bar dataKey="totalShares" name="Condivisioni" fill="#D98324" fillOpacity={0.85} radius={[3,3,0,0]} stackId="a" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
