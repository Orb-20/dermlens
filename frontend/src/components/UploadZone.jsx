import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import axios from 'axios'
import toast from 'react-hot-toast'
import useStore from '../store/useStore'

const TIPS = [
  { icon: '☀️', text: 'Natural front-facing light' },
  { icon: '🚫', text: 'No filters or heavy makeup' },
  { icon: '📐', text: 'Face camera directly' },
  { icon: '📸', text: '720p or higher resolution' },
]

export default function UploadZone() {
  const { file, previewUrl, setFile, setAnalyzing, setResult, setError, phase } = useStore()
  const [progress, setProgress] = useState(0)
  const [hover, setHover] = useState(false)

  const onDrop = useCallback((accepted) => {
    if (accepted[0]) setFile(accepted[0])
  }, [setFile])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/jpeg': [], 'image/png': [], 'image/webp': [] },
    maxFiles: 1,
    disabled: phase === 'loading',
  })

  const handleAnalyze = async () => {
    if (!file) return
    setAnalyzing(true)
    setProgress(0)

    const toastId = toast.loading('Analyzing your skin…')
    const form    = new FormData()
    form.append('file', file)

    try {
      const { data } = await axios.post('/api/analyze', form, {
        onUploadProgress: (e) => setProgress(Math.round(e.loaded / e.total * 40)),
      })
      setProgress(100)
      setResult(data)
      toast.success('Analysis complete!', { id: toastId })
    } catch (err) {
      const msg = err?.response?.data?.error || 'Analysis failed. Please try again.'
      setError(msg)
      toast.error(msg, { id: toastId })
    }
  }

  return (
    <section id="upload-section" style={{
      padding: '100px 5vw',
      background: 'linear-gradient(180deg, var(--cream-warm) 0%, var(--cream) 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative background elements */}
      <div style={{
        position: 'absolute', top: -60, right: -60,
        width: 300, height: 300, borderRadius: '50%',
        border: '1px solid rgba(107,122,60,0.15)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: -20, right: -20,
        width: 180, height: 180, borderRadius: '50%',
        border: '1px solid rgba(107,122,60,0.1)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        {/* Section header */}
        <div className="anim-fade-up" style={{ textAlign: 'center', marginBottom: 56 }}>
          <p style={{
            fontFamily: 'var(--ff-body)', fontSize: 12, fontWeight: 500,
            color: 'var(--olive)', textTransform: 'uppercase', letterSpacing: '0.14em',
            marginBottom: 12,
          }}>Step 1 of 1</p>
          <h2 style={{
            fontFamily: 'var(--ff-display)',
            fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
            fontWeight: 400, color: 'var(--text-dark)',
            lineHeight: 1.1, marginBottom: 16,
          }}>
            Upload your <em style={{ color: 'var(--olive)', fontStyle: 'italic' }}>selfie</em>
          </h2>
          <p style={{ fontFamily: 'var(--ff-body)', color: 'var(--text-light)', fontSize: 16, maxWidth: 420, margin: '0 auto' }}>
            For best results use a front-facing photo in natural daylight with no filter applied.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem', alignItems: 'start' }}>
          {/* Left — dropzone */}
          <div className="anim-fade-up delay-200">
            <div
              {...getRootProps()}
              onMouseEnter={() => setHover(true)}
              onMouseLeave={() => setHover(false)}
              style={{
                position: 'relative',
                border: `2px dashed ${isDragActive ? 'var(--olive)' : hover ? 'var(--olive-light)' : 'var(--beige-dark)'}`,
                borderRadius: 24,
                background: isDragActive
                  ? 'rgba(107,122,60,0.06)'
                  : hover ? 'rgba(107,122,60,0.03)' : 'rgba(247,243,236,0.8)',
                backdropFilter: 'blur(10px)',
                padding: previewUrl ? 8 : '48px 32px',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(.22,1,.36,1)',
                overflow: 'hidden',
                minHeight: 300,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <input {...getInputProps()} />

              {previewUrl ? (
                <div style={{ width: '100%' }}>
                  <img
                    src={previewUrl} alt="Preview"
                    style={{
                      width: '100%', borderRadius: 18,
                      maxHeight: 340, objectFit: 'cover',
                      display: 'block',
                      boxShadow: 'var(--shadow-md)',
                    }}
                  />
                  <div style={{
                    position: 'absolute', inset: 8, borderRadius: 18,
                    background: `rgba(0,0,0,${hover ? 0.35 : 0})`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'background 0.3s ease',
                    pointerEvents: 'none',
                  }}>
                    {hover && (
                      <p style={{ fontFamily: 'var(--ff-body)', color: 'white', fontSize: 14, fontWeight: 500 }}>
                        Click to change photo
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div style={{ textAlign: 'center' }}>
                  {/* Animated upload icon */}
                  <div style={{
                    width: 80, height: 80, borderRadius: '50%',
                    background: 'var(--beige)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 20px',
                    transition: 'transform 0.3s ease',
                    transform: hover ? 'scale(1.08)' : 'scale(1)',
                    boxShadow: hover ? 'var(--shadow-olive)' : 'var(--shadow-sm)',
                  }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--olive)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="17 8 12 3 7 8"/>
                      <line x1="12" y1="3" x2="12" y2="15"/>
                    </svg>
                  </div>
                  <p style={{ fontFamily: 'var(--ff-heading)', fontSize: 22, fontWeight: 500, color: 'var(--text-dark)', marginBottom: 8 }}>
                    {isDragActive ? 'Drop your photo here' : 'Drag & drop your selfie'}
                  </p>
                  <p style={{ fontFamily: 'var(--ff-body)', fontSize: 14, color: 'var(--text-light)' }}>
                    or click to browse files
                  </p>
                  <p style={{ fontFamily: 'var(--ff-body)', fontSize: 12, color: 'var(--beige-dark)', marginTop: 12 }}>
                    JPEG · PNG · WebP · up to 10MB
                  </p>
                </div>
              )}
            </div>

            {/* Action buttons */}
            {previewUrl && (
              <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
                <button
                  onClick={(e) => { e.stopPropagation(); useStore.getState().reset() }}
                  style={{
                    fontFamily: 'var(--ff-body)', fontSize: 14, fontWeight: 400,
                    padding: '11px 20px',
                    background: 'transparent',
                    color: 'var(--text-light)',
                    border: '1.5px solid var(--beige-dark)',
                    borderRadius: 99, cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => e.target.style.borderColor = 'var(--olive-light)'}
                  onMouseLeave={e => e.target.style.borderColor = 'var(--beige-dark)'}
                >
                  ← Retake
                </button>
                <button
                  onClick={handleAnalyze}
                  disabled={phase === 'loading'}
                  style={{
                    flex: 1, fontFamily: 'var(--ff-body)', fontSize: 15, fontWeight: 500,
                    padding: '12px 28px',
                    background: 'var(--olive)',
                    color: 'var(--white)',
                    border: 'none', borderRadius: 99,
                    cursor: phase === 'loading' ? 'not-allowed' : 'pointer',
                    opacity: phase === 'loading' ? 0.7 : 1,
                    boxShadow: 'var(--shadow-olive)',
                    transition: 'all 0.25s cubic-bezier(.22,1,.36,1)',
                  }}
                  onMouseEnter={e => { if (phase !== 'loading') { e.target.style.transform = 'translateY(-2px)'; e.target.style.background = 'var(--olive-dark)' }}}
                  onMouseLeave={e => { e.target.style.transform = 'translateY(0)'; e.target.style.background = 'var(--olive)' }}
                >
                  {phase === 'loading' ? 'Analyzing…' : 'Analyze My Skin →'}
                </button>
              </div>
            )}
          </div>

          {/* Right — tips */}
          <div className="anim-fade-up delay-300">
            <div style={{
              background: 'rgba(247,243,236,0.7)',
              backdropFilter: 'blur(12px)',
              border: '1px solid var(--beige)',
              borderRadius: 24, padding: '32px',
              boxShadow: 'var(--shadow-sm)',
            }}>
              <p style={{ fontFamily: 'var(--ff-heading)', fontSize: 20, fontWeight: 500, color: 'var(--text-dark)', marginBottom: 24 }}>
                For best results
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {TIPS.map((tip, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      background: 'var(--beige)', flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 20,
                    }}>{tip.icon}</div>
                    <p style={{ fontFamily: 'var(--ff-body)', fontSize: 15, color: 'var(--text-mid)' }}>{tip.text}</p>
                  </div>
                ))}
              </div>

              {/* Sample image picker */}
              <div style={{ marginTop: 32, paddingTop: 28, borderTop: '1px solid var(--beige)' }}>
                <p style={{ fontFamily: 'var(--ff-body)', fontSize: 13, color: 'var(--text-light)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Or try a sample image
                </p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {[1,2,3,4,5].map((n) => (
                    <button
                      key={n}
                      onClick={async () => {
                        const resp = await fetch(`/sample-images/o${n}.jpg`)
                        const blob = await resp.blob()
                        const f = new File([blob], `o${n}.jpg`, { type: 'image/jpeg' })
                        setFile(f)
                      }}
                      style={{
                        fontFamily: 'var(--ff-body)', fontSize: 12, fontWeight: 500,
                        padding: '6px 14px',
                        background: 'var(--beige)',
                        border: '1px solid var(--beige-dark)',
                        color: 'var(--text-mid)',
                        borderRadius: 99, cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={e => { e.target.style.background = 'var(--olive)'; e.target.style.color = 'white'; e.target.style.borderColor = 'var(--olive)' }}
                      onMouseLeave={e => { e.target.style.background = 'var(--beige)'; e.target.style.color = 'var(--text-mid)'; e.target.style.borderColor = 'var(--beige-dark)' }}
                    >
                      Sample {n}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Privacy note */}
            <div style={{ marginTop: 16, display: 'flex', alignItems: 'flex-start', gap: 12, padding: '16px', background: 'rgba(107,122,60,0.06)', borderRadius: 14 }}>
              <span style={{ fontSize: 18 }}>🔒</span>
              <p style={{ fontFamily: 'var(--ff-body)', fontSize: 13, color: 'var(--text-light)', lineHeight: 1.6 }}>
                Your photo is processed locally and <strong style={{ color: 'var(--olive)' }}>never stored</strong> on our servers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
