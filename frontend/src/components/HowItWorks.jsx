const STEPS = [
  {
    num: '01', icon: '📸',
    title: 'Upload a selfie',
    desc: 'Drag & drop or browse a front-facing photo in natural light. No makeup, no filters.',
  },
  {
    num: '02', icon: '🔬',
    title: 'AI analysis runs',
    desc: 'Four AI modules — YOLOv8, EfficientNet-B3, MediaPipe, and LAB color analysis — process your image in parallel.',
  },
  {
    num: '03', icon: '🗺️',
    title: 'Zone mapping',
    desc: 'Your face is segmented into six anatomical zones. Each zone gets its own mini-report.',
  },
  {
    num: '04', icon: '💊',
    title: 'Personalized routine',
    desc: 'Claude AI generates a bespoke AM/PM skincare routine with specific ingredient recommendations.',
  },
]

const STATS = [
  { value: '< 10s', label: 'Time to full report' },
  { value: '80%+', label: 'Severity accuracy' },
  { value: 'I – VI', label: 'Fitzpatrick coverage' },
  { value: '6', label: 'Facial zones mapped' },
]

export default function HowItWorks() {
  return (
    <section style={{
      padding: '100px 5vw',
      background: 'var(--olive-deep)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative */}
      {[['-5%','20%',200],['90%','60%',300],['40%','-10%',150]].map(([l,t,s],i) => (
        <div key={i} style={{
          position:'absolute', left:l, top:t,
          width:s, height:s, borderRadius:'50%',
          border:'1px solid rgba(184,196,122,0.08)',
          pointerEvents:'none',
        }} />
      ))}

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className="anim-fade-up" style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ fontFamily: 'var(--ff-body)', fontSize: 12, fontWeight: 500, color: 'var(--olive-pale)', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 14 }}>
            How It Works
          </p>
          <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(2.2rem,4vw,3.5rem)', color: 'var(--cream)', fontWeight: 400, lineHeight: 1.1 }}>
            Four steps to clarity
          </h2>
        </div>

        {/* Steps */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.5rem', marginBottom: 72 }}>
          {STEPS.map((s, i) => (
            <div key={i} className={`anim-fade-up delay-${(i+1)*100}`} style={{
              background: 'rgba(184,196,122,0.06)',
              border: '1px solid rgba(184,196,122,0.12)',
              borderRadius: 24, padding: '32px 24px',
              position: 'relative', overflow: 'hidden',
              transition: 'transform 0.3s ease, background 0.3s ease',
              cursor: 'default',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.background = 'rgba(184,196,122,0.10)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'rgba(184,196,122,0.06)' }}
            >
              <p style={{ fontFamily: 'var(--ff-display)', fontSize: 64, color: 'rgba(184,196,122,0.12)', position: 'absolute', top: 10, right: 16, lineHeight: 1 }}>{s.num}</p>
              <span style={{ fontSize: 32, marginBottom: 16, display: 'block' }}>{s.icon}</span>
              <h3 style={{ fontFamily: 'var(--ff-heading)', fontSize: 20, color: 'var(--cream)', fontWeight: 500, marginBottom: 10 }}>{s.title}</h3>
              <p style={{ fontFamily: 'var(--ff-body)', fontSize: 14, color: 'rgba(247,243,236,0.55)', lineHeight: 1.65 }}>{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
          background: 'rgba(184,196,122,0.07)',
          border: '1px solid rgba(184,196,122,0.12)',
          borderRadius: 20, overflow: 'hidden',
        }}>
          {STATS.map((stat, i) => (
            <div key={i} style={{
              padding: '32px 28px', textAlign: 'center',
              borderRight: i < 3 ? '1px solid rgba(184,196,122,0.1)' : 'none',
            }}>
              <p style={{ fontFamily: 'var(--ff-display)', fontSize: 38, color: 'var(--olive-pale)', marginBottom: 6 }}>{stat.value}</p>
              <p style={{ fontFamily: 'var(--ff-body)', fontSize: 13, color: 'rgba(247,243,236,0.45)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
