'use client'
import { useState } from 'react'

export default function Checkout() {
  const [phone, setPhone] = useState('0770 123 456')
  const [method, setMethod] = useState('MTN MoMo')
  const [pinSent, setPinSent] = useState(false)

  const total = 340000

  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh', fontFamily: 'sans-serif', padding: '15px', paddingBottom: '40px' }}>
      <h1 style={{ fontSize: '22px' }}>Checkout 🔒</h1>
      <p style={{ color: '#666', fontSize: '13px' }}>Pay safe - Seller gets money ONLY after you receive</p>

      {/* STEPS */}
      <div style={{ display: 'flex', justifyContent: 'space-between', background: 'white', padding: '12px', borderRadius: '10px', marginTop: '10px', fontSize: '12px', fontWeight: 700 }}>
        <span style={{ color: '#0A7A42' }}>1. Cart ✔️</span>
        <span style={{ color: '#0A7A42' }}>2. Pay ✔️</span>
        <span>3. Receive</span>
        <span>4. Release</span>
      </div>

      {/* ORDER SUMMARY */}
      <div style={{ background: 'white', padding: '15px', borderRadius: '12px', marginTop: '12px' }}>
        <h3 style={{ margin: '0 0 10px' }}>Order Summary</h3>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200" alt="Handbag" style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
          <div style={{ flex: 1, fontSize: '14px' }}>Leather Handbag x 1</div>
          <div style={{ fontWeight: 800 }}>180,000</div>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '8px' }}>
          <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200" alt="Jordan" style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover' }} />
          <div style={{ flex: 1, fontSize: '14px' }}>Jordan 1 Retro x 1</div>
          <div style={{ fontWeight: 800 }}>150,000</div>
        </div>
        <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '12px 0' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}><span>Subtotal</span><span>330,000 UGX</span></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', marginTop: '5px' }}><span>Delivery</span><span>10,000 UGX</span></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: '17px', marginTop: '8px' }}><span>Total to Pay</span><span style={{ color: '#0A7A42' }}>{total.toLocaleString()} UGX</span></div>
      </div>

      {/* PAYMENT METHOD */}
      <div style={{ background: 'white', padding: '15px', borderRadius: '12px', marginTop: '12px' }}>
        <h3 style={{ margin: '0 0 10px' }}>Payment Method</h3>
        {['MTN MoMo', 'Airtel Money'].map(m => (
          <div key={m} onClick={() => setMethod(m)} style={{ border: method === m ? '2px solid #0A7A42' : '1px solid #ddd', padding: '12px', borderRadius: '10px', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
            <span>{m === 'MTN MoMo' ? '🟡 MTN MoMo' : '🔴 Airtel Money'}</span>
            <span>{method === m ? '●' : '○'}</span>
          </div>
        ))}
        <label style={{ fontSize: '13px', fontWeight: 700 }}>MoMo Phone Number</label>
        <input value={phone} onChange={e => setPhone(e.target.value)} style={{ width: '100%', padding: '12px', marginTop: '8px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
      </div>

      {/* ESCROW BOX */}
      <div style={{ background: '#E8F5E9', padding: '14px', borderRadius: '12px', marginTop: '12px' }}>
        <div style={{ fontWeight: 800, color: '#0A7A42' }}>🛡️ How MoMo Escrow Protects You</div>
        <div style={{ fontSize: '13px', marginTop: '6px', lineHeight: '1.5' }}>1. You pay now - VELA holds it<br />2. Seller delivers<br />3. You tap &quot;Confirm Received&quot;<br />4. Seller gets paid. If not, you get refund.</div>
      </div>

      {pinSent && <div style={{ background: '#FFCC00', padding: '12px', borderRadius: '10px', marginTop: '12px', fontWeight: 700, textAlign: 'center' }}>📱 Check your phone! Enter your MoMo PIN to approve {total.toLocaleString()} UGX</div>}

      <button onClick={() => setPinSent(true)} style={{ width: '100%', background: '#0A7A42', color: 'white', border: 'none', padding: '15px', borderRadius: '10px', fontWeight: 800, fontSize: '16px', marginTop: '15px' }}>Pay {total.toLocaleString()} UGX with {method} →</button>
      <div style={{ textAlign: 'center', fontSize: '12px', color: '#888', marginTop: '10px' }}>🔒 100% Secure • VELA Escrow • Nakivale Market Hub</div>
    </div>
  )
}
