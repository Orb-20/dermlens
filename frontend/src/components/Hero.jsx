import Scene3D from './Scene3D'
import useStore from '../store/useStore'

const BADGES = ['YOLOv8 Detection','EfficientNet-B3','MediaPipe Mesh','Claude AI Routine']

export default function Hero() {
  const { setFile, phase } = useStore()

  const handleTryNow = () => {
    document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, var(--cream) 0%, var(--cream-warm) 50%, var(--beige) 100%)',
    }}>
      {/* 3D canvas — fills hero */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.85 }}>
        <Scene3D style={{ width: '100%', height: '100%' }} />
      </div>

      {/* Decorative botanical circles */}
      <div style={{
        position: 'absolute', right: '-8vw', top: '10%',
        width: '55vw', height: '55vw', maxWidth: 700,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(107,122,60,0.10) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 1,
      }} />
      <div style={{
        position: 'absolute', left: '-5vw', bottom: '5%',
        width: '35vw', height: '35vw', maxWidth: 450,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,105,20,0.08) 0%, transparent 70%)',
        pointerEvents: 'none', zIndex: 1,
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2,
        maxWidth: 1100, margin: '0 auto', padding: '0 5vw',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '4rem', alignItems: 'center',
      }}>
        {/* Left — text */}
        <div>
          {/* Pill badge */}
          <div className="anim-fade-up" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(107,122,60,0.12)',
            border: '1px solid rgba(107,122,60,0.3)',
            padding: '6px 16px', borderRadius: 99,
            marginBottom: 28,
          }}>
            <span style={{
              width: 8, height: 8, borderRadius: '50%',
              background: 'var(--olive)', display: 'inline-block',
              animation: 'pulse-glow 2s ease-in-out infinite',
            }} />
            <span style={{ fontFamily: 'var(--ff-body)', fontSize: 13, fontWeight: 500, color: 'var(--olive-dark)', letterSpacing: '0.06em' }}>
              AI-Powered Skin Analysis
            </span>
          </div>

          {/* Main headline */}
          <h1 className="anim-fade-up delay-100" style={{
            fontFamily: 'var(--ff-display)',
            fontSize: 'clamp(3rem, 6vw, 5.5rem)',
            fontWeight: 400,
            lineHeight: 1.05,
            color: 'var(--text-dark)',
            marginBottom: 12,
            letterSpacing: '-0.01em',
          }}>
            Know your<br />
            <em style={{ color: 'var(--olive)', fontStyle: 'italic' }}>skin</em> deeply.
          </h1>

          <p className="anim-fade-up delay-200" style={{
            fontFamily: 'var(--ff-body)',
            fontSize: 'clamp(1rem, 1.4vw, 1.2rem)',
            fontWeight: 300,
            color: 'var(--text-mid)',
            lineHeight: 1.7,
            maxWidth: 440,
            marginBottom: 36,
          }}>
            Upload a selfie and receive a dermatologist-grade visual skin health report in under 10 seconds — no appointments, no cost.
          </p>

          {/* CTA buttons */}
          <div className="anim-fade-up delay-300" style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 48 }}>
            <button onClick={handleTryNow} style={{
              fontFamily: 'var(--ff-body)',
              fontSize: 15, fontWeight: 500,
              padding: '14px 36px',
              background: 'var(--olive)',
              color: 'var(--white)',
              border: 'none', borderRadius: 99,
              cursor: 'pointer',
              boxShadow: 'var(--shadow-olive)',
              transition: 'all 0.25s cubic-bezier(.22,1,.36,1)',
            }}
              onMouseEnter={e => { e.target.style.background = 'var(--olive-dark)'; e.target.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.target.style.background = 'var(--olive)'; e.target.style.transform = 'translateY(0)' }}
            >
              Analyze my skin →
            </button>
            <button style={{
              fontFamily: 'var(--ff-body)',
              fontSize: 15, fontWeight: 400,
              padding: '14px 32px',
              background: 'transparent',
              color: 'var(--text-mid)',
              border: '1.5px solid var(--beige-dark)',
              borderRadius: 99, cursor: 'pointer',
              transition: 'all 0.25s ease',
            }}
              onMouseEnter={e => { e.target.style.borderColor = 'var(--olive-light)'; e.target.style.color = 'var(--olive)' }}
              onMouseLeave={e => { e.target.style.borderColor = 'var(--beige-dark)'; e.target.style.color = 'var(--text-mid)' }}
            >
              Learn more
            </button>
          </div>

          {/* Tech stack badges */}
          <div className="anim-fade-up delay-400" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {BADGES.map((b, i) => (
              <span key={b} style={{
                fontFamily: 'var(--ff-body)', fontSize: 11, fontWeight: 500,
                padding: '4px 12px',
                background: 'rgba(212,196,165,0.5)',
                border: '1px solid var(--beige)',
                color: 'var(--text-mid)',
                borderRadius: 99, letterSpacing: '0.04em',
              }}>{b}</span>
            ))}
          </div>
        </div>

        {/* Right — floating card stack */}
        <div className="anim-scale-in delay-300" style={{ position: 'relative', height: 500 }}>
          {/* Blurred blob behind */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 320, height: 320,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(107,122,60,0.18) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }} />

          {/* Stats card 1 */}
          <div className="anim-float" style={{
            position: 'absolute', top: '5%', right: '8%',
            background: 'rgba(247,243,236,0.92)',
            backdropFilter: 'blur(20px)',
            border: '1px solid var(--beige)',
            borderRadius: 20, padding: '20px 24px',
            boxShadow: 'var(--shadow-md)',
            minWidth: 180,
          }}>
            <p style={{ fontFamily: 'var(--ff-body)', fontSize: 12, color: 'var(--text-light)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.08em' }}>IGA Severity</p>
            <p style={{ fontFamily: 'var(--ff-display)', fontSize: 28, color: 'var(--olive)' }}>Moderate</p>
            <p style={{ fontFamily: 'var(--ff-body)', fontSize: 12, color: 'var(--text-light)', marginTop: 4 }}>77% confidence</p>
            <div style={{ display: 'flex', gap: 4, marginTop: 10 }}>
              {['Clear','Mild','Mod','Severe'].map((l,i) => (
                <span key={l} style={{
                  flex: 1, height: 4, borderRadius: 99,
                  background: i <= 2 ? 'var(--olive)' : 'var(--beige)',
                }} />
              ))}
            </div>
          </div>

          {/* Stats card 2 */}
          <div className="anim-float-slow" style={{
            position: 'absolute', bottom: '12%', left: '2%',
            background: 'rgba(247,243,236,0.92)',
            backdropFilter: 'blur(20px)',
            border: '1px solid var(--beige)',
            borderRadius: 20, padding: '18px 22px',
            boxShadow: 'var(--shadow-md)',
          }}>
            <p style={{ fontFamily: 'var(--ff-body)', fontSize: 12, color: 'var(--text-light)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Lesion Count</p>
            <div style={{ display: 'flex', gap: 14 }}>
              {[['🟢','5','Comedonal'],['🔴','7','Inflammatory']].map(([e,n,l]) => (
                <div key={l}>
                  <p style={{ fontFamily: 'var(--ff-display)', fontSize: 24, color: 'var(--text-dark)' }}>{e} {n}</p>
                  <p style={{ fontFamily: 'var(--ff-body)', fontSize: 11, color: 'var(--text-light)' }}>{l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Zone card */}
          <div style={{
            position: 'absolute', top: '35%', left: '12%',
            background: 'rgba(107,122,60,0.9)',
            backdropFilter: 'blur(20px)',
            borderRadius: 16, padding: '16px 20px',
            boxShadow: 'var(--shadow-olive)',
            animation: 'float 7s ease-in-out infinite',
            animationDelay: '1.5s',
          }}>
            <p style={{ fontFamily: 'var(--ff-body)', fontSize: 11, color: 'rgba(247,243,236,0.7)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Zones Mapped</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 16px' }}>
              {['Forehead','L. Cheek','R. Cheek','Chin'].map(z => (
                <p key={z} style={{ fontFamily: 'var(--ff-body)', fontSize: 12, color: 'var(--cream)', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--olive-pale)', display: 'inline-block' }} />
                  {z}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        opacity: 0.5, zIndex: 2,
        animation: 'fadeIn 1s 1.5s both',
      }}>
        <span style={{ fontFamily: 'var(--ff-body)', fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--text-mid)' }}>Scroll</span>
        <div style={{
          width: 1, height: 48,
          background: 'linear-gradient(to bottom, var(--text-mid), transparent)',
          animation: 'scaleIn 1s 2s both',
        }} />
      </div>
    </section>
  )
}
