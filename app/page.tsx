'use client'
import { useState, useEffect, useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell, ResponsiveContainer, ScatterChart, Scatter, ReferenceLine, Legend } from 'recharts'
import { TIER_COLORS, ICN_RATIO_STANDARD } from '@/lib/data'

interface Country { code:string; name:string; region:string; nursePer100k:number; nurseToPhysRatio:number; nurseToPatientRatio:number; vacancyRate:number; burnoutIndex:number; nursingGraduates:number; internationalRecruits:number; avgAge:number; population:number; tier:'CRITICAL'|'HIGH'|'MODERATE'|'SAFE' }

function Tip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return <div style={{ background:'var(--surface2)', border:'1px solid var(--border2)', borderRadius:6, padding:'10px 14px', fontFamily:'Space Mono', fontSize:11 }}>
    <div style={{ color:'var(--text-mid)', marginBottom:6 }}>{label}</div>
    {payload.map((p:any) => <div key={p.name} style={{ display:'flex', justifyContent:'space-between', gap:16 }}><span style={{ color:p.color||'var(--orange)' }}>{p.name}</span><span style={{ color:'var(--text)' }}>{Number(p.value).toFixed(1)}</span></div>)}
  </div>
}

export default function Home() {
  const [data, setData] = useState<Country[]>([])
  const [sel, setSel] = useState<string|null>('GR')
  const [view, setView] = useState<'ratio'|'vacancy'|'burnout'>('ratio')
  const [euAvgNurses, setEuAvgNurses] = useState(0)
  const [euAvgVacancy, setEuAvgVacancy] = useState(0)

  useEffect(() => {
    fetch('/api/nurses').then(r=>r.json()).then(j=>{ setData(j.data); setEuAvgNurses(j.euAvgNurses); setEuAvgVacancy(j.euAvgVacancy) })
  }, [])

  const selected = data.find(d=>d.code===sel)
  const critical = data.filter(d=>d.tier==='CRITICAL').length

  const barKey = view === 'ratio' ? 'nurseToPatientRatio' : view === 'vacancy' ? 'vacancyRate' : 'burnoutIndex'
  const barLabel = view === 'ratio' ? 'Nurses per bed' : view === 'vacancy' ? 'Vacancy rate %' : 'Burnout index'
  const barData = [...data].sort((a,b) => view==='ratio' ? a[barKey]-b[barKey] : b[barKey]-a[barKey]).map(d => ({ name:d.code, value:d[barKey], tier:d.tier }))

  if (!data.length) return <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'var(--bg)', color:'var(--text-mid)', fontFamily:'Space Mono' }}>Loading nursing data...</div>

  return (
    <div style={{ background:'var(--bg)', minHeight:'100vh' }}>
      <header style={{ background:'var(--surface)', borderBottom:'1px solid var(--border2)', padding:'20px 32px' }}>
        <div style={{ maxWidth:1400, margin:'0 auto' }}>
          <div className="lbl" style={{ marginBottom:8 }}>EUROSTAT + OECD + EFN · {data.length} COUNTRIES · 2023</div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:16 }}>
            <div>
              <h1 style={{ fontSize:'clamp(22px,3.5vw,38px)', fontWeight:700, lineHeight:1.1, letterSpacing:'-0.02em' }}>
                Nurse-to-Patient<br/><span style={{ color:'var(--red)' }}>Ratio Crisis Map</span>
              </h1>
              <p style={{ fontSize:13, color:'var(--text-mid)', marginTop:8, maxWidth:460, lineHeight:1.6 }}>
                Mapping nursing workforce shortages, vacancy rates, and burnout risk across European health systems — with ICN safe-staffing benchmarks.
              </p>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10 }}>
              {[{l:'Critical',v:critical,c:'var(--red)'},{l:'EU Avg Nurses',v:euAvgNurses,c:'var(--amber)',u:'/100k'},{l:'EU Vacancy',v:euAvgVacancy+'%',c:'var(--orange)'}].map(s=>(
                <div key={s.l} className="panel" style={{ padding:'12px 16px' }}>
                  <div className="lbl" style={{ marginBottom:4 }}>{s.l}</div>
                  <div style={{ fontSize:26, fontWeight:700, color:s.c, lineHeight:1 }}>{s.v}</div>
                  {s.u && <div style={{ fontFamily:'Space Mono', fontSize:9, color:'var(--text-dim)', marginTop:2 }}>{s.u}</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div style={{ maxWidth:1400, margin:'0 auto', padding:'24px 32px' }}>
        {/* Controls */}
        <div style={{ display:'flex', gap:8, marginBottom:20, flexWrap:'wrap' }}>
          {[{id:'ratio',l:'Nurse:Bed Ratio'},{id:'vacancy',l:'Vacancy Rate'},{id:'burnout',l:'Burnout Index'}].map(v=>(
            <button key={v.id} onClick={()=>setView(v.id as any)} style={{ fontFamily:'Space Grotesk', fontSize:12, fontWeight:500, padding:'6px 14px', borderRadius:6, cursor:'pointer', border:`1px solid ${view===v.id?'var(--red)':'var(--border)'}`, background:view===v.id?'rgba(239,68,68,0.1)':'transparent', color:view===v.id?'var(--red)':'var(--text-mid)' }}>{v.l}</button>
          ))}
          {/* Legend */}
          <div style={{ marginLeft:'auto', display:'flex', gap:12, alignItems:'center', flexWrap:'wrap' }}>
            {Object.entries(TIER_COLORS).map(([k,c])=>(
              <div key={k} style={{ display:'flex', alignItems:'center', gap:6 }}>
                <span style={{ width:8,height:8,borderRadius:2,background:c,display:'inline-block' }}/>
                <span style={{ fontFamily:'Space Mono', fontSize:9, color:'var(--text-dim)', textTransform:'uppercase' }}>{k}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:sel?'1fr 320px':'1fr', gap:20 }}>
          <div className="panel animate-in" style={{ padding:20 }}>
            <div className="lbl" style={{ marginBottom:12 }}>{barLabel} — All Countries · ICN Standard = {ICN_RATIO_STANDARD} nurses/bed</div>
            <ResponsiveContainer width="100%" height={380}>
              <BarChart data={barData} margin={{ left:-10, right:10 }}>
                <CartesianGrid strokeDasharray="2 4" stroke="var(--border)" vertical={false}/>
                <XAxis dataKey="name" tick={{ fill:'var(--text-dim)', fontSize:9, fontFamily:'Space Mono' }}/>
                <YAxis tick={{ fill:'var(--text-dim)', fontSize:9, fontFamily:'Space Mono' }}/>
                <Tooltip content={<Tip/>}/>
                {view==='ratio' && <ReferenceLine y={ICN_RATIO_STANDARD} stroke="var(--amber)" strokeDasharray="4 3" label={{ value:'ICN min', position:'right', fill:'var(--amber)', fontSize:9 }}/>}
                <Bar dataKey="value" name={barLabel} radius={[3,3,0,0]}>
                  {barData.map((d,i)=><Cell key={i} fill={TIER_COLORS[d.tier as keyof typeof TIER_COLORS]} opacity={0.85}/>)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {sel && selected && (
            <div className="panel animate-in" style={{ padding:20 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:16, paddingBottom:12, borderBottom:'1px solid var(--border)' }}>
                <div>
                  <div className="lbl" style={{ marginBottom:4 }}>{selected.region}</div>
                  <h2 style={{ fontSize:22, fontWeight:700, color:'var(--text)' }}>{selected.name}</h2>
                  <span className="badge" style={{ color:TIER_COLORS[selected.tier], borderColor:TIER_COLORS[selected.tier]+'44', marginTop:6, display:'inline-block' }}>{selected.tier}</span>
                </div>
                <button onClick={()=>setSel(null)} style={{ color:'var(--text-dim)', fontSize:20, background:'none', border:'none', cursor:'pointer' }}>×</button>
              </div>

              {[
                { l:'Nurses per 100k', v:selected.nursePer100k.toLocaleString(), c:'var(--text)' },
                { l:'Nurses per bed (ICN: 1.0)', v:selected.nurseToPatientRatio.toFixed(1), c:selected.nurseToPatientRatio<1.0?'var(--red)':'var(--green)' },
                { l:'Vacancy rate', v:selected.vacancyRate+'%', c:selected.vacancyRate>25?'var(--red)':'var(--amber)' },
                { l:'Burnout index', v:selected.burnoutIndex+'/100', c:selected.burnoutIndex>70?'var(--red)':'var(--orange)' },
                { l:'Nursing graduates /100k', v:selected.nursingGraduates, c:'var(--blue)' },
                { l:'Foreign-trained nurses', v:selected.internationalRecruits+'%', c:'var(--text-mid)' },
                { l:'Avg workforce age', v:selected.avgAge+' yrs', c:selected.avgAge>49?'var(--orange)':'var(--text-mid)' },
                { l:'Nurse:physician ratio', v:selected.nurseToPhysRatio.toFixed(1), c:'var(--text-mid)' },
              ].map(m=>(
                <div key={m.l} style={{ display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom:'1px solid var(--border)' }}>
                  <span style={{ fontFamily:'Space Mono', fontSize:10, color:'var(--text-dim)' }}>{m.l}</span>
                  <span style={{ fontFamily:'Space Mono', fontSize:13, fontWeight:500, color:m.c }}>{m.v}</span>
                </div>
              ))}

              <div style={{ marginTop:16, padding:12, background:'var(--surface2)', borderRadius:6, border:'1px solid var(--border)' }}>
                <div className="lbl" style={{ marginBottom:6 }}>Assessment</div>
                <p style={{ fontSize:11, lineHeight:1.7, color:'var(--text-mid)' }}>
                  {selected.tier==='CRITICAL' && `${selected.name} faces a critical nursing shortage with only ${selected.nurseToPatientRatio.toFixed(1)} nurses per occupied bed — far below the ICN minimum of 1.0. A ${selected.vacancyRate}% vacancy rate indicates systemic workforce failure threatening patient safety.`}
                  {selected.tier==='HIGH' && `${selected.name} has a significant nursing shortfall below ICN safe-staffing thresholds. High vacancy rates and rising burnout indices signal an accelerating workforce crisis requiring immediate pipeline expansion.`}
                  {selected.tier==='MODERATE' && `${selected.name} is approaching critical nursing ratios. While not yet below ICN standards, trajectory indicators — vacancy rate, burnout — suggest deterioration without intervention.`}
                  {selected.tier==='SAFE' && `${selected.name} maintains adequate nursing ratios above ICN benchmarks. Strong graduate pipeline and manageable vacancy rates support sustainable workforce capacity.`}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Country selector */}
        <div style={{ marginTop:16, display:'flex', flexWrap:'wrap', gap:6 }}>
          {data.map(c=>(
            <button key={c.code} onClick={()=>setSel(sel===c.code?null:c.code)}
              style={{ fontFamily:'Space Mono', fontSize:9, padding:'4px 10px', borderRadius:4, border:`1px solid ${TIER_COLORS[c.tier]}44`, background:sel===c.code?TIER_COLORS[c.tier]+'22':'transparent', color:sel===c.code?TIER_COLORS[c.tier]:TIER_COLORS[c.tier]+'99', cursor:'pointer' }}>
              {c.code}
            </button>
          ))}
        </div>

        <div className="lbl" style={{ marginTop:24, paddingTop:16, borderTop:'1px solid var(--border)', lineHeight:1.8 }}>
          Sources: Eurostat hlth_rs_nurs · OECD Health Statistics 2023 · EFN Benchmarking 2023 · ICN Safe Staffing standards · Year: 2022
        </div>
      </div>
    </div>
  )
}
