const CATS = [
  { e:'🤖', label:'AI & Technology',  n:'5,234', color:'#818cf8', pale:'rgba(129,140,248,0.10)', bdr:'rgba(129,140,248,0.28)' },
  { e:'💰', label:'Finance',          n:'1,872', color:'#34d399', pale:'rgba(52,211,153,0.10)',  bdr:'rgba(52,211,153,0.28)'  },
  { e:'📚', label:'Education',        n:'3,410', color:'#22d3ee', pale:'rgba(34,211,238,0.10)',  bdr:'rgba(34,211,238,0.28)'  },
  { e:'📢', label:'Marketing',        n:'2,140', color:'#fbbf24', pale:'rgba(251,191,36,0.10)',  bdr:'rgba(251,191,36,0.28)'  },
  { e:'❤️', label:'Healthcare',       n:'1,560', color:'#f87171', pale:'rgba(248,113,113,0.10)', bdr:'rgba(248,113,113,0.28)' },
  { e:'⚙️', label:'Engineering',      n:'4,200', color:'#38bdf8', pale:'rgba(56,189,248,0.10)',  bdr:'rgba(56,189,248,0.28)'  },
  { e:'📊', label:'Data & Analytics', n:'980',   color:'#c084fc', pale:'rgba(192,132,252,0.10)', bdr:'rgba(192,132,252,0.28)' },
  { e:'🌐', label:'Operations',       n:'2,780', color:'#fb923c', pale:'rgba(251,146,60,0.10)',  bdr:'rgba(251,146,60,0.28)'  },
]

export default function CategorySection({ onSelect }) {
  const goToGenerator = (label) => {
    if (onSelect) onSelect(label)
    setTimeout(() => document.getElementById('generator')?.scrollIntoView({ behavior:'smooth', block:'start' }), 100)
  }

  return (
    <section id="categories" style={{
      padding: '72px 28px',
      background: 'var(--bg0)',
      borderTop: '1px solid var(--b1)',
    }}>
      <div style={{ maxWidth: 1360, margin: '0 auto' }}>

        {/* Heading */}
        <div style={{ display:'flex', alignItems:'flex-end', justifyContent:'space-between', marginBottom: 36 }}>
          <div>
            <div style={{
              display: 'inline-block', padding: '5px 14px', borderRadius: 'var(--rr)',
              background: 'var(--p-pale)', border: '1px solid var(--p-bdr)',
              fontSize: 11, fontWeight: 700, color: 'var(--p-lt)', letterSpacing: '0.8px', marginBottom: 14,
            }}>BROWSE BY CATEGORY</div>
            <h2 style={{ fontSize: 32, fontWeight: 800, color: 'var(--w1)', letterSpacing: '-0.5px' }}>
              What role are you{' '}
              <span style={{
                background: 'linear-gradient(125deg,#a5b4fc,#22d3ee)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}>hiring for?</span>
            </h2>
            <p style={{ color: 'var(--w4)', fontSize: 14, marginTop: 8, fontWeight: 400 }}>
              Click any category it auto-fills the generator below
            </p>
          </div>
          <div style={{
            padding: '8px 18px', borderRadius: 'var(--rr)',
            background: 'var(--bg3)', border: '1px solid var(--b2)',
            fontSize: 12, color: 'var(--w3)', fontWeight: 500,
          }}>{CATS.length} categories</div>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>
          {CATS.map((c, i) => (
            <button key={i} onClick={() => goToGenerator(c.label)}
              className={`fu d${Math.min(i+1,6)}`}
              style={{
                padding: '24px 22px', borderRadius: 'var(--r5)',
                background: 'var(--bg2)', border: '1px solid var(--b1)',
                cursor: 'pointer', textAlign: 'left',
                display: 'flex', flexDirection: 'column', gap: 16,
                transition: 'var(--t)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = c.pale
                e.currentTarget.style.borderColor = c.bdr
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 14px 36px rgba(0,0,0,0.35)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--bg2)'
                e.currentTarget.style.borderColor = 'var(--b1)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{
                width: 50, height: 50, borderRadius: 'var(--r3)', fontSize: 24,
                background: c.pale, border: `1px solid ${c.bdr}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{c.e}</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--w1)', marginBottom: 5 }}>{c.label}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: c.color }}>{c.n} roles available</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
