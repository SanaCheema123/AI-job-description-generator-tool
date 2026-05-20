import logo from '../assets/logo.png'

const NAV = [
  { label: 'Home',         id: 'home'      },
  { label: 'Generator',    id: 'generator' },
  { label: 'Categories',   id: 'categories'},
  { label: 'How It Works', id: 'howitworks'},
]

export default function Header() {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header style={{
      background: 'rgba(6,7,16,0.96)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--b1)',
      position: 'sticky', top: 0, zIndex: 300,
      height: 62,
    }}>
      <div style={{
        maxWidth: 1360, margin: '0 auto', padding: '0 28px',
        height: '100%', display: 'flex', alignItems: 'center', gap: 36,
      }}>

        {/* Logo */}
        <button onClick={() => scrollTo('home')} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 9, overflow: 'hidden',
            background: '#0d0e20', border: '1.5px solid var(--p-bdr)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 14px var(--p-glow)',
          }}>
            <img src={logo} alt="AIVONEX" style={{ width: 32, height: 32, objectFit: 'contain' }} />
          </div>
          <span style={{ fontSize: 17, fontWeight: 800, color: 'var(--w1)', letterSpacing: '0.4px' }}>
            AIVONEX
          </span>
        </button>

        {/* Nav links */}
        <nav style={{ display: 'flex', gap: 2, flex: 1 }}>
          {NAV.map(n => (
            <button key={n.id} onClick={() => scrollTo(n.id)} style={{
              padding: '7px 18px', borderRadius: 'var(--rr)',
              background: 'transparent', border: '1px solid transparent',
              color: 'var(--w3)', fontSize: 14, fontWeight: 500,
              fontFamily: 'var(--f)', cursor: 'pointer', transition: 'var(--t)',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.color = 'var(--w1)'
                e.currentTarget.style.background = 'var(--p-pale)'
                e.currentTarget.style.borderColor = 'var(--p-bdr)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = 'var(--w3)'
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.borderColor = 'transparent'
              }}
            >{n.label}</button>
          ))}
        </nav>

        {/* Live badge */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 7,
          padding: '6px 16px', borderRadius: 'var(--rr)',
          background: 'var(--green-pale)', border: '1px solid var(--green-bdr)',
          fontSize: 12, fontWeight: 700, color: 'var(--green)', flexShrink: 0,
        }}>
          <span style={{
            width: 7, height: 7, borderRadius: '50%',
            background: 'var(--green)', display: 'inline-block',
            animation: 'blink 2s infinite',
          }} />
          Groq AI · Live
        </div>
      </div>
    </header>
  )
}
