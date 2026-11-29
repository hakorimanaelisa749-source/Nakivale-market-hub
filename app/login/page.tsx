'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Login() {
  const router = useRouter()
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)

  const doLogin = () => {
    if (!phone.trim() || !password.trim()) {
      alert('Please enter phone and password')
      return
    }
    // Save user so home page knows you are signed in
    localStorage.setItem('vela_user', JSON.stringify({ phone, name: phone }))
    alert('Welcome to VELA! Phone: ' + phone)
    router.push('/')
  }

  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh', fontFamily: 'sans-serif', padding: '20px' }}>
      <div onClick={() => router.push('/')} style={{ cursor: 'pointer', fontWeight: 700, color: '#0A7A42' }}>← Back</div>
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <div style={{ fontSize: '40px', fontWeight: 900, color: '#0A7A42' }}>VELA<span style={{ color: '#FF9900' }}>.</span></div>
        <h1 style={{ fontSize: '22px', marginTop: '10px' }}>Welcome Back</h1>
        <p style={{ color: '#666', fontSize: '14px' }}>Login to buy safe with MoMo Escrow</p>
      </div>

      <div style={{ background: 'white', padding: '20px', borderRadius: '16px', marginTop: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
        <label style={{ fontSize: '13px', fontWeight: 700 }}>Phone Number</label>
        <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g. 0770 123 456" style={{ width: '100%', padding: '12px', margin: '8px 0 15px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />

        <label style={{ fontSize: '13px', fontWeight: 700 }}>Password</label>
        <div style={{ position: 'relative' }}>
          <input type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Your password" style={{ width: '100%', padding: '12px', margin: '8px 0', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
          <span onClick={() => setShow(!show)} style={{ position: 'absolute', right: '12px', top: '18px', fontSize: '12px', color: '#0A7A42', fontWeight: 700 }}>{show ? 'HIDE' : 'SHOW'}</span>
        </div>

        <div style={{ textAlign: 'right', fontSize: '13px', color: '#0A7A42', fontWeight: 700, marginBottom: '15px' }}>Forgot password?</div>

        <button onClick={doLogin} style={{ width: '100%', background: '#0A7A42', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 800, fontSize: '16px' }}>Login</button>
        <button onClick={doLogin} style={{ width: '100%', background: '#FFCC00', color: '#111', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 800, fontSize: '15px', marginTop: '10px' }}>Continue with MoMo</button>

        <div style={{ textAlign: 'center', marginTop: '15px', fontSize: '14px' }}>Don&apos;t have account? <span onClick={() => router.push('/sign-up')} style={{ color: '#0A7A42', fontWeight: 800, cursor: 'pointer' }}>Sign Up</span></div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '12px', color: '#888' }}>🔒 Your money is safe with MoMo Escrow</div>
    </div>
  )
}
