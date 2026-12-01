'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

const products = [
  { id: 1, name: 'Jordan 1 Retro - Nakivale', price: 150000, oldPrice: 220000, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', loc: 'Nakivale', rating: 4.8 },
  { id: 2, name: 'Leather Handbag - Premium', price: 180000, oldPrice: 250000, img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400', loc: 'Kampala', rating: 4.9 },
  { id: 3, name: 'Samsung Galaxy A14', price: 420000, oldPrice: 550000, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400', loc: 'Mbarara', rating: 4.7 },
  { id: 4, name: 'Smart TV 32 inch', price: 550000, oldPrice: 680000, img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400', loc: 'Nakivale', rating: 4.6 },
  { id: 5, name: 'Mosquito Net - Double', price: 35000, oldPrice: 50000, img: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=400', loc: 'Nakivale', rating: 4.8 },
  { id: 6, name: 'Sneakers Air Max', price: 120000, oldPrice: 180000, img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400', loc: 'Kampala', rating: 4.5 },
]

export default function Home() {
  const router = useRouter()
  const [cart, setCart] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')
  const [userLetter, setUserLetter] = useState('U')
  const [userName, setUserName] = useState('')
  const [shopPhoto, setShopPhoto] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [selected, setSelected] = useState<any>(null)

  useEffect(() => {
    const savedCart = localStorage.getItem('vela_cart')
    if (savedCart) setCart(JSON.parse(savedCart))

    // FIX: Never use phone as name. Phone starts with 0 and is all numbers.
    const isPhoneNumber = (s: string) => {
      const clean = s.replace(/[\s+]/g, '')
      return /^0\d{8,}$/.test(clean) || /^\+256\d{8,}$/.test(clean)
    }

    let finalName = ''
    let finalPhoto = ''

    // 1. Try SHOP name first - Elisa electronics -> E
    const savedShop = localStorage.getItem('vela_shop')
    if (savedShop) {
      const shop = JSON.parse(savedShop)
      if (shop.name && !isPhoneNumber(shop.name)) finalName = shop.name
      if (shop.photo) finalPhoto = shop.photo
    }

    // 2. Try USER name - only if it is NOT a phone number
    const savedUser = localStorage.getItem('vela_user')
    if (savedUser) {
      const u = JSON.parse(savedUser)
      if (!finalName && u.name && !isPhoneNumber(u.name)) finalName = u.name
      // If user name is phone, ignore it - keep shop name
      setIsLoggedIn(true)
    }

    if (finalName) {
      setUserName(finalName)
      setUserLetter(finalName.charAt(0).toUpperCase()) // Elisa -> E, not 0/O
    }
    if (finalPhoto) setShopPhoto(finalPhoto)
  }, [])

  const addToCart = (p: any) => {
    const newCart = [...cart, p]
    setCart(newCart)
    localStorage.setItem('vela_cart', JSON.stringify(newCart))
  }

  const handleAvatarClick = () => {
    if (isLoggedIn) {
      router.push('/seller')
    } else {
      router.push('/login')
    }
  }

  const handleSellClick = () => {
    if (isLoggedIn) {
      router.push('/seller')
    } else {
      router.push('/sign-up?type=seller')
    }
  }

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = cat === 'All' || p.name.toLowerCase().includes(cat.toLowerCase())
    return matchSearch && matchCat
  })

  return (
    <div style={{ background: '#FFF7F0', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      {/* HEADER - ORANGE */}
      <div style={{ background: 'white', padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '10px', position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <div style={{ fontSize: '26px', fontWeight: 900, color: '#FF6B00' }}>VELA<span style={{ color: '#111' }}>.</span></div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search Jordan, handbag..." style={{ flex: 1, padding: '10px', borderRadius: '20px', border: '1px solid #FFD9B8', outline: 'none', background: '#FFF7F0' }} />
        <div onClick={() => router.push('/cart')} style={{ position: 'relative', fontSize: '22px', cursor: 'pointer' }}>🛒{cart.length > 0 && <span style={{ position: 'absolute', top: -8, right: -8, background: '#FF6B00', color: 'white', fontSize: '11px', padding: '2px 6px', borderRadius: '10px' }}>{cart.length}</span>}</div>
        <div onClick={handleAvatarClick} style={{ width: '32px', height: '32px', borderRadius: '50%', background: isLoggedIn ? '#FF6B00' : '#111', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, cursor: 'pointer' }}>{isLoggedIn ? userLetter : '👤'}</div>
      </div>

      {/* HERO - SCREEN 1 - BUY OR SELL */}
      <div style={{ background: 'linear-gradient(135deg,#FF6B00,#FF9900)', color: 'white', padding: '25px 20px', margin: '12px', borderRadius: '16px' }}>
        <h1 style={{ fontSize: '24px', lineHeight: '1.2' }}>{userName && isLoggedIn ? `Welcome back, ${userName}!` : 'Buy Safe in Nakivale.'}<br />{userName && isLoggedIn ? 'Ready to sell or buy today?' : 'Pay with MoMo Escrow.'}</h1>
        <p style={{ opacity: 0.9, margin: '10px 0', fontSize: '14px' }}>Money stays safe until you receive your product.</p>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => window.scrollTo({ top: 550, behavior: 'smooth' })} style={{ flex: 1, background: 'white', color: '#FF6B00', border: 'none', padding: '14px 10px', borderRadius: '10px', fontWeight: 800 }}>🛍️ Buy on VELA</button>
          <button onClick={handleSellClick} style={{ flex: 1, background: '#111', color: 'white', border: 'none', padding: '14px 10px', borderRadius: '10px', fontWeight: 800 }}>🏪 Sell on VELA →</button>
        </div>
        <div style={{ textAlign: 'center', marginTop: '10px', fontSize: '12px', opacity: 0.9 }}>
          Already a seller? <span onClick={() => router.push('/login')} style={{ textDecoration: 'underline', fontWeight: 800, cursor: 'pointer' }}>Sign In to your Shop</span>
        </div>
      </div>

      {/* SELL BANNER */}
      <div style={{ margin: '0 12px 12px', padding: '16px', background: 'white', borderRadius: '14px', display: 'flex', gap: '12px', alignItems: 'center', border: '1px solid #FFE8D6' }}>
        <div style={{ fontSize: '32px' }}>🏪</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: '15px' }}>Have something to sell?</div>
          <div style={{ fontSize: '13px', color: '#666' }}>Open your shop in 2 minutes. Boda picks, VELA pays you.</div>
        </div>
        <button onClick={handleSellClick} style={{ background: '#FF6B00', color: 'white', border: 'none', padding: '10px 14px', borderRadius: '8px', fontWeight: 800, whiteSpace: 'nowrap' }}>Start Selling →</button>
      </div>

      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', padding: '0 12px' }}>
        <span style={{ background: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>✅ MoMo Escrow</span>
        <span style={{ background: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>🚚 Delivery Today</span>
        <span style={{ background: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>✔️ Verified Sellers</span>
      </div>

      {/* CATEGORIES */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', padding: '15px 12px' }}>
        {['All', 'Jordan', 'Handbag', 'Phone', 'TV', 'Net'].map(c => (
          <button key={c} onClick={() => setCat(c)} style={{ background: cat === c ? '#FF6B00' : 'white', color: cat === c ? 'white' : '#111', border: '1px solid #FFE8D6', padding: '8px 16px', borderRadius: '20px', whiteSpace: 'nowrap', fontWeight: 600 }}>{c}</button>
        ))}
      </div>

      {/* PRODUCTS GRID */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '4px', padding: '0 4px 30px' }}>
        {filtered.map(p => (
          <div key={p.id} style={{ background: 'white', borderRadius: '6px', overflow: 'hidden', border: '1px solid #FFE8D6' }}>
            <img onClick={() => setSelected(p)} src={p.img} alt={p.name} style={{ width: '100%', height: '70px', objectFit: 'cover', cursor: 'pointer', display: 'block' }} />
            <div style={{ padding: '4px' }}>
              <div onClick={() => setSelected(p)} style={{ fontSize: '9px', fontWeight: 600, lineHeight: '11px', height: '22px', overflow: 'hidden', cursor: 'pointer' }}>{p.name}</div>
              <div style={{ fontSize: '8px', color: '#FF6B00' }}>⭐ {p.rating} • {p.loc}</div>
              <div style={{ margin: '2px 0' }}><span style={{ color: '#FF6B00', fontWeight: 900, fontSize: '10px' }}>{p.price.toLocaleString()}</span> <span style={{ color: '#999', textDecoration: 'line-through', fontSize: '8px' }}>{p.oldPrice.toLocaleString()}</span></div>
              <div style={{ background: '#FFF3E0', color: '#E65100', fontSize: '8px', padding: '1px 3px', borderRadius: '3px', display: 'inline-block', fontWeight: 700 }}>-{Math.round((1 - p.price / p.oldPrice) * 100)}%</div>
              <button onClick={() => addToCart(p)} style={{ display: 'block', width: '100%', marginTop: '4px', background: '#FF6B00', color: 'white', border: 'none', padding: '4px 2px', borderRadius: '4px', fontWeight: 700, fontSize: '9px' }}>Add +</button>
            </div>
          </div>
        ))}
      </div>

      {/* BIG IMAGE POPUP */}
      {selected && (
        <div onClick={() => setSelected(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <button onClick={() => setSelected(null)} style={{ position: 'absolute', top: '16px', right: '16px', background: 'white', width: '38px', height: '38px', borderRadius: '50%', border: 'none', fontWeight: 'bold', fontSize: '18px' }}>X</button>
          <img src={selected.img} alt={selected.name} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '100%', maxHeight: '65vh', borderRadius: '14px', objectFit: 'contain' }} />
          <div onClick={(e) => e.stopPropagation()} style={{ background: 'white', width: '100%', maxWidth: '420px', borderRadius: '14px', padding: '16px', marginTop: '12px', textAlign: 'center' }}>
            <div style={{ fontWeight: 800, fontSize: '17px' }}>{selected.name}</div>
            <div style={{ fontSize: '13px', color: '#666', margin: '4px 0' }}>⭐ {selected.rating} • {selected.loc} • MoMo Escrow Protected</div>
            <div style={{ fontWeight: 900, color: '#FF6B00', fontSize: '22px', margin: '6px 0' }}>{selected.price.toLocaleString()} UGX <span style={{ color: '#999', textDecoration: 'line-through', fontSize: '14px', fontWeight: 400 }}>{selected.oldPrice.toLocaleString()}</span></div>
            <button onClick={() => { addToCart(selected); setSelected(null); }} style={{ width: '100%', background: '#FF6B00', color: 'white', border: 'none', padding: '13px', borderRadius: '10px', fontWeight: 800 }}>Add to Cart - Buy Safe</button>
            <button onClick={() => router.push(`/product/${selected.id}`)} style={{ width: '100%', background: 'white', color: '#FF6B00', border: '2px solid #FF6B00', padding: '11px', borderRadius: '10px', fontWeight: 800, marginTop: '8px' }}>View Full Details →</button>
          </div>
        </div>
      )}

      {/* Founder - FIXED: No more /elisa.jpg broken O, now uses your shop photo + E letter */}
      <div style={{ margin: '0 12px 20px', padding: '16px', background: 'white', borderRadius: '12px', display: 'flex', gap: '14px', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
        {shopPhoto ? (
          <img src={shopPhoto} alt={userName} style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
        ) : (
          <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: '#FF6B00', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '30px', flexShrink: 0 }}>{userLetter}</div>
        )}
        <div>
          <div style={{ fontWeight: 800, fontSize: '15px' }}>Founded by {userName || 'Elisa H.'} in Nakivale</div>
          <div style={{ fontSize: '13px', color: '#555', margin: '6px 0' }}>Vela Shop Online is run by a real person in Nakivale. Real items, real people, fair prices.</div>
          <div onClick={() => router.push('/about')} style={{ color: '#FF6B00', fontWeight: 700, fontSize: '13px', cursor: 'pointer' }}>More about {userName || 'Elisa'} →</div>
        </div>
      </div>

      <div style={{ textAlign: 'center', padding: '20px', fontSize: '12px', color: '#888' }}>VELA - Nakivale Market Hub • Safe with MoMo Escrow</div>
    </div>
  )
}
