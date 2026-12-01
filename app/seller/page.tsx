'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Seller() {
  const router = useRouter()
  const [hasShop, setHasShop] = useState(false)
  const [shop, setShop] = useState<any>(null)

  // SCREEN 4 + 5 - CREATE SHOP FORM
  const [shopName, setShopName] = useState('')
  const [whatYouSell, setWhatYouSell] = useState('')
  const [district, setDistrict] = useState('Nakivale')
  const [zone, setZone] = useState('')
  const [village, setVillage] = useState('')
  const [momo, setMomo] = useState('')
  const [shopPhoto, setShopPhoto] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const savedShop = localStorage.getItem('vela_shop')
    if (savedShop) {
      setShop(JSON.parse(savedShop))
      setHasShop(true)
    }
    const savedUser = localStorage.getItem('vela_user')
    if (savedUser) {
      const u = JSON.parse(savedUser)
      if (u.phone) setMomo(u.phone)
      if (u.name && !savedShop) setShopName(`${u.name}'s Shop`)
    }
  }, [])

  const createShop = () => {
    if (!shopName.trim() || !whatYouSell.trim() || !zone.trim() || !momo.trim()) {
      alert('Please fill Shop Name, What you sell, Zone and MoMo Number')
      return
    }
    setLoading(true)
    const newShop = {
      name: shopName,
      category: whatYouSell,
      district,
      zone,
      village,
      momo,
      photo: shopPhoto || 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200',
      status: 'pending', // Waiting for Approval - Screen 7
      rating: 0,
      reviews: 0,
      sales: 0,
      orders: 0,
      createdAt: new Date().toISOString()
    }
    localStorage.setItem('vela_shop', JSON.stringify(newShop))
    setShop(newShop)
    setHasShop(true)
    setLoading(false)
    alert(`Your shop "${shopName}" is created! Waiting for VELA approval.`)
    router.push('/seller/approval')
  }

  // ============ SCREEN 5: CREATE SHOP (NEW SELLER) ============
  if (!hasShop) {
    return (
      <div style={{ background: '#FFF7F0', minHeight: '100vh', fontFamily: 'sans-serif', padding: '15px' }}>
        <div onClick={() => router.push('/')} style={{ cursor: 'pointer', fontWeight: 700, color: '#FF6B00' }}>← Back</div>
        <div style={{ textAlign: 'center', marginTop: '10px' }}>
          <div style={{ fontSize: '36px', fontWeight: 900, color: '#FF6B00' }}>VELA<span style={{ color: '#111' }}>.</span></div>
          <h1 style={{ fontSize: '22px', margin: '8px 0 4px' }}>Create Your Shop 🏪</h1>
          <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>Step 1 of 2 - Your shop in 2 minutes</p>
          <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '10px' }}>
            <span style={{ background: '#FF6B00', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>1. Create Shop</span>
            <span style={{ background: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', border: '1px solid #FFE8D6' }}>2. Add Product →</span>
          </div>
        </div>

        <div style={{ background: 'white', padding: '18px', borderRadius: '16px', marginTop: '15px', border: '1px solid #FFE8D6' }}>
          <label style={{ fontSize: '13px', fontWeight: 700 }}>Shop Name *</label>
          <input value={shopName} onChange={e => setShopName(e.target.value)} placeholder="e.g. Elisa Shoes" style={{ width: '100%', padding: '12px', margin: '6px 0 12px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />

          <label style={{ fontSize: '13px', fontWeight: 700 }}>What do you sell? *</label>
          <input value={whatYouSell} onChange={e => setWhatYouSell(e.target.value)} placeholder="e.g. Shoes, Handbags, Phones" style={{ width: '100%', padding: '12px', margin: '6px 0 12px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />

          <div style={{ background: '#FFF7F0', padding: '12px', borderRadius: '10px', marginBottom: '12px' }}>
            <div style={{ fontWeight: 800, fontSize: '14px', marginBottom: '8px' }}>📍 Shop Address - Screen 4</div>
            <label style={{ fontSize: '12px', fontWeight: 700 }}>District</label>
            <select value={district} onChange={e => setDistrict(e.target.value)} style={{ width: '100%', padding: '11px', margin: '4px 0 8px', borderRadius: '8px', border: '1px solid #ddd' }}>
              <option>Nakivale</option>
              <option>Kampala</option>
              <option>Mbarara</option>
              <option>Isingiro</option>
              <option>Other</option>
            </select>
            <label style={{ fontSize: '12px', fontWeight: 700 }}>Zone *</label>
            <input value={zone} onChange={e => setZone(e.target.value)} placeholder="e.g. Zone 3, Base Camp" style={{ width: '100%', padding: '11px', margin: '4px 0 8px', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
            <label style={{ fontSize: '12px', fontWeight: 700 }}>Village / Block</label>
            <input value={village} onChange={e => setVillage(e.target.value)} placeholder="e.g. Village 2" style={{ width: '100%', padding: '11px', margin: '4px 0', borderRadius: '8px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
          </div>

          <label style={{ fontSize: '13px', fontWeight: 700 }}>MoMo Number for Payout *</label>
          <input value={momo} onChange={e => setMomo(e.target.value)} placeholder="0770 123 456 - VELA pays you here" style={{ width: '100%', padding: '12px', margin: '6px 0 12px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />

          <label style={{ fontSize: '13px', fontWeight: 700 }}>Shop Photo Link (optional)</label>
          <input value={shopPhoto} onChange={e => setShopPhoto(e.target.value)} placeholder="Paste photo link or leave empty" style={{ width: '100%', padding: '12px', margin: '6px 0 15px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />

          <button onClick={createShop} disabled={loading} style={{ width: '100%', background: '#FF6B00', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 800, fontSize: '16px', opacity: loading ? 0.6 : 1 }}>{loading ? 'Creating Shop...' : 'Create My Shop →'}</button>
          <div style={{ textAlign: 'center', marginTop: '12px', fontSize: '12px', color: '#888' }}>After this: Add Product → Waiting for Approval → Start Selling</div>
        </div>
      </div>
    )
  }

  // ============ SELLER DASHBOARD (HAS SHOP) ============
  return (
    <div style={{ background: '#FFF7F0', minHeight: '100vh', fontFamily: 'sans-serif', padding: '15px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: '#FF6B00', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '20px' }}>{shop?.name?.charAt(0) || 'S'}</div>
        <div><div style={{ fontWeight: 800 }}>{shop?.name || "My Shop"} ✔️</div><div style={{ fontSize: '12px', color: '#666' }}>{shop?.status === 'pending' ? '⏳ Waiting Approval • ' : 'Verified Seller • '}{shop?.district || 'Nakivale'}</div></div>
        <button onClick={() => router.push('/seller/add-product')} style={{ marginLeft: 'auto', background: '#FF6B00', color: 'white', border: 'none', padding: '10px 14px', borderRadius: '8px', fontWeight: 800, cursor: 'pointer' }}>+ Add Product</button>
      </div>

      {shop?.status === 'pending' && (
        <div onClick={() => router.push('/seller/approval')} style={{ background: '#FFF3E0', border: '1px solid #FFD9B8', padding: '12px', borderRadius: '10px', marginTop: '12px', fontSize: '13px', cursor: 'pointer' }}>
          ⏳ <b>Your shop is waiting for approval.</b> Tap to check status →
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '15px' }}>
        <div style={{ background: '#FF6B00', color: 'white', padding: '15px', borderRadius: '12px' }}><div style={{ fontSize: '12px' }}>Total Sales</div><div style={{ fontSize: '20px', fontWeight: 900 }}>{(shop?.sales || 0).toLocaleString()} UGX</div><div style={{ fontSize: '12px' }}>+24% this week</div></div>
        <div style={{ background: 'white', padding: '15px', borderRadius: '12px' }}><div style={{ fontSize: '12px' }}>In Escrow (Pending)</div><div style={{ fontSize: '20px', fontWeight: 900, color: '#FF6B00' }}>340,000 UGX</div><div style={{ fontSize: '12px' }}>2 orders waiting</div></div>
        <div style={{ background: 'white', padding: '15px', borderRadius: '12px' }}><div style={{ fontSize: '12px' }}>Orders</div><div style={{ fontSize: '20px', fontWeight: 900 }}>{shop?.orders || 42}</div></div>
        <div onClick={() => router.push('/seller/profile')} style={{ background: 'white', padding: '15px', borderRadius: '12px', cursor: 'pointer' }}><div style={{ fontSize: '12px' }}>Rating - Tap to view profile →</div><div style={{ fontSize: '20px', fontWeight: 900 }}>⭐ {shop?.rating || 4.9}</div></div>
      </div>

      <h3 style={{ marginTop: '18px' }}>My Products</h3>
      <div style={{ background: 'white', padding: '12px', borderRadius: '12px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=200" alt="Handbag" style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
        <div style={{ flex: 1 }}><div style={{ fontWeight: 700 }}>Leather Handbag</div><div style={{ fontSize: '13px', color: '#666' }}>180,000 UGX • Stock: 12 • Sold: 18</div></div>
        <span style={{ background: '#E8F5E9', color: '#0A7A42', padding: '5px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>Active</span>
      </div>
      <div style={{ background: 'white', padding: '12px', borderRadius: '12px', display: 'flex', gap: '10px', alignItems: 'center', marginTop: '10px' }}>
        <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200" alt="Jordan" style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
        <div style={{ flex: 1 }}><div style={{ fontWeight: 700 }}>Jordan 1 Retro</div><div style={{ fontSize: '13px', color: '#666' }}>150,000 UGX • Stock: 5 • Sold: 24</div></div>
        <span style={{ background: '#FFF3E0', color: '#E65100', padding: '5px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>Low Stock</span>
      </div>

      <button onClick={() => alert('Withdraw request sent to MoMo!')} style={{ width: '100%', background: '#FF6B00', color: 'white', border: 'none', padding: '15px', borderRadius: '10px', fontWeight: 800, marginTop: '15px' }}>Withdraw to MoMo →</button>
      <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
        <button onClick={() => router.push('/seller/profile')} style={{ flex: 1, background: 'white', color: '#FF6B00', border: '1px solid #FF6B00', padding: '12px', borderRadius: '10px', fontWeight: 800 }}>View My Profile + Rating</button>
        <button onClick={() => router.push('/')} style={{ flex: 1, background: 'white', color: '#111', border: '1px solid #ddd', padding: '12px', borderRadius: '10px', fontWeight: 700 }}>Back to Home</button>
      </div>
    </div>
  )
}
