import { useState, useEffect } from 'react'
import useStore from '../store/useStore'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const { phase, reset } = useStore()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      padding: '0 5vw',
      height: 64,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(247,243,236,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--beige)' : '1px solid transparent',
      transition: 'all 0.4s cubic-bezier(.22,1,.36,1)',
    }}>
      {/* Logo */}
      <button onClick={reset} style={{
        display: 'flex', alignItems: 'center', gap: 10,
        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
      }}>
        <div style={{
          width: 34, height: 34, borderRadius: 10,
          background: 'var(--olive)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
        </div>
        <span style={{
          fontFamily: 'var(--ff-display)', fontSize: 22, fontWeight: 400,
          color: 'var(--text-dark)',
          letterSpacing: '-0.01em',
        }}>DermLens</span>
      </button>

      {/* Nav items */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
        {['About','Research','Privacy'].map(item => (
          <a key={item} href="#" style={{
            fontFamily: 'var(--ff-body)', fontSize: 14, fontWeight: 400,
            color: 'var(--text-mid)', textDecoration: 'none',
            transition: 'color 0.2s ease',
          }}
            onMouseEnter={e => e.target.style.color = 'var(--olive)'}
            onMouseLeave={e => e.target.style.color = 'var(--text-mid)'}
          >{item}</a>
        ))}
        {phase !== 'home' && phase !== 'result' && (
          <button onClick={reset} style={{
            fontFamily: 'var(--ff-body)', fontSize: 13, fontWeight: 500,
            padding: '8px 20px',
            background: 'var(--olive)', color: 'var(--white)',
            border: 'none', borderRadius: 99, cursor: 'pointer',
            boxShadow: 'var(--shadow-olive)',
            transition: 'all 0.2s ease',
          }}>Start Over</button>
        )}
      </div>
    </nav>
  )
}
