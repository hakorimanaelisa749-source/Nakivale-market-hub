'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Admin() {
  const router = useRouter()
  const [isAdmin, setIsAdmin] = useState(false)
  const [password, setPassword] = useState('')
  const [shop, setShop] = useState<any>(null)
  const [products, setProducts] = useState<any[]>([])
  const [viewProduct, setViewProduct] = useState<any>(null)
  const [viewShopPhoto, setViewShopPhoto] = useState(false)
  const [role, setRole] = useState('owner')
  const [staffName, setStaffName] = useState('')
  const [logs, setLogs] = useState<any[]>([])

  useEffect(() => {
    if (localStorage.getItem('vela_admin') === 'yes') {
      setIsAdmin(true)
      setRole(localStorage.getItem('vela_role') || 'owner')
      setStaffName(localStorage.getItem('vela_staff_name') || '')
    }
    const s = localStorage.getItem('vela_shop')
    if (s) setShop(JSON.parse(s))
    const p = localStorage.getItem('vela_products')
    if (p) setProducts(JSON.parse(p))
    const l = localStorage.getItem('vela_logs')
    if (l) setLogs(JSON.parse(l))
  }, [])

  const whoAmI = () => role === 'owner' ? 'Elisa 👑 Owner' : `${staffName || 'Staff'} 🧑‍💼 Staff`

  const addLog = (text: string) => {
    const newLog = { text, by: whoAmI(), time: new Date().toLocaleString() }
    const updated = [newLog, ...logs].slice(0, 30)
    localStorage.setItem('vela_logs', JSON.stringify(updated))
    setLogs(updated)
  }

  const loginAdmin = () => {
    // MAIN ADMIN - YOU - ELISA - FULL POWER
    if (password === 'VELA123') {
      localStorage.setItem('vela_admin', 'yes')
      localStorage.setItem('vela_role', 'owner')
      setRole('owner')
      setStaffName('')
      setIsAdmin(true)
      return
    }
    // SECOND ADMIN - YOUR GUY - STAFF - CAN APPROVE, CANNOT DELETE SHOP
    if (password === 'STAFF123') {
      const name = prompt('What is your name, Staff? (e.g. David)')
      const finalName = name || 'Staff'
      localStorage.setItem('vela_admin', 'yes')
      localStorage.setItem('vela_role', 'staff')
      localStorage.setItem('vela_staff_name', finalName)
      setRole('staff')
      setStaffName(finalName)
      setIsAdmin(true)
      return
    }
    alert('Wrong Admin Password. Only VELA Admins can enter.')
  }

  const approveShop = () => {
    const updated = { ...shop, status: 'approved', approvedBy: whoAmI() }
    localStorage.setItem('vela_shop', JSON.stringify(updated))
    setShop(updated)
    addLog(`✅ Approved SHOP "${shop.name}"`)
    alert(`✅ You approved ${shop.name}! Seller can now sell.`)
  }

  const rejectShop = () => {
    if (role !== 'owner') {
      alert('Only Main Admin Elisa can delete a shop. Staff cannot.')
      return
    }
    if (!confirm(`Reject ${shop.name}? Seller will need to create again.`)) return
    addLog(`❌ Rejected / Deleted SHOP "${shop.name}"`)
    localStorage.removeItem('vela_shop')
    setShop(null)
    alert('Shop rejected and removed.')
  }

  const approveProduct = (id: any, name: string) => {
    const updated = products.map((x: any) => x.id === id ? { ...x, status: 'approved', approvedBy: whoAmI() } : x)
    localStorage.setItem('vela_products', JSON.stringify(updated))
    setProducts(updated)
    setViewProduct(null)
    addLog(`✅ Approved PRODUCT "${name}"`)
    alert(`✅ Approved "${name}" - Now live on Home!`)
  }

  const rejectProduct = (id: any, name: string) => {
    if (!confirm(`Reject "${name}"? It will be deleted.`)) return
    const updated = products.filter((x: any) => x.id !== id)
    localStorage.setItem('vela_products', JSON.stringify(updated))
    setProducts(updated)
    setViewProduct(null)
    addLog(`❌ Rejected PRODUCT "${name}"`)
  }

  if (!isAdmin) {
    return (
      <div style={{ background: '#FFF7F0', minHeight: '100vh', fontFamily: 'sans-serif', padding: '20px', textAlign: 'center' }}>
        <div style={{ fontSize: '32px', fontWeight: 900, color: '#FF6B00' }}>VELA<span style={{ color: '#111' }}>.</span></div>
        <h2>🔐 Admin Only</h2>
        <p style={{ color: '#666', fontSize: '14px' }}>Only VELA Owner - Elisa - and her Staff can approve shops.</p>
        <div style={{ background: 'white', padding: '20px', borderRadius: '16px', marginTop: '15px' }}>
          <label style={{ fontSize: '13px', fontWeight: 700 }}>Admin Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter Admin Password" style={{ width: '100%', padding: '12px', margin: '8px 0 12px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
          <button onClick={loginAdmin} style={{ width: '100%', background: '#111', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 800 }}>Login as Admin →</button>
          <div style={{ fontSize: '12px', color: '#888', marginTop: '10px' }}>Owner: VELA123 • Staff: STAFF123<br />Change STAFF123 to your own secret before sharing.</div>
        </div>
      </div>
    )
  }

  return (
    <div style={{ background: '#FFF7F0', minHeight: '100vh', fontFamily: 'sans-serif', padding: '15px' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div><div style={{ fontSize: '22px', fontWeight: 900 }}>VELA Admin {role === 'owner' ? '👑' : '🧑‍💼'}</div><div style={{ fontSize: '12px', color: '#666' }}>{role === 'owner' ? 'Welcome Elisa - Owner - Full Power' : `Welcome ${staffName} - Staff - You can Approve, but cannot Delete Shops`}</div></div>
        <button onClick={() => { localStorage.removeItem('vela_admin'); localStorage.removeItem('vela_role'); setIsAdmin(false); }} style={{ marginLeft: 'auto', background: 'white', border: '1px solid #ddd', padding: '8px 12px', borderRadius: '8px' }}>Logout</button>
      </div>

      <h3 style={{ marginTop: '16px' }}>⏳ Pending Shops ({shop?.status === 'pending' ? 1 : 0})</h3>
      {!shop && <div style={{ background: 'white', padding: '16px', borderRadius: '12px', textAlign: 'center', color: '#888' }}>No shops waiting. When a seller creates a shop, it will appear here.</div>}

      {shop && (
        <div style={{ background: 'white', padding: '16px', borderRadius: '14px', border: '1px solid #FFE8D6' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            {shop.photo && <img onClick={() => setViewShopPhoto(true)} src={shop.photo} alt="Shop" style={{ width: '70px', height: '70px', borderRadius: '10px', objectFit: 'cover', cursor: 'pointer', border: '2px solid #FF6B00' }} />}
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 800, fontSize: '16px' }}>{shop.name}</div>
              <div style={{ fontSize: '13px', color: '#666' }}>{shop.category} • {shop.district}, {shop.zone} {shop.village}</div>
              <div style={{ fontSize: '13px', color: '#666' }}>📱 MoMo: {shop.momo}</div>
              <div style={{ marginTop: '4px' }}>Status: <span style={{ background: shop.status === 'pending' ? '#FFF3E0' : '#E8F5E9', color: shop.status === 'pending' ? '#E65100' : '#0A7A42', padding: '3px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 700 }}>{shop.status === 'pending' ? '⏳ PENDING' : '✅ APPROVED'}</span></div>
              {shop.approvedBy && <div style={{ fontSize: '11px', color: '#0A7A42', marginTop: '3px' }}>Approved by: {shop.approvedBy}</div>}
              <div style={{ fontSize: '11px', color: '#FF6B00', marginTop: '3px' }}>👆 Tap shop photo to see BIG</div>
            </div>
          </div>

          <div style={{ background: '#FFF7F0', padding: '10px', borderRadius: '10px', marginTop: '12px', fontSize: '12px', lineHeight: '1.7' }}>
            <b>🔍 CHECK BEFORE YOU APPROVE SHOP:</b><br />
            □ Photo is clear, real shop / real person?<br />
            □ Name is real, not rude / fake?<br />
            □ MoMo number looks real? Call it if unsure<br />
            □ Location is real in Nakivale?
          </div>

          <div style={{ fontSize: '13px', color: '#555', marginTop: '14px' }}>Products waiting: {products.filter((p: any) => p.status === 'pending' || !p.status).length} • Approved: {products.filter((p: any) => p.status === 'approved').length}</div>

          {products.map((p: any) => (
            <div key={p.id} style={{ background: '#FFF7F0', padding: '10px', borderRadius: '10px', marginTop: '10px', border: '1px solid #FFE8D6' }}>
              <div style={{ display: 'flex', gap: '12px' }}>
                <img onClick={() => setViewProduct(p)} src={p.img} alt={p.name} style={{ width: '90px', height: '90px', borderRadius: '10px', objectFit: 'cover', cursor: 'pointer', border: '2px solid #FF6B00', flexShrink: 0 }} />
                <div style={{ flex: 1, fontSize: '13px' }}>
                  <b style={{ fontSize: '15px' }}>{p.name}</b><br />
                  <span style={{ fontWeight: 800, color: '#FF6B00', fontSize: '15px' }}>{p.price?.toLocaleString()} UGX</span><br />
                  Stock: {p.stock} • {p.category || ''}<br />
                  {p.desc ? <span style={{ color: '#555' }}>{p.desc}</span> : <span style={{ color: '#999', fontSize: '12px' }}>No description given</span>}<br />
                  <span style={{ fontSize: '11px', fontWeight: 700, color: p.status === 'approved' ? '#0A7A42' : '#E65100' }}>{p.status === 'approved' ? '✅ APPROVED - Live on Home' : '⏳ PENDING'}</span><br />
                  {p.approvedBy && <span style={{ fontSize: '11px', color: '#0A7A42' }}>Approved by: {p.approvedBy}<br /></span>}
                  <span style={{ fontSize: '11px', color: '#FF6B00' }}>👆 Tap photo to see BIG →</span>
                </div>
              </div>
              {p.status !== 'approved' && (
                <div style={{ display: 'flex', gap: '6px', marginTop: '10px' }}>
                  <button onClick={() => setViewProduct(p)} style={{ flex: 1, background: 'white', color: '#111', border: '1px solid #111', padding: '9px', borderRadius: '8px', fontWeight: 800, fontSize: '12px' }}>🔍 Inspect Big</button>
                  <button onClick={() => approveProduct(p.id, p.name)} style={{ flex: 1, background: '#0A7A42', color: 'white', border: 'none', padding: '9px', borderRadius: '8px', fontWeight: 800, fontSize: '12px' }}>✅ Approve</button>
                  <button onClick={() => rejectProduct(p.id, p.name)} style={{ flex: 1, background: 'white', color: 'red', border: '1px solid red', padding: '9px', borderRadius: '8px', fontWeight: 800, fontSize: '12px' }}>❌ Reject</button>
                </div>
              )}
            </div>
          ))}

          {shop.status === 'pending' ? (
            <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
              <button onClick={approveShop} style={{ flex: 1, background: '#0A7A42', color: 'white', border: 'none', padding: '13px', borderRadius: '10px', fontWeight: 800 }}>✅ APPROVE SHOP</button>
              {role === 'owner' && <button onClick={rejectShop} style={{ flex: 1, background: 'white', color: 'red', border: '1px solid red', padding: '13px', borderRadius: '10px', fontWeight: 800 }}>❌ Reject</button>}
            </div>
          ) : (
            <button onClick={() => router.push('/seller')} style={{ width: '100%', background: '#FF6B00', color: 'white', border: 'none', padding: '13px', borderRadius: '10px', fontWeight: 800, marginTop: '14px' }}>Shop Approved - View Seller Dashboard →</button>
          )}
        </div>
      )}

      {/* ACTIVITY LOG - WHO DID WHAT */}
      <div style={{ background: 'white', padding: '14px', borderRadius: '12px', marginTop: '14px', fontSize: '13px', lineHeight: '1.6' }}>
        <b>📋 Activity Log - Who approved what?</b>
        {logs.length === 0 && <div style={{ color: '#888', fontSize: '12px' }}>No actions yet. When you or your staff approve, it will show here.</div>}
        {logs.map((l: any, i: number) => (
          <div key={i} style={{ borderTop: '1px solid #f0f0f0', padding: '6px 0', fontSize: '12px' }}>
            <b>{l.text}</b><br /><span style={{ color: '#666' }}>By: {l.by} • {l.time}</span>
          </div>
        ))}
      </div>

      <div style={{ background: 'white', padding: '14px', borderRadius: '12px', marginTop: '14px', fontSize: '13px', lineHeight: '1.6' }}>
        <b>How to approve - Your daily work as Owner:</b><br />
        1. Tap product photo → See BIG → Check if real<br />
        2. Check price - is it fair?<br />
        3. Tap ✅ APPROVE → It shows on Home<br />
        4. Owner Elisa = Full Power 👑 • Staff = Can Approve, Cannot Delete Shops
      </div>

      {viewProduct && (
        <div onClick={() => setViewProduct(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <button onClick={() => setViewProduct(null)} style={{ position: 'absolute', top: '16px', right: '16px', background: 'white', width: '38px', height: '38px', borderRadius: '50%', border: 'none', fontWeight: 'bold', fontSize: '18px' }}>X</button>
          <img src={viewProduct.img} alt={viewProduct.name} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '100%', maxHeight: '55vh', borderRadius: '14px', objectFit: 'contain' }} />
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'white', width: '100%', maxWidth: '420px', borderRadius: '14px', padding: '16px', marginTop: '12px' }}>
            <div style={{ fontWeight: 800, fontSize: '18px' }}>{viewProduct.name}</div>
            <div style={{ fontSize: '13px', color: '#666', margin: '4px 0' }}>Price: <b style={{ color: '#FF6B00' }}>{viewProduct.price?.toLocaleString()} UGX</b> • Stock: {viewProduct.stock} • {viewProduct.category || ''}</div>
            <div style={{ fontSize: '13px', color: '#555' }}>{viewProduct.desc || 'No description given by seller'}</div>
            <div style={{ background: '#FFF7F0', padding: '10px', borderRadius: '10px', marginTop: '10px', fontSize: '12px', lineHeight: '1.7' }}>
              <b>🔍 YOUR CHECKLIST:</b><br />
              □ Photo clear? Not blurry / not stolen from Google?<br />
              □ Product matches name? Basket = Basket?<br />
              □ Price fair? Not scam price?<br />
              □ No rude / illegal / stolen item?
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
              <button onClick={() => approveProduct(viewProduct.id, viewProduct.name)} style={{ flex: 1, background: '#0A7A42', color: 'white', border: 'none', padding: '13px', borderRadius: '10px', fontWeight: 800 }}>✅ Approve - Show on Home</button>
              <button onClick={() => rejectProduct(viewProduct.id, viewProduct.name)} style={{ flex: 1, background: 'white', color: 'red', border: '1px solid red', padding: '13px', borderRadius: '10px', fontWeight: 800 }}>❌ Reject</button>
            </div>
          </div>
        </div>
      )}

      {viewShopPhoto && shop?.photo && (
        <div onClick={() => setViewShopPhoto(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <button onClick={() => setViewShopPhoto(false)} style={{ position: 'absolute', top: '16px', right: '16px', background: 'white', width: '38px', height: '38px', borderRadius: '50%', border: 'none', fontWeight: 'bold', fontSize: '18px' }}>X</button>
          <img src={shop.photo} alt={shop.name} style={{ maxWidth: '100%', maxHeight: '70vh', borderRadius: '14px', objectFit: 'contain' }} />
          <div style={{ background: 'white', width: '100%', maxWidth: '420px', borderRadius: '14px', padding: '16px', marginTop: '12px', textAlign: 'center' }}>
            <b>{shop.name}</b><br /><span style={{ fontSize: '13px', color: '#666' }}>{shop.category} • {shop.district}, {shop.zone}</span><br /><span style={{ fontSize: '13px' }}>📱 MoMo: {shop.momo}</span>
          </div>
        </div>
      )}
    </div>
  )
}
