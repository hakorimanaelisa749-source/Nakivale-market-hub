'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Tracking() {
  const router = useRouter()
  const [confirmed, setConfirmed] = useState(false)

  return (
    <div style={{ background: '#FFF7F0', minHeight: '100vh', fontFamily: 'sans-serif', padding: '15px' }}>
      <div onClick={() => router.push('/')} style={{ cursor: 'pointer', fontWeight: 700, color: '#FF6B00' }}>← Back to Home</div>

      <h1 style={{ fontSize: '22px', margin: '10px 0 2px' }}>Track Order 📦 - Boda Delivery 🛵</h1>
      <p style={{ color: '#666', fontSize: '13px', margin: '0 0 10px' }}>Order #VELA-1024 • Handbag • 180,000 UGX</p>

      {/* ESCROW - KEPT FROM YOUR OLD FILE */}
      <div style={{ background: 'white', padding: '15px', borderRadius: '12px', textAlign: 'center', border: '1px solid #FFE8D6' }}>
        <div style={{ fontSize: '30px' }}>🛡️</div>
        <div style={{ fontWeight: 800, color: '#FF6B00' }}>180,000 UGX in Escrow</div>
        <div style={{ fontSize: '13px', color: '#666' }}>Seller will get paid after you confirm</div>
      </div>

      {/* MAP - SCREEN 9 NEW */}
      <div style={{ background: '#D6EAF8', height: '190px', borderRadius: '16px', position: 'relative', overflow: 'hidden', marginTop: '12px', border: '1px solid #FFE8D6' }}>
        <div style={{ position: 'absolute', top: '20px', left: '20px', background: 'white', padding: '6px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>🏪 Seller - Nakivale Zone 3</div>
        <div style={{ position: 'absolute', bottom: '20px', right: '20px', background: '#111', color: 'white', padding: '6px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>🏠 You - Base Camp</div>
        <div style={{ position: 'absolute', top: '85px', left: '40px', right: '40px', height: '4px', background: '#FF6B00', borderRadius: '4px', transform: 'rotate(-12deg)' }} />
        <div style={{ position: 'absolute', top: '70px', left: '55%', width: '36px', height: '36px', background: '#FF6B00', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', border: '3px solid white', boxShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>🛵</div>
        <div style={{ position: 'absolute', top: '108px', left: '52%', background: '#111', color: 'white', padding: '4px 8px', borderRadius: '8px', fontSize: '11px', fontWeight: 700 }}>Boda is here • 10 mins away</div>
        <div style={{ position: 'absolute', bottom: '10px', left: '12px', background: 'white', padding: '6px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 700 }}>🟢 Live - Updated just now</div>
      </div>

      {/* BODA RIDER CARD - SCREEN 9 NEW */}
      <div style={{ background: 'white', padding: '14px', borderRadius: '14px', marginTop: '12px', display: 'flex', gap: '12px', alignItems: 'center', border: '1px solid #FFE8D6' }}>
        <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: '#FF6B00', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '20px' }}>J</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800 }}>James - Boda Rider 🛵</div>
          <div style={{ fontSize: '12px', color: '#666' }}>⭐ 4.9 • Plate: UEB 123X • 0780 456 789</div>
          <div style={{ fontSize: '12px', color: '#0A7A42', fontWeight: 700 }}>✔️ Verified Boda • VELA Partner</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '20px', fontWeight: 900, color: '#FF6B00' }}>10 min</div>
          <div style={{ fontSize: '11px', color: '#666' }}>Arriving</div>
        </div>
      </div>

      {/* TIMELINE - MERGED OLD + NEW */}
      <div style={{ background: 'white', padding: '15px', borderRadius: '12px', marginTop: '12px' }}>
        <div style={{ fontWeight: 800, marginBottom: '10px' }}>Delivery Status</div>
        {[
          { t: 'Payment Received - In Escrow', d: 'Today 10:02 AM', done: true },
          { t: 'Seller Preparing', d: 'Today 10:30 AM', done: true },
          { t: 'Picked from Seller', d: 'Boda picked your handbag - 10:45 AM', done: true },
          { t: 'On the Way - Boda is coming', d: 'On the way - Zone 2', done: true },
          { t: 'Arriving in 10 mins', d: 'Boda is near you - YOU ARE HERE', done: false },
          { t: 'Delivered - Waiting for your confirmation', d: 'Tap below when you get it', done: false },
        ].map((s, i) => (
          <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: s.done ? '#FF6B00' : '#FF9900', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{s.done ? '✔' : '●'}</div>
            <div><div style={{ fontWeight: 700, fontSize: '14px' }}>{s.t}</div><div style={{ fontSize: '12px', color: '#888' }}>{s.d}</div></div>
          </div>
        ))}
        <div style={{ background: '#FFF7F0', height: '8px', borderRadius: '10px', overflow: 'hidden' }}>
          <div style={{ width: '70%', height: '100%', background: '#FF6B00', borderRadius: '10px' }} />
        </div>
        <div style={{ fontSize: '12px', color: '#666', marginTop: '6px' }}>70% - Boda is on the road to you</div>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        <button onClick={() => alert('Calling James - Boda Rider: 0780 456 789')} style={{ flex: 1, background: '#FF6B00', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 800 }}>📞 Call Boda</button>
        <button onClick={() => alert('Chat with James opened')} style={{ flex: 1, background: 'white', color: '#FF6B00', border: '2px solid #FF6B00', padding: '12px', borderRadius: '10px', fontWeight: 800 }}>💬 Chat</button>
      </div>

      <button onClick={() => { setConfirmed(true); alert('Thank you! Money released to seller.'); }} style={{ width: '100%', background: confirmed ? '#0A7A42' : '#111', color: 'white', border: 'none', padding: '15px', borderRadius: '10px', fontWeight: 800, fontSize: '16px', marginTop: '8px' }}>{confirmed ? '✅ Confirmed - Money Released' : '✅ Confirm Received - Release Money'}</button>
      <button onClick={() => alert('Dispute opened. VELA will help you.')} style={{ width: '100%', background: 'white', color: 'red', border: '1px solid red', padding: '13px', borderRadius: '10px', fontWeight: 700, marginTop: '10px' }}>Report Problem</button>
      <div style={{ textAlign: 'center', fontSize: '12px', color: '#888', marginTop: '10px' }}>🔒 Money is in Escrow until you confirm. Do not pay Boda cash.</div>
    </div>
  )
}
