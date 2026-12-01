'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Admin() {
  const router = useRouter()
  const [isAdmin, setIsAdmin] = useState(false)
  const [password, setPassword] = useState('')
  const [shop, setShop] = useState<any>(null)
  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    if (localStorage.getItem('vela_admin') === 'yes') setIsAdmin(true)
    const s = localStorage.getItem('vela_shop')
    if (s) setShop(JSON.parse(s))
    const p = localStorage.getItem('vela_products')
    if (p) setProducts(JSON.parse(p))
  }, [])

  const loginAdmin = () => {
    if (password === 'VELA123') {
      localStorage.setItem('vela_admin', 'yes')
      setIsAdmin(true)
    } else {
      alert('Wrong Admin Password. Only VELA Owner can enter.')
    }
  }

  const approveShop = () => {
    const updated = { ...shop, status: 'approved' }
    localStorage.setItem('vela_shop', JSON.stringify(updated))
    setShop(updated)
    alert(`✅ You approved ${shop.name}! Seller can now sell.`)
  }

  const rejectShop = () => {
    if (!confirm(`Reject ${shop.name}? Seller will need to create again.`)) return
    localStorage.removeItem('vela_shop')
    setShop(null)
    alert('Shop rejected and removed.')
  }

  // ===== PRODUCT APPROVE - NEW =====
  const approveProduct = (id: any, name: string) => {
    const updated = products.map((x: any) => x.id === id ? { ...x, status: 'approved' } : x)
    localStorage.setItem('vela_products', JSON.stringify(updated))
    setProducts(updated)
    alert(`✅ Approved "${name}" - Now live on Home!`)
  }

  const rejectProduct = (id: any, name: string) => {
    if (!confirm(`Reject "${name}"? It will be deleted.`)) return
    const updated = products.filter((x: any) => x.id !== id)
    localStorage.setItem('vela_products', JSON.stringify(updated))
    setProducts(updated)
  }

  if (!isAdmin) {
    return (
      <div style={{ background: '#FFF7F0', minHeight: '100vh', fontFamily: 'sans-serif', padding: '20px', textAlign: 'center' }}>
        <div style={{ fontSize: '32px', fontWeight: 900, color: '#FF6B00' }}>VELA<span style={{ color: '#111' }}>.</span></div>
        <h2>🔐 Admin Only</h2>
        <p style={{ color: '#666', fontSize: '14px' }}>Only VELA Owner - Elisa - can approve shops.</p>
        <div style={{ background: 'white', padding: '20px', borderRadius: '16px', marginTop: '15px' }}>
          <label style={{ fontSize: '13px', fontWeight: 700 }}>Admin Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter Admin Password" style={{ width: '100%', padding: '12px', margin: '8px 0 12px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
          <button onClick={loginAdmin} style={{ width: '100%', background: '#111', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 800 }}>Login as Admin →</button>
          <div style={{ fontSize: '12px', color: '#888', marginTop: '10px' }}>For now password is: VELA123<br />Change it later to your own secret.</div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: '#FFF7F0', minHeight: '100vh', fontFamily: 'sans-serif', padding: '15px' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div><div style={{ fontSize: '22px', fontWeight: 900 }}>VELA Admin 👑</div><div style={{ fontSize: '12px', color: '#666' }}>Welcome Elisa - You approve shops here</div></div>
        <button onClick={() => { localStorage.removeItem('vela_admin'); setIsAdmin(false); }} style={{ marginLeft: 'auto', background: 'white', border: '1px solid #ddd', padding: '8px 12px', borderRadius: '8px' }}>Logout</button>
      </div>

      <h3 style={{ marginTop: '16px' }}>⏳ Pending Shops ({shop?.status === 'pending' ? 1 : 0})</h3>
      {!shop && <div style={{ background: 'white', padding: '16px', borderRadius: '12px', textAlign: 'center', color: '#888' }}>No shops waiting. When a seller creates a shop, it will appear here.</div>}

      {shop && (
        <div style={{ background: 'white', padding: '16px', borderRadius: '14px', border: '1px solid #FFE8D6' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            {shop.photo && <img src={shop.photo} alt="Shop" style={{ width: '60px', height: '60px', borderRadius: '10px', objectFit: 'cover' }} />}
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: '16px' }}>{shop.name}</div>
              <div style={{ fontSize: '13px', color: '#666' }}>{shop.category} • {shop.district}, {shop.zone} {shop.village}</div>
              <div style={{ fontSize: '13px', color: '#666' }}>📱 MoMo: {shop.momo}</div>
              <div style={{ marginTop: '4px' }}>Status: <span style={{ background: shop.status === 'pending' ? '#FFF3E0' : '#E8F5E9', color: shop.status === 'pending' ? '#E65100' : '#0A7A42', padding: '3px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 700 }}>{shop.status === 'pending' ? '⏳ PENDING' : '✅ APPROVED'}</span></div>
            </div>
          </div>

          <div style={{ fontSize: '13px', color: '#555', marginTop: '10px' }}>Products waiting: {products.filter((p: any) => p.status === 'pending' || !p.status).length} • Approved: {products.filter((p: any) => p.status === 'approved').length}</div>

          {products.map((p: any) => (
            <div key={p.id} style={{ background: '#FFF7F0', padding: '8px', borderRadius: '10px', marginTop: '8px' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <img src={p.img} alt={p.name} style={{ width: '45px', height: '45px', borderRadius: '8px', objectFit: 'cover' }} />
                <div style={{ flex: 1, fontSize: '13px' }}><b>{p.name}</b><br />{p.price?.toLocaleString()} UGX • Stock: {p.stock}<br /><span style={{ fontSize: '11px', fontWeight: 700, color: p.status === 'approved' ? '#0A7A42' : '#E65100' }}>{p.status === 'approved' ? '✅ APPROVED - Live on Home' : '⏳ PENDING'}</span></div>
              </div>
              {p.status !== 'approved' && (
                <div style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
                  <button onClick={() => approveProduct(p.id, p.name)} style={{ flex: 1, background: '#0A7A42', color: 'white', border: 'none', padding: '8px', borderRadius: '8px', fontWeight: 800, fontSize: '12px' }}>✅ Approve Product</button>
                  <button onClick={() => rejectProduct(p.id, p.name)} style={{ flex: 1, background: 'white', color: 'red', border: '1px solid red', padding: '8px', borderRadius: '8px', fontWeight: 800, fontSize: '12px' }}>❌ Reject</button>
                </div>
              )}
            </div>
          ))}

          {shop.status === 'pending' ? (
            <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
              <button onClick={approveShop} style={{ flex: 1, background: '#0A7A42', color: 'white', border: 'none', padding: '13px', borderRadius: '10px', fontWeight: 800 }}>✅ APPROVE SHOP</button>
              <button onClick={rejectShop} style={{ flex: 1, background: 'white', color: 'red', border: '1px solid red', padding: '13px', borderRadius: '10px', fontWeight: 800 }}>❌ Reject</button>
            </div>
          ) : (
            <button onClick={() => router.push('/seller')} style={{ width: '100%', background: '#FF6B00', color: 'white', border: 'none', padding: '13px', borderRadius: '10px', fontWeight: 800, marginTop: '14px' }}>Shop Approved - View Seller Dashboard →</button>
          )}
        </div>
      )}

      <div style={{ background: 'white', padding: '14px', borderRadius: '12px', marginTop: '14px', fontSize: '13px', lineHeight: '1.6' }}>
        <b>How to approve - Your daily work as Owner:</b><br />
        1. Seller creates shop → They see ⏳ Pending<br />
        2. You open <b>your-site.com/admin</b> → Login<br />
        3. You check photo, name, MoMo number - is it real?<br />
        4. Tap ✅ APPROVE → Seller sees ✔️ Verified Seller and can sell<br />
        5. Seller adds product → Tap ✅ Approve Product → It shows on Home
      </div>
    </div>
  )
}
