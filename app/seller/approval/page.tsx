'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Approval() {
  const router = useRouter()
  const [shop, setShop] = useState<any>(null)

  useEffect(() => {
    const saved = localStorage.getItem('vela_shop')
    if (saved) setShop(JSON.parse(saved))
  }, [])

  const checkAgain = () => {
    // For now, admin approves manually. This re-checks localStorage.
    const saved = localStorage.getItem('vela_shop')
    if (saved) {
      const s = JSON.parse(saved)
      if (s.status === 'approved') {
        alert('🎉 Your shop is APPROVED! You can now sell!')
        router.push('/seller')
      } else {
        alert('Still waiting... VELA team will check your shop soon. Please wait 1-2 hours.')
      }
    }
  }

  return (
    <div style={{ background: '#FFF7F0', minHeight: '100vh', fontFamily: 'sans-serif', padding: '20px', textAlign: 'center' }}>
      <div onClick={() => router.push('/seller')} style={{ textAlign: 'left', cursor: 'pointer', fontWeight: 700, color: '#FF6B00' }}>← Back</div>
      <div style={{ fontSize: '40px', fontWeight: 900, color: '#FF6B00', marginTop: '10px' }}>VELA<span style={{ color: '#111' }}>.</span></div>

      <div style={{ background: 'white', padding: '24px 18px', borderRadius: '16px', marginTop: '16px', border: '1px solid #FFE8D6' }}>
        <div style={{ fontSize: '64px' }}>⏳</div>
        <h1 style={{ fontSize: '22px', margin: '10px 0 6px' }}>Waiting for Approval</h1>
        <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.5' }}>
          Your shop <b>{shop?.name || 'My Shop'}</b> is sent to VELA team.<br />
          We check every shop to keep buyers safe.<br />
          Usually approved in <b>1 - 2 hours</b>.
        </p>

        <div style={{ background: '#FFF7F0', padding: '14px', borderRadius: '10px', textAlign: 'left', margin: '16px 0' }}>
          <div style={{ fontWeight: 800, fontSize: '14px', marginBottom: '8px' }}>Your Shop Details:</div>
          <div style={{ fontSize: '13px', color: '#555', lineHeight: '1.8' }}>
            🏪 Shop: {shop?.name || '-'}<br />
            🛍️ Sells: {shop?.category || '-'}<br />
            📍 Location: {shop?.district || ''}, {shop?.zone || ''} {shop?.village || ''}<br />
            📱 MoMo: {shop?.momo || '-'}<br />
            Status: <span style={{ background: '#FFF3E0', color: '#E65100', padding: '2px 8px', borderRadius: '10px', fontWeight: 700 }}>⏳ Pending</span>
          </div>
        </div>

        <div style={{ textAlign: 'left', fontSize: '13px', lineHeight: '2' }}>
          <div>✅ <b>Step 1:</b> Account Created</div>
          <div>✅ <b>Step 2:</b> Shop Created</div>
          <div>⏳ <b>Step 3:</b> Waiting for VELA Approval - <b>YOU ARE HERE</b></div>
          <div>⬜ <b>Step 4:</b> Add Product & Start Selling</div>
        </div>

        <button onClick={checkAgain} style={{ width: '100%', background: '#FF6B00', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 800, marginTop: '16px' }}>Check Approval Status 🔄</button>
        <button onClick={() => router.push('/seller/add-product')} style={{ width: '100%', background: 'white', color: '#FF6B00', border: '2px solid #FF6B00', padding: '12px', borderRadius: '10px', fontWeight: 800, marginTop: '8px' }}>Add Product While Waiting →</button>
        <button onClick={() => router.push('/')} style={{ width: '100%', background: 'transparent', color: '#666', border: 'none', padding: '12px', fontWeight: 600, marginTop: '4px' }}>Back to Home</button>
      </div>
      <div style={{ fontSize: '12px', color: '#888', marginTop: '12px' }}>Questions? WhatsApp VELA support. Your shop will be live soon.</div>
    </div>
  )
}
