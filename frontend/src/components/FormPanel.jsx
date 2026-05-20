import { useState } from 'react'

const QUICK = ['ML Engineer','Data Scientist','Frontend Dev','Product Manager','DevOps Engineer','UX Designer','Backend Engineer','Data Analyst']
const EXP   = ['Entry Level (0–2 yrs)','Mid Level (2–5 yrs)','Senior (5–8 yrs)','Lead / Principal (8+)','Executive / Director']
const TYPES = ['Full-time','Part-time','Contract','Freelance','Internship']
const MODES = ['On-site','Remote','Hybrid']
const TONES = [
  { id:'professional', title:'Professional', sub:'Polished & formal'    },
  { id:'friendly',     title:'Friendly',     sub:'Warm & approachable'  },
  { id:'startup',      title:'Startup',      sub:'Bold & energetic'     },
  { id:'formal',       title:'Formal',       sub:'Corporate standard'   },
]
const EMPTY = { job_title:'', industry:'', experience_level:'', employment_type:'', work_mode:'', salary_range:'', context:'', tone:'professional' }

export default function FormPanel({ onGenerate, loading, prefillIndustry }) {
  const [form, setForm] = useState({ ...EMPTY, industry: prefillIndustry || '' })
  const [focus, setFocus] = useState(null)

  // update if parent changes prefill
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const inp = (name) => ({
    style: {
      width: '100%', padding: '9px 12px',
      background: focus === name ? 'var(--bg2)' : 'var(--bg1)',
      border: `1.5px solid ${focus === name ? 'var(--p-bdr2)' : 'var(--b2)'}`,
      borderRadius: 'var(--r3)', color: 'var(--w1)',
      fontSize: 13, fontFamily: 'var(--f)', outline: 'none',
      transition: 'var(--t)',
      boxShadow: focus === name ? '0 0 0 3px var(--p-glow)' : 'none',
    },
    onFocus: () => setFocus(name),
    onBlur: () => setFocus(null),
  })

  const selStyle = {
    width: '100%', padding: '9px 12px',
    background: 'var(--bg1)', border: '1.5px solid var(--b2)',
    borderRadius: 'var(--r3)', color: 'var(--w1)',
    fontSize: 13, fontFamily: 'var(--f)', outline: 'none',
    cursor: 'pointer', appearance: 'none', transition: 'var(--t)',
  }

  const canGenerate = !loading && form.job_title.trim().length > 0

  return (
    <div style={{
      width: 295, flexShrink: 0,
      background: 'var(--bg2)', border: '1px solid var(--b1)',
      borderRadius: 'var(--r6)', overflow: 'hidden',
      boxShadow: '0 8px 48px rgba(0,0,0,0.45)',
      position: 'sticky', top: 76, height: 'fit-content',
    }}>

      {/* Header */}
      <div style={{
        padding: '18px 22px 14px', background: 'var(--bg3)',
        borderBottom: '1px solid var(--b1)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--w1)' }}>Configure Role</div>
          <div style={{ fontSize: 11, color: 'var(--w4)', marginTop: 2 }}>Fill details · click generate</div>
        </div>
        <button onClick={() => setForm(EMPTY)} style={{
          padding: '5px 12px', borderRadius: 'var(--r2)',
          border: '1px solid var(--b2)', background: 'transparent',
          color: 'var(--w3)', fontSize: 12, fontWeight: 600,
          fontFamily: 'var(--f)', cursor: 'pointer', transition: 'var(--t)',
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor='var(--red-bdr)'; e.currentTarget.style.color='var(--red)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor='var(--b2)'; e.currentTarget.style.color='var(--w3)' }}
        >↺ Reset</button>
      </div>

      {/* Form scroll area */}
      <div style={{
        padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 16,
        maxHeight: 'calc(100vh - 200px)', overflowY: 'auto',
      }}>

        {/* Job title */}
        <div>
          <Label text="Job Title" req />
          <input
            type="text" placeholder="e.g. Senior ML Engineer"
            value={form.job_title}
            onChange={e => set('job_title', e.target.value)}
            {...inp('title')}
          />
        </div>

        {/* Quick chips */}
        <div>
          <Label text="Quick Select" />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {QUICK.map(r => {
              const active = form.job_title === r
              return (
                <button key={r} onClick={() => set('job_title', r)} style={{
                  padding: '4px 10px', borderRadius: 'var(--rr)',
                  border: `1px solid ${active ? 'var(--p-bdr2)' : 'var(--b1)'}`,
                  background: active ? 'var(--p-pale)' : 'var(--bg3)',
                  color: active ? 'var(--p-lt)' : 'var(--w3)',
                  fontSize: 11, fontWeight: active ? 700 : 400,
                  fontFamily: 'var(--f)', cursor: 'pointer', transition: 'var(--t)',
                }}
                  onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor='var(--p-bdr)'; e.currentTarget.style.color='var(--w2)' }}}
                  onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor='var(--b1)'; e.currentTarget.style.color='var(--w3)' }}}
                >{r}</button>
              )
            })}
          </div>
        </div>

        <Hr />

        {/* Industry */}
        <div>
          <Label text="Industry / Department" />
          <input type="text" placeholder="e.g. AI & Technology, Finance"
            value={form.industry}
            onChange={e => set('industry', e.target.value)}
            {...inp('ind')} />
        </div>

        {/* Experience + Type */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div>
            <Label text="Experience" />
            <select value={form.experience_level} onChange={e => set('experience_level', e.target.value)} style={selStyle}>
              <option value="">Level</option>
              {EXP.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <Label text="Job Type" />
            <select value={form.employment_type} onChange={e => set('employment_type', e.target.value)} style={selStyle}>
              <option value="">Type</option>
              {TYPES.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
        </div>

        {/* Mode + Salary */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div>
            <Label text="Work Mode" />
            <select value={form.work_mode} onChange={e => set('work_mode', e.target.value)} style={selStyle}>
              <option value="">Mode</option>
              {MODES.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <Label text="Salary" />
            <input type="text" placeholder="$80k–$120k"
              value={form.salary_range}
              onChange={e => set('salary_range', e.target.value)}
              {...inp('sal')} />
          </div>
        </div>

        <Hr />

        {/* Tone */}
        <div>
          <Label text="Writing Tone" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {TONES.map(t => {
              const active = form.tone === t.id
              return (
                <button key={t.id} onClick={() => set('tone', t.id)} style={{
                  padding: '10px 11px', borderRadius: 'var(--r3)', textAlign: 'left',
                  border: `1.5px solid ${active ? 'var(--p-bdr2)' : 'var(--b1)'}`,
                  background: active ? 'var(--p-pale)' : 'var(--bg3)',
                  cursor: 'pointer', transition: 'var(--t)',
                }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.borderColor='var(--p-bdr)' }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.borderColor='var(--b1)' }}
                >
                  <div style={{ fontSize: 12, fontWeight: 700, color: active ? 'var(--p-lt)' : 'var(--w2)', fontFamily:'var(--f)' }}>{t.title}</div>
                  <div style={{ fontSize: 10, color: 'var(--w4)', marginTop: 2 }}>{t.sub}</div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Context */}
        <div>
          <Label text="Extra Context (optional)" />
          <textarea rows={3}
            placeholder="Tech stack, team culture, specific requirements..."
            value={form.context}
            onChange={e => set('context', e.target.value)}
            {...inp('ctx')}
            style={{ ...inp('ctx').style, resize: 'vertical', minHeight: 76, lineHeight: 1.65 }}
          />
        </div>

      </div>

      {/* Generate button */}
      <div style={{ padding: '14px 22px', borderTop: '1px solid var(--b1)', background: 'var(--bg3)' }}>
        <button
          onClick={() => canGenerate && onGenerate(form)}
          disabled={!canGenerate}
          style={{
            width: '100%', padding: '13px',
            borderRadius: 'var(--r4)', border: 'none',
            background: canGenerate ? 'linear-gradient(135deg,#6366f1,#4f46e5)' : 'var(--bg5)',
            color: canGenerate ? '#fff' : 'var(--w4)',
            fontSize: 14, fontWeight: 700, fontFamily: 'var(--f)',
            cursor: canGenerate ? 'pointer' : 'not-allowed',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: canGenerate ? '0 4px 22px rgba(99,102,241,0.42)' : 'none',
            transition: 'var(--t)',
          }}
          onMouseEnter={e => { if (canGenerate) e.currentTarget.style.transform='translateY(-1px)' }}
          onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)' }}
        >
          {loading
            ? <><Spin /> Generating your JD...</>
            : '✦  Generate Job Description'
          }
        </button>
      </div>
    </div>
  )
}

function Label({ text, req }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--w4)', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: 7, fontFamily: 'var(--f)' }}>
      {text}{req && <span style={{ color: 'var(--red)', marginLeft: 3 }}>*</span>}
    </div>
  )
}
function Hr() { return <div style={{ height: 1, background: 'var(--b1)' }} /> }
function Spin() {
  return <span style={{ width:15,height:15,border:'2px solid rgba(255,255,255,0.25)',borderTopColor:'#fff',borderRadius:'50%',display:'inline-block',animation:'spin 0.8s linear infinite' }} />
}
