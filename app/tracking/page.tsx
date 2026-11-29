'use client'
export default function Tracking() {
  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh', fontFamily: 'sans-serif', padding: '15px' }}>
      <h1 style={{ fontSize: '22px' }}>Track Order 📦</h1>
      <p style={{ color: '#666', fontSize: '13px' }}>Order #VELA-1024 • Handbag</p>

      <div style={{ background: 'white', padding: '15px', borderRadius: '12px', marginTop: '10px', textAlign: 'center' }}>
        <div style={{ fontSize: '30px' }}>🛡️</div>
        <div style={{ fontWeight: 800, color: '#0A7A42' }}>180,000 UGX in Escrow</div>
        <div style={{ fontSize: '13px', color: '#666' }}>Seller will get paid after you confirm</div>
      </div>

      <div style={{ background: 'white', padding: '15px', borderRadius: '12px', marginTop: '12px' }}>
        {[
          { t: 'Payment Received - In Escrow', d: 'Today 10:02 AM', done: true },
          { t: 'Seller Preparing', d: 'Today 10:30 AM', done: true },
          { t: 'Out for Delivery', d: 'On the way - Zone 2', done: true },
          { t: 'Delivered - Waiting for your confirmation', d: 'Tap below when you get it', done: false },
        ].map((s, i) => (
          <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: s.done ? '#0A7A42' : '#FF9900', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{s.done ? '✔' : '●'}</div>
            <div><div style={{ fontWeight: 700, fontSize: '14px' }}>{s.t}</div><div style={{ fontSize: '12px', color: '#888' }}>{s.d}</div></div>
          </div>
        ))}
      </div>

      <button onClick={() => alert('Thank you! Money released to seller.')} style={{ width: '100%', background: '#0A7A42', color: 'white', border: 'none', padding: '15px', borderRadius: '10px', fontWeight: 800, fontSize: '16px' }}>✅ Confirm Received - Release Money</button>
      <button onClick={() => alert('Dispute opened. VELA will help you.')} style={{ width: '100%', background: 'white', color: 'red', border: '1px solid red', padding: '13px', borderRadius: '10px', fontWeight: 700, marginTop: '10px' }}>Report Problem</button>
    </div>
  )
}
