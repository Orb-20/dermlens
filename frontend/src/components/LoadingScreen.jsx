import { useEffect, useState } from 'react'

const STEPS = [
  { label: 'Detecting face & validating quality', duration: 1200 },
  { label: 'Running YOLOv8 lesion detection', duration: 1800 },
  { label: 'Mapping facial zones with MediaPipe', duration: 1500 },
  { label: 'Analysing dark spots (Fitzpatrick-aware)', duration: 1400 },
  { label: 'Generating AI skincare routine', duration: 1000 },
]

export default function LoadingScreen() {
  const [activeStep, setActiveStep] = useState(0)
  const [progress,   setProgress]   = useState(0)

  useEffect(() => {
    let stepIdx = 0
    let prog    = 0

    const advance = () => {
      if (stepIdx >= STEPS.length) return
      const { duration } = STEPS[stepIdx]
      const tick = duration / 20
      const increment = 100 / STEPS.length / 20
      const interval = setInterval(() => {
        prog = Math.min(prog + increment, ((stepIdx + 1) / STEPS.length) * 100)
        setProgress(Math.round(prog))
      }, tick)

      setTimeout(() => {
        clearInterval(interval)
        stepIdx++
        if (stepIdx < STEPS.length) { setActiveStep(stepIdx); advance() }
      }, duration)
    }

    advance()
  }, [])

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      background: 'var(--cream)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      animation: 'fadeIn 0.4s ease',
    }}>
      {/* Animated concentric rings */}
      <div style={{ position: 'relative', width: 160, height: 160, marginBottom: 48 }}>
        {[0,1,2].map((i) => (
          <div key={i} style={{
            position: 'absolute',
            inset: `${i * 20}px`,
            borderRadius: '50%',
            border: `${2 - i * 0.3}px solid`,
            borderColor: i === 0 ? 'var(--olive)' : i === 1 ? 'var(--beige-dark)' : 'var(--beige)',
            animation: `rotate-slow ${3 + i * 2}s linear infinite ${i % 2 ? 'reverse' : ''}`,
            opacity: 1 - i * 0.2,
          }} />
        ))}

        {/* Center icon */}
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'var(--olive)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            animation: 'breathe 2.5s ease-in-out infinite',
            boxShadow: 'var(--shadow-olive)',
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Title */}
      <h2 style={{
        fontFamily: 'var(--ff-display)',
        fontSize: 'clamp(1.8rem, 3vw, 2.5rem)',
        fontWeight: 400, color: 'var(--text-dark)',
        marginBottom: 10,
      }}>
        Analysing your skin
      </h2>
      <p style={{ fontFamily: 'var(--ff-body)', color: 'var(--text-light)', fontSize: 15, marginBottom: 40 }}>
        Running 4 AI modules in parallel
      </p>

      {/* Progress bar */}
      <div style={{ width: 340, marginBottom: 32 }}>
        <div style={{
          width: '100%', height: 4, borderRadius: 99,
          background: 'var(--beige)', overflow: 'hidden',
        }}>
          <div style={{
            height: '100%', borderRadius: 99,
            background: 'linear-gradient(90deg, var(--olive), var(--olive-light))',
            width: `${progress}%`,
            transition: 'width 0.3s ease',
          }} />
        </div>
        <p style={{ fontFamily: 'var(--ff-body)', fontSize: 12, color: 'var(--text-light)', textAlign: 'right', marginTop: 6 }}>
          {progress}%
        </p>
      </div>

      {/* Steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, width: 340 }}>
        {STEPS.map((step, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            opacity: i > activeStep ? 0.35 : 1,
            transition: 'opacity 0.4s ease',
          }}>
            <div style={{
              width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: i < activeStep ? 'var(--olive)' : i === activeStep ? 'var(--olive-light)' : 'var(--beige)',
              transition: 'background 0.4s ease',
            }}>
              {i < activeStep
                ? <svg width="10" height="10" viewBox="0 0 12 12"><polyline points="2,6 5,9 10,3" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round"/></svg>
                : i === activeStep
                ? <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'white', animation: 'breathe 1s infinite' }} />
                : null
              }
            </div>
            <p style={{ fontFamily: 'var(--ff-body)', fontSize: 13, color: 'var(--text-mid)' }}>{step.label}</p>
          </div>
        ))}
      </div>

      {/* Decorative floating shapes */}
      {[['-10%','15%',80,'float'],['-8%','75%',50,'float-slow'],['105%','10%',70,'float'],['108%','80%',45,'float-slow']].map(([l,t,size,anim], i) => (
        <div key={i} style={{
          position: 'absolute', left: l, top: t,
          width: size, height: size, borderRadius: '50%',
          background: `rgba(107,122,60,${0.05 + i*0.02})`,
          border: '1px solid rgba(107,122,60,0.1)',
          animation: `${anim} ${5+i}s ease-in-out infinite`,
          pointerEvents: 'none',
        }} />
      ))}
    </div>
  )
}
