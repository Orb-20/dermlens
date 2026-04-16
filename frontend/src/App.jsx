import { Toaster } from 'react-hot-toast'
import useStore from './store/useStore'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import UploadZone from './components/UploadZone'
import HowItWorks from './components/HowItWorks'
import LoadingScreen from './components/LoadingScreen'
import ResultsPage from './components/ResultsPage'

export default function App() {
  const { phase } = useStore()

  return (
    <>
      {/* Film grain overlay */}
      <div className="grain-overlay" />

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            fontFamily: 'var(--ff-body)',
            background: 'var(--cream)',
            color: 'var(--text-dark)',
            border: '1px solid var(--beige)',
            borderRadius: 14,
            boxShadow: 'var(--shadow-md)',
            fontSize: 14,
          },
        }}
      />

      {phase !== 'result' && <Navbar />}

      {phase === 'loading' && <LoadingScreen />}

      {phase === 'result' ? (
        <>
          <Navbar />
          <div style={{ paddingTop: 64 }}>
            <ResultsPage />
          </div>
        </>
      ) : (
        <main>
          <Hero />
          <UploadZone />
          <HowItWorks />
          <Footer />
        </main>
      )}
    </>
  )
}

function Footer() {
  return (
    <footer style={{
      padding: '48px 5vw',
      background: 'var(--cream-warm)',
      borderTop: '1px solid var(--beige)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 16,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 28, height: 28, borderRadius: 8,
          background: 'var(--olive)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
        </div>
        <span style={{ fontFamily: 'var(--ff-display)', fontSize: 18, color: 'var(--text-dark)' }}>DermLens</span>
      </div>

      <p style={{ fontFamily: 'var(--ff-body)', fontSize: 13, color: 'var(--text-light)', maxWidth: 480, lineHeight: 1.6, textAlign: 'center' }}>
        Not a medical device. For educational awareness only. Consult a qualified dermatologist for any skin health concerns.
      </p>

      <p style={{ fontFamily: 'var(--ff-body)', fontSize: 13, color: 'var(--text-light)' }}>
        © {new Date().getFullYear()} DermLens
      </p>
    </footer>
  )
}
