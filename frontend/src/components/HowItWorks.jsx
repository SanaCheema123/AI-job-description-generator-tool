const STEPS = [
  { n:'01', icon:'⚙️', title:'Configure Your Role', desc:'Enter the job title, industry, experience level, work mode, salary and tone. Use quick-select chips for popular roles.' },
  { n:'02', icon:'✦',  title:'AI Generates in Seconds', desc:'Groq\'s llama-3.3-70b processes your inputs and returns a complete, structured job description tailored to AIVONEX standards.' },
  { n:'03', icon:'📋', title:'Review All 6 Sections', desc:'Browse Overview, Skills, Responsibilities, Qualifications, Screening Questions, and Benefits — each in a clean tab view.' },
  { n:'04', icon:'📤', title:'Copy or Export', desc:'Copy any individual section with one click, or export the complete JD as a formatted .txt file ready for posting.' },
]

export default function HowItWorks() {
  return (
    <section id="howitworks" style={{
      padding: '72px 28px',
      borderTop: '1px solid var(--b1)',
      background: 'var(--bg1)',
    }}>
      <div style={{ maxWidth: 1360, margin: '0 auto' }}>

        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <div style={{
            display: 'inline-block', padding: '5px 14px', borderRadius: 'var(--rr)',
            background: 'var(--p-pale)', border: '1px solid var(--p-bdr)',
            fontSize: 11, fontWeight: 700, color: 'var(--p-lt)', letterSpacing: '0.8px',
            marginBottom: 16,
          }}>HOW IT WORKS</div>
          <h2 style={{ fontSize: 34, fontWeight: 800, color: 'var(--w1)', letterSpacing: '-0.5px' }}>
            From  idea  to  JD  in{' '}
            <span style={{
              background: 'linear-gradient(125deg,#a5b4fc,#22d3ee)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>4 simple steps</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 18 }}>
          {STEPS.map((s, i) => (
            <div key={i} className={`fu d${i+1}`} style={{
              background: 'var(--bg2)', border: '1px solid var(--b1)',
              borderRadius: 'var(--r5)', padding: '28px 24px',
              transition: 'var(--t)',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--p-bdr)'; e.currentTarget.style.background='var(--bg3)'; e.currentTarget.style.transform='translateY(-3px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--b1)'; e.currentTarget.style.background='var(--bg2)'; e.currentTarget.style.transform='translateY(0)' }}
            >
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22,
              }}>
                <div style={{
                  width: 46, height: 46, borderRadius: 'var(--r3)',
                  background: 'var(--p-pale)', border: '1px solid var(--p-bdr)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22,
                }}>{s.icon}</div>
                <span style={{ fontSize: 28, fontWeight: 800, color: 'var(--bg5)', letterSpacing: '-1px' }}>{s.n}</span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--w1)', marginBottom: 10 }}>{s.title}</div>
              <div style={{ fontSize: 13, color: 'var(--w3)', lineHeight: 1.75 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
