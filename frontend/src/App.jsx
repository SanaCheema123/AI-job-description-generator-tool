import { useState, useRef } from 'react'
import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import CategorySection from './components/CategorySection.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import FormPanel from './components/FormPanel.jsx'
import ResultPanel from './components/ResultPanel.jsx'

export default function App() {
  const [result,   setResult]   = useState(null)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)
  const [formMeta, setFormMeta] = useState(null)
  const [prefill,  setPrefill]  = useState('')

  const handleGenerate = async (data) => {
    setLoading(true)
    setError(null)
    setResult(null)
    setFormMeta(data)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: `Server error ${res.status}` }))
        throw new Error(err.detail || `Error ${res.status}`)
      }
      setResult(await res.json())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCategorySelect = (label) => {
    setPrefill(label)
    setTimeout(() => document.getElementById('generator')?.scrollIntoView({ behavior:'smooth', block:'start' }), 100)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg0)' }}>

      {/* background grid */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        backgroundImage: `
          linear-gradient(rgba(99,102,241,0.028) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99,102,241,0.028) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }} />
      <div style={{ position:'fixed',top:-160,left:'50%',transform:'translateX(-50%)',width:800,height:500,pointerEvents:'none',zIndex:0,background:'radial-gradient(ellipse,rgba(99,102,241,0.07) 0%,transparent 65%)' }} />

      <div style={{ position: 'relative', zIndex: 1 }}>

        {/* ── Header ── */}
        <Header />

        {/* ── Hero ── */}
        <HeroSection />

        {/* ── Categories FIRST ── */}
        <CategorySection onSelect={handleCategorySelect} />

        {/* ── Generator Workspace ── */}
        <section id="generator" style={{
          padding: '64px 28px 80px',
          background: 'var(--bg1)',
          borderTop: '1px solid var(--b1)',
        }}>
          <div style={{ maxWidth: 1360, margin: '0 auto' }}>

            {/* Section label */}
            <div style={{ display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:32 }}>
              <div>
                <div style={{
                  display:'inline-block',padding:'5px 14px',borderRadius:'var(--rr)',
                  background:'var(--p-pale)',border:'1px solid var(--p-bdr)',
                  fontSize:11,fontWeight:700,color:'var(--p-lt)',letterSpacing:'0.8px',marginBottom:12,
                }}>AI GENERATOR</div>
                <h2 style={{ fontSize:30,fontWeight:800,color:'var(--w1)',letterSpacing:'-0.5px' }}>
                  Create Your Job Description
                </h2>
                <p style={{ color:'var(--w4)',fontSize:14,marginTop:6 }}>
                  Configure on the left · Complete JD appears on the right
                </p>
              </div>
              {result && (
                <div style={{
                  display:'flex',alignItems:'center',gap:8,
                  padding:'8px 18px',borderRadius:'var(--rr)',
                  background:'var(--green-pale)',border:'1px solid var(--green-bdr)',
                  fontSize:13,fontWeight:700,color:'var(--green)',
                }}>
                  <span style={{ width:8,height:8,borderRadius:'50%',background:'var(--green)',display:'inline-block' }} />
                  Ready: {formMeta?.job_title}
                </div>
              )}
            </div>

            {/* Workspace */}
            <div style={{ display:'flex',gap:22,alignItems:'flex-start' }}>
              <FormPanel
                onGenerate={handleGenerate}
                loading={loading}
                prefillIndustry={prefill}
              />
              <div style={{ flex:1 }}>
                <ResultPanel
                  result={result}
                  loading={loading}
                  error={error}
                  jobTitle={formMeta?.job_title}
                  meta={formMeta}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── How It Works ── */}
        <HowItWorks />

        {/* ── Footer ── */}
        <footer style={{ borderTop:'1px solid var(--b1)',padding:'24px 28px',background:'var(--bg0)' }}>
          <div style={{ maxWidth:1360,margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between' }}>
            <div style={{ display:'flex',alignItems:'center',gap:10 }}>
              <span style={{ fontSize:16,fontWeight:800,color:'var(--w2)' }}>AIVONEX</span>
              <span style={{ fontSize:12,color:'var(--w4)' }}>SMC-PVT LTD · Bahawalpur, Pakistan</span>
            </div>
            <span style={{ fontSize:12,color:'var(--w4)' }}>AI Job Description Generator · Powered by Groq · © 2025</span>
            <div style={{ padding:'5px 13px',borderRadius:'var(--rr)',background:'var(--p-pale)',border:'1px solid var(--p-bdr)',fontSize:11,fontWeight:700,color:'var(--p-lt)' }}>
              v3.0
            </div>
          </div>
        </footer>

      </div>
    </div>
  )
}
