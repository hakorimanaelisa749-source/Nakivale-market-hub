'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

const SUPABASE_URL = 'YOUR_SUPABASE_URL'
const SUPABASE_KEY = 'YOUR_SUPABASE_ANON_KEY'

export default function SignUp() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('buyer')
  const [loading, setLoading] = useState(false)

  const doSignup = async () => {
    if (!name.trim() || !email.trim() || !phone.trim() || !password.trim()) {
      alert('Please fill Name, Email, Phone and Password - all are required')
      return
    }
    if (!email.includes('@')) {
      alert('Please enter a valid email like elisa@gmail.com')
      return
    }
    setLoading(true)

    // 1. Save to Supabase - so YOU can see them
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/users`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_KEY,
          'Authorization': `Bearer ${SUPABASE_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=representation'
        },
        body: JSON.stringify({ name, email, phone, password, role })
      })
      if (!res.ok) {
        const err = await res.json()
        alert('Signup failed: ' + (err.message || 'Email may already exist'))
        setLoading(false)
        return
      }
    } catch (e) {
      alert('Could not connect to Supabase. Check your URL/Key')
      setLoading(false)
      return
    }

    // 2. Save locally - so user stays remembered on their phone
    const user = { name, email, phone, role }
    localStorage.setItem('vela_user', JSON.stringify(user))
    alert(`Welcome ${name}! Your account is created.`)
    router.push('/')
  }

  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh', fontFamily: 'sans-serif', padding: '20px' }}>
      <div onClick={() => router.push('/')} style={{ cursor: 'pointer', fontWeight: 700, color: '#0A7A42' }}>← Back</div>
      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <div style={{ fontSize: '40px', fontWeight: 900, color: '#0A7A42' }}>VELA<span style={{ color: '#FF9900' }}>.</span></div>
        <h1 style={{ fontSize: '22px' }}>Join VELA - Buy or Sell</h1>
        <p style={{ color: '#666', fontSize: '14px' }}>Create account to buy safe or Sell on VELA</p>
      </div>

      <div style={{ background: 'white', padding: '20px', borderRadius: '16px', marginTop: '15px' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '15px' }}>
          <button onClick={() => setRole('buyer')} style={{ flex: 1, padding: '10px', borderRadius: '10px', border: 'none', background: role === 'buyer' ? '#0A7A42' : '#eee', color: role === 'buyer' ? 'white' : '#111', fontWeight: 700 }}>🛒 I want to Buy</button>
          <button onClick={() => setRole('seller')} style={{ flex: 1, padding: '10px', borderRadius: '10px', border: 'none', background: role === 'seller' ? '#FF9900' : '#eee', color: role === 'seller' ? 'white' : '#111', fontWeight: 700 }}>🏪 Sell on VELA</button>
        </div>

        <label style={{ fontSize: '13px', fontWeight: 700 }}>Full Name *</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Elisa Hak" style={{ width: '100%', padding: '12px', margin: '6px 0 12px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
        <label style={{ fontSize: '13px', fontWeight: 700 }}>Email *</label>
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@gmail.com" style={{ width: '100%', padding: '12px', margin: '6px 0 12px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
        <label style={{ fontSize: '13px', fontWeight: 700 }}>Phone / MoMo Number *</label>
        <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="0770 123 456" style={{ width: '100%', padding: '12px', margin: '6px 0 12px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
        <label style={{ fontSize: '13px', fontWeight: 700 }}>Password *</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Create password" style={{ width: '100%', padding: '12px', margin: '6px 0 15px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />

        <button onClick={doSignup} disabled={loading} style={{ width: '100%', background: '#0A7A42', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 800, fontSize: '16px', opacity: loading ? 0.6 : 1 }}>{loading ? 'Creating...' : role === 'seller' ? 'Create Seller Account →' : 'Create Account →'}</button>
        <div style={{ textAlign: 'center', marginTop: '14px', fontSize: '14px' }}>Already have account? <span onClick={() => router.push('/login')} style={{ color: '#0A7A42', fontWeight: 800, cursor: 'pointer' }}>Sign In</span></div>
      </div>
      <div style={{ textAlign: 'center', marginTop: '15px', fontSize: '12px', color: '#888' }}>🔒 Your money is safe with MoMo Escrow</div>
    </div>
  )
}
