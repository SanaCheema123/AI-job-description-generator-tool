const STATS = [
  { num: '12,000+', lbl: 'JDs Generated'   },
  { num: '98%',     lbl: 'Accuracy Rate'   },
  { num: '50+',     lbl: 'Job Categories'  },
  { num: '< 10s',   lbl: 'Per Generation'  },
]

export default function HeroSection() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <section id="home" style={{
      padding: '84px 28px 68px',
      background: 'linear-gradient(180deg, #0a0b1e 0%, var(--bg0) 100%)',
      borderBottom: '1px solid var(--b1)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* bg glows */}
      <div style={{ position:'absolute',top:-180,right:-60,width:580,height:580,borderRadius:'50%',background:'radial-gradient(circle,rgba(99,102,241,0.09) 0%,transparent 65%)',pointerEvents:'none' }} />
      <div style={{ position:'absolute',bottom:-100,left:-80,width:420,height:420,borderRadius:'50%',background:'radial-gradient(circle,rgba(34,211,238,0.05) 0%,transparent 65%)',pointerEvents:'none' }} />

      <div style={{ maxWidth: 1360, margin: '0 auto' }}>

        {/* Top badge */}
        <div className="fu" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 30,
          padding: '6px 16px', borderRadius: 'var(--rr)',
          background: 'var(--p-pale)', border: '1px solid var(--p-bdr)',
        }}>
          <span style={{ width:7,height:7,borderRadius:'50%',background:'var(--c)',display:'inline-block',animation:'blink 2s infinite' }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--c)', letterSpacing: '0.5px' }}>
            Powered by AIVONEX
          </span>
        </div>

        {/* Headline */}
        <div className="fu d1" style={{ marginBottom: 22 }}>
          <h1 style={{
            fontSize: 'clamp(40px,5.5vw,68px)', fontWeight: 800,
            lineHeight: 1.07, letterSpacing: '-2px', color: 'var(--w1)',
          }}>
            Generate Complete<br />
            <span style={{
              background: 'linear-gradient(125deg, #a5b4fc 10%, #22d3ee 90%)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>Job Descriptions</span>
            <br />with AI Instantly
          </h1>
        </div>

        <p className="fu d2" style={{
          fontSize: 18, color: 'var(--w3)', fontWeight: 400,
          lineHeight: 1.85, maxWidth: 530, marginBottom: 44,
        }}>
          Create complete, professional JDs with tailored skills, responsibilities,
          qualifications and smart screening questions in under 10 seconds.
        </p>

        {/* CTA row */}
        <div className="fu d3" style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 72 }}>
          <button onClick={() => go('generator')} style={{
            padding: '14px 34px', borderRadius: 'var(--r4)', border: 'none',
            background: 'linear-gradient(135deg, #6366f1, #4f46e5)',
            color: '#fff', fontSize: 15, fontWeight: 700,
            fontFamily: 'var(--f)', cursor: 'pointer',
            boxShadow: '0 4px 26px rgba(99,102,241,0.45)',
            transition: 'var(--t)',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='0 8px 36px rgba(99,102,241,0.55)' }}
            onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 26px rgba(99,102,241,0.45)' }}
          >✦ Start Generating Free</button>

          <button onClick={() => go('categories')} style={{
            padding: '13px 28px', borderRadius: 'var(--r4)',
            border: '1px solid var(--b2)', background: 'transparent',
            color: 'var(--w2)', fontSize: 14, fontWeight: 500,
            fontFamily: 'var(--f)', cursor: 'pointer', transition: 'var(--t)',
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='var(--p-bdr)'; e.currentTarget.style.color='var(--p-lt)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--b2)'; e.currentTarget.style.color='var(--w2)' }}
          >Browse Categories →</button>
        </div>

        {/* Stats */}
        <div className="fu d4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
          {STATS.map((s, i) => (
            <div key={i} style={{
              background: 'var(--bg3)', border: '1px solid var(--b1)',
              borderRadius: 'var(--r4)', padding: '20px 22px', cursor: 'default',
              transition: 'var(--t)',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--p-bdr)'; e.currentTarget.style.background='var(--bg4)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--b1)'; e.currentTarget.style.background='var(--bg3)' }}
            >
              <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--w1)', letterSpacing: '-1px', marginBottom: 4 }}>{s.num}</div>
              <div style={{ fontSize: 13, color: 'var(--w3)', fontWeight: 500 }}>{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
