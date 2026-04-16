import { useState } from 'react'
import useStore from '../store/useStore'
import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, RadarChart, Radar, PolarGrid, PolarAngleAxis as PAX } from 'recharts'

const SEV_MAP = {
  Clear:    { gradient: 'linear-gradient(135deg,#22c55e,#16a34a)', text: '#15803d', badge: 'rgba(34,197,94,0.12)', bar: 10 },
  Mild:     { gradient: 'linear-gradient(135deg,#ca8a04,#a16207)', text: '#a16207', badge: 'rgba(202,138,4,0.12)',  bar: 38 },
  Moderate: { gradient: 'linear-gradient(135deg,#ea580c,#c2410c)', text: '#c2410c', badge: 'rgba(234,88,12,0.12)',  bar: 68 },
  Severe:   { gradient: 'linear-gradient(135deg,#dc2626,#b91c1c)', text: '#b91c1c', badge: 'rgba(220,38,38,0.12)',  bar: 92 },
}
const ZONE_ORDER = ['forehead','left_cheek','right_cheek','nose','chin','jawline']
const ZONE_LABEL = { forehead:'Forehead', left_cheek:'Left Cheek', right_cheek:'Right Cheek', nose:'Nose', chin:'Chin', jawline:'Jawline' }

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: 'rgba(247,243,236,0.9)',
      backdropFilter: 'blur(16px)',
      border: '1px solid var(--beige)',
      borderRadius: 24, padding: '28px 28px',
      boxShadow: 'var(--shadow-sm)',
      ...style
    }}>{children}</div>
  )
}

function SectionLabel({ children }) {
  return (
    <p style={{ fontFamily: 'var(--ff-body)', fontSize: 11, fontWeight: 500, color: 'var(--olive)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 10 }}>
      {children}
    </p>
  )
}

export default function ResultsPage() {
  const { result, previewUrl, reset } = useStore()
  const [imgView, setImgView] = useState('result') // 'result' | 'original'
  const [routineTab, setRoutineTab] = useState('am')

  if (!result) return null

  const sev = result.severity
  const sevCfg = SEV_MAP[sev.label] || SEV_MAP.Mild
  const lesions = result.lesions
  const zones = result.zones || {}
  const ds = result.dark_spots
  const fitz = result.fitzpatrick
  const routine = result.routine || {}

  const lesionChartData = [
    { name: 'Comedonal',    count: lesions.comedonal,    color: '#6B7A3C' },
    { name: 'Inflammatory', count: lesions.inflammatory, color: '#c2410c' },
    { name: 'Nodular',      count: lesions.nodular,      color: '#3b5bdb' },
  ]
  const radarData = ZONE_ORDER.map(k => ({
    zone: ZONE_LABEL[k]?.split(' ')[0] || k,
    lesions: zones[k]?.lesions || 0,
  }))

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(180deg, var(--cream) 0%, var(--cream-warm) 100%)',
      padding: '60px 5vw 80px',
    }}>
      <div style={{ maxWidth: 1140, margin: '0 auto' }}>

        {/* ── Header ────────────────────────────────────────────────────── */}
        <div className="anim-fade-up" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <p style={{ fontFamily: 'var(--ff-body)', fontSize: 12, color: 'var(--olive)', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 8 }}>
              Scan #{result.scan_id}
            </p>
            <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(2rem,4vw,3.2rem)', color: 'var(--text-dark)', fontWeight: 400 }}>
              Your skin <em style={{ color: 'var(--olive)', fontStyle: 'italic' }}>report</em>
            </h2>
          </div>
          <button onClick={reset} style={{
            fontFamily: 'var(--ff-body)', fontSize: 14, fontWeight: 400,
            padding: '10px 24px',
            background: 'transparent',
            border: '1.5px solid var(--beige-dark)',
            color: 'var(--text-mid)',
            borderRadius: 99, cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
            onMouseEnter={e => { e.target.style.borderColor = 'var(--olive)'; e.target.style.color = 'var(--olive)' }}
            onMouseLeave={e => { e.target.style.borderColor = 'var(--beige-dark)'; e.target.style.color = 'var(--text-mid)' }}
          >
            ← New Scan
          </button>
        </div>

        {/* ── Main grid ─────────────────────────────────────────────────── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '1.5rem', alignItems: 'start' }}>

          {/* LEFT COLUMN ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Severity card */}
            <Card>
              <SectionLabel>IGA Severity</SectionLabel>
              <div style={{
                display: 'inline-block',
                padding: '8px 22px', borderRadius: 99,
                background: sevCfg.badge,
                border: `1.5px solid ${sevCfg.text}30`,
                marginBottom: 16,
              }}>
                <span style={{ fontFamily: 'var(--ff-display)', fontSize: 32, color: sevCfg.text }}>
                  {sev.label}
                </span>
              </div>
              <div style={{ width: '100%', height: 6, borderRadius: 99, background: 'var(--beige)', overflow: 'hidden', marginBottom: 8 }}>
                <div style={{
                  height: '100%', borderRadius: 99,
                  background: sevCfg.gradient,
                  width: `${sevCfg.bar}%`,
                  transition: 'width 1.2s cubic-bezier(.22,1,.36,1)',
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                {['Clear','Mild','Moderate','Severe'].map(l => (
                  <span key={l} style={{ fontFamily: 'var(--ff-body)', fontSize: 11, color: l === sev.label ? sevCfg.text : 'var(--text-light)', fontWeight: l === sev.label ? 600 : 400 }}>{l}</span>
                ))}
              </div>
              <p style={{ fontFamily: 'var(--ff-body)', fontSize: 13, color: 'var(--text-light)', lineHeight: 1.6 }}>
                {Math.round(sev.confidence * 100)}% confidence · {sev.index <= 1 ? 'Routine management recommended.' : sev.index === 2 ? 'Targeted treatment advised.' : 'Consider consulting a dermatologist.'}
              </p>
            </Card>

            {/* Fitzpatrick card */}
            <Card style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '22px 24px' }}>
              <div style={{
                width: 52, height: 52, borderRadius: '50%', flexShrink: 0,
                background: fitz.hex,
                boxShadow: `0 4px 16px ${fitz.hex}60`,
                border: '2px solid rgba(255,255,255,0.5)',
              }} />
              <div>
                <SectionLabel>Fitzpatrick Scale</SectionLabel>
                <p style={{ fontFamily: 'var(--ff-heading)', fontSize: 20, color: 'var(--text-dark)', fontWeight: 500 }}>{fitz.label}</p>
                <p style={{ fontFamily: 'var(--ff-body)', fontSize: 13, color: 'var(--text-light)' }}>Thresholds calibrated for your skin tone</p>
              </div>
            </Card>

            {/* Dark spots card */}
            <Card>
              <SectionLabel>Dark Spot Analysis</SectionLabel>
              <div style={{ display: 'flex', gap: 20, marginBottom: 14 }}>
                <div>
                  <p style={{ fontFamily: 'var(--ff-display)', fontSize: 36, color: 'var(--text-dark)' }}>{ds.count}</p>
                  <p style={{ fontFamily: 'var(--ff-body)', fontSize: 12, color: 'var(--text-light)' }}>spots detected</p>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--ff-display)', fontSize: 36, color: 'var(--text-dark)' }}>{ds.coverage_percent}%</p>
                  <p style={{ fontFamily: 'var(--ff-body)', fontSize: 12, color: 'var(--text-light)' }}>skin coverage</p>
                </div>
              </div>
              <div style={{ width: '100%', height: 5, background: 'var(--beige)', borderRadius: 99, overflow: 'hidden' }}>
                <div style={{
                  height: '100%', borderRadius: 99,
                  background: 'linear-gradient(90deg, var(--olive-light), var(--brown))',
                  width: `${Math.min(100, ds.coverage_percent * 6)}%`,
                  transition: 'width 1.2s cubic-bezier(.22,1,.36,1)',
                }} />
              </div>
              <p style={{ fontFamily: 'var(--ff-body)', fontSize: 12, color: 'var(--text-light)', marginTop: 8 }}>{ds.severity} hyperpigmentation</p>
            </Card>
          </div>

          {/* RIGHT COLUMN ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Image viewer */}
            <Card style={{ padding: '18px' }}>
              <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
                {[['result','Annotated'],['original','Original']].map(([v,l]) => (
                  <button key={v} onClick={() => setImgView(v)} style={{
                    fontFamily: 'var(--ff-body)', fontSize: 13, fontWeight: 500,
                    padding: '7px 20px', borderRadius: 99,
                    background: imgView === v ? 'var(--olive)' : 'transparent',
                    color: imgView === v ? 'white' : 'var(--text-mid)',
                    border: imgView === v ? 'none' : '1.5px solid var(--beige-dark)',
                    cursor: 'pointer', transition: 'all 0.2s ease',
                  }}>{l}</button>
                ))}
              </div>
              <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden' }}>
                <img
                  src={imgView === 'result' ? result.result_image : previewUrl}
                  alt={imgView}
                  style={{ width: '100%', display: 'block', borderRadius: 16, objectFit: 'cover', maxHeight: 360 }}
                />
                {/* Legend */}
                {imgView === 'result' && (
                  <div style={{
                    position: 'absolute', bottom: 10, left: 10,
                    background: 'rgba(44,42,30,0.75)',
                    backdropFilter: 'blur(8px)',
                    borderRadius: 12, padding: '10px 14px',
                    display: 'flex', flexDirection: 'column', gap: 5,
                  }}>
                    {[['#6B7A3C','Comedonal'],['#dc2626','Inflammatory'],['#3b5bdb','Nodular/Cystic']].map(([c,l]) => (
                      <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 10, height: 10, borderRadius: 2, background: c, flexShrink: 0 }} />
                        <span style={{ fontFamily: 'var(--ff-body)', fontSize: 11, color: 'rgba(247,243,236,0.9)' }}>{l}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </Card>

            {/* Lesion breakdown */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <Card>
                <SectionLabel>Lesion Count</SectionLabel>
                <p style={{ fontFamily: 'var(--ff-display)', fontSize: 44, color: 'var(--text-dark)', lineHeight: 1 }}>{lesions.total}</p>
                <p style={{ fontFamily: 'var(--ff-body)', fontSize: 13, color: 'var(--text-light)', marginTop: 4, marginBottom: 16 }}>total detected</p>
                <ResponsiveContainer width="100%" height={80}>
                  <BarChart data={lesionChartData} barSize={22}>
                    <Bar dataKey="count" radius={[6,6,0,0]}>
                      {lesionChartData.map((e,i) => <Cell key={i} fill={e.color} />)}
                    </Bar>
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: 'var(--text-light)' }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background:'var(--cream)', border:'1px solid var(--beige)', borderRadius:10, fontFamily:'var(--ff-body)' }} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              <Card>
                <SectionLabel>Zone Map</SectionLabel>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {ZONE_ORDER.map(k => {
                    const z = zones[k] || {}
                    return (
                      <div key={k} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontFamily: 'var(--ff-body)', fontSize: 13, color: 'var(--text-mid)' }}>{ZONE_LABEL[k]}</span>
                        <span style={{
                          fontFamily: 'var(--ff-body)', fontSize: 11, fontWeight: 500,
                          padding: '2px 10px', borderRadius: 99,
                          background: z.status === 'Clear' ? 'rgba(34,197,94,0.1)' : z.status === 'Mild' ? 'rgba(202,138,4,0.1)' : 'rgba(220,38,38,0.1)',
                          color: z.status === 'Clear' ? '#15803d' : z.status === 'Mild' ? '#a16207' : '#b91c1c',
                        }}>{z.status || '—'}</span>
                      </div>
                    )
                  })}
                </div>
              </Card>
            </div>

            {/* Skincare routine */}
            <Card>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <div>
                  <SectionLabel>AI Skincare Routine</SectionLabel>
                  <p style={{ fontFamily: 'var(--ff-heading)', fontSize: 20, color: 'var(--text-dark)', fontWeight: 500 }}>Personalized for your skin</p>
                </div>
                <div style={{ display: 'flex', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--beige-dark)' }}>
                  {[['am','☀️ AM'],['pm','🌙 PM']].map(([v,l]) => (
                    <button key={v} onClick={() => setRoutineTab(v)} style={{
                      fontFamily: 'var(--ff-body)', fontSize: 13, fontWeight: 500,
                      padding: '8px 18px',
                      background: routineTab === v ? 'var(--olive)' : 'transparent',
                      color: routineTab === v ? 'white' : 'var(--text-mid)',
                      border: 'none', cursor: 'pointer', transition: 'all 0.2s ease',
                    }}>{l}</button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {(routine[routineTab] || []).map((step, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                    <div style={{
                      width: 30, height: 30, borderRadius: '50%', flexShrink: 0,
                      background: `linear-gradient(135deg, var(--olive), var(--olive-light))`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--ff-body)', fontSize: 12, fontWeight: 600, color: 'white',
                    }}>{i + 1}</div>
                    <p style={{ fontFamily: 'var(--ff-body)', fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.5, paddingTop: 5 }}>{step}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Disclaimer */}
        <p style={{
          fontFamily: 'var(--ff-body)', fontSize: 12, color: 'var(--text-light)',
          textAlign: 'center', marginTop: 48, maxWidth: 600, margin: '48px auto 0',
          lineHeight: 1.7,
        }}>
          ⚕️ {result.disclaimer}
        </p>
      </div>
    </div>
  )
}
