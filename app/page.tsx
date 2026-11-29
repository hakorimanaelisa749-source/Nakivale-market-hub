'use client'
import { useState } from 'react'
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

  const addToCart = (p: any) => {
    const newCart = [...cart, p]
    setCart(newCart)
    localStorage.setItem('vela_cart', JSON.stringify(newCart))
  }

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = cat === 'All' || p.name.toLowerCase().includes(cat.toLowerCase())
    return matchSearch && matchCat
  })

  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      {/* TOP BAR */}
      <div style={{ background: 'white', padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '10px', position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <div style={{ fontSize: '26px', fontWeight: 900, color: '#0A7A42' }}>VELA<span style={{ color: '#FF9900' }}>.</span></div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search Jordan, handbag..." style={{ flex: 1, padding: '10px', borderRadius: '20px', border: '1px solid #ddd', outline: 'none' }} />
        <div onClick={() => router.push('/cart')} style={{ position: 'relative', fontSize: '22px', cursor: 'pointer' }}>🛒{cart.length > 0 && <span style={{ position: 'absolute', top: -8, right: -8, background: '#FF9900', color: 'white', fontSize: '11px', padding: '2px 6px', borderRadius: '10px' }}>{cart.length}</span>}</div>
        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#0A7A42', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>U</div>
      </div>

      {/* HERO */}
      <div style={{ background: 'linear-gradient(135deg,#0A7A42,#06532E)', color: 'white', padding: '25px 20px', margin: '12px', borderRadius: '16px' }}>
        <h1 style={{ fontSize: '24px', lineHeight: '1.2' }}>Buy Safe in Nakivale.<br />Pay with MoMo Escrow.</h1>
        <p style={{ opacity: 0.9, margin: '10px 0', fontSize: '14px' }}>Money stays safe until you receive your product.</p>
        <button style={{ background: '#FF9900', color: 'white', border: 'none', padding: '12px 20px', borderRadius: '8px', fontWeight: 800 }}>Shop Now ↓</button>
        <button style={{ background: 'white', color: '#0A7A42', border: 'none', padding: '12px 20px', borderRadius: '8px', fontWeight: 700, marginLeft: '8px' }}>How Escrow Works</button>
      </div>

      {/* TRUST */}
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', padding: '0 12px' }}>
        <span style={{ background: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>✅ MoMo Escrow</span>
        <span style={{ background: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>🚚 Delivery Today</span>
        <span style={{ background: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>✔️ Verified Sellers</span>
      </div>

      {/* CATEGORIES */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', padding: '15px 12px' }}>
        {['All', 'Jordan', 'Handbag', 'Phone', 'TV', 'Net'].map(c => (
          <button key={c} onClick={() => setCat(c)} style={{ background: cat === c ? '#0A7A42' : 'white', color: cat === c ? 'white' : '#111', border: '1px solid #eee', padding: '8px 16px', borderRadius: '20px', whiteSpace: 'nowrap', fontWeight: 600 }}>{c}</button>
        ))}
      </div>

      {/* PRODUCTS */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', padding: '0 12px 30px' }}>
        {filtered.map(p => (
          <div key={p.id} style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <img onClick={() => router.push(`/product/${p.id}`)} src={p.img} alt={p.name} style={{ width: '100%', height: '150px', objectFit: 'cover', cursor: 'pointer' }} />
            <div style={{ padding: '10px' }}>
              <div onClick={() => router.push(`/product/${p.id}`)} style={{ fontSize: '13px', fontWeight: 600, height: '32px', overflow: 'hidden', cursor: 'pointer' }}>{p.name}</div>
              <div style={{ fontSize: '12px', color: '#FF9900' }}>⭐ {p.rating} • {p.loc}</div>
              <div style={{ margin: '5px 0' }}><span style={{ color: '#0A7A42', fontWeight: 900 }}>{p.price.toLocaleString()} UGX</span> <span style={{ color: '#999', textDecoration: 'line-through', fontSize: '12px' }}>{p.oldPrice.toLocaleString()}</span></div>
              <div style={{ background: '#FFF3E0', color: '#E65100', fontSize: '11px', padding: '3px 6px', borderRadius: '5px', display: 'inline-block', fontWeight: 700 }}>-{Math.round((1 - p.price / p.oldPrice) * 100)}% OFF</div>
              <button onClick={() => addToCart(p)} style={{ display: 'block', width: '100%', marginTop: '8px', background: '#0A7A42', color: 'white', border: 'none', padding: '9px', borderRadius: '8px', fontWeight: 700 }}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', padding: '20px', fontSize: '12px', color: '#888' }}>VELA - Nakivale Market Hub • Safe with MoMo Escrow</div>
    </div>
  )
}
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

  useEffect(() => {
    const savedCart = localStorage.getItem('vela_cart')
    if (savedCart) setCart(JSON.parse(savedCart))
    const savedUser = localStorage.getItem('vela_user')
    if (savedUser) {
      const u = JSON.parse(savedUser)
      const name = u.name || u.phone || 'U'
      setUserName(name)
      setUserLetter(name.charAt(0).toUpperCase())
    }
  }, [])

  const addToCart = (p: any) => {
    const newCart = [...cart, p]
    setCart(newCart)
    localStorage.setItem('vela_cart', JSON.stringify(newCart))
  }

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = cat === 'All' || p.name.toLowerCase().includes(cat.toLowerCase())
    return matchSearch && matchCat
  })

  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <div style={{ background: 'white', padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '10px', position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <div style={{ fontSize: '26px', fontWeight: 900, color: '#0A7A42' }}>VELA<span style={{ color: '#FF9900' }}>.</span></div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search Jordan, handbag..." style={{ flex: 1, padding: '10px', borderRadius: '20px', border: '1px solid #ddd', outline: 'none' }} />
        <div onClick={() => router.push('/cart')} style={{ position: 'relative', fontSize: '22px', cursor: 'pointer' }}>🛒{cart.length > 0 && <span style={{ position: 'absolute', top: -8, right: -8, background: '#FF9900', color: 'white', fontSize: '11px', padding: '2px 6px', borderRadius: '10px' }}>{cart.length}</span>}</div>
        <div onClick={() => router.push('/login')} style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#0A7A42', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, cursor: 'pointer' }}>{userLetter}</div>
      </div>

      <div style={{ background: 'linear-gradient(135deg,#0A7A42,#06532E)', color: 'white', padding: '25px 20px', margin: '12px', borderRadius: '16px' }}>
        <h1 style={{ fontSize: '24px', lineHeight: '1.2' }}>{userName ? `Welcome back, ${userName}!` : 'Buy Safe in Nakivale.'}<br />{userName ? 'Ready to sell or buy today?' : 'Pay with MoMo Escrow.'}</h1>
        <p style={{ opacity: 0.9, margin: '10px 0', fontSize: '14px' }}>Money stays safe until you receive your product.</p>
        <button onClick={() => window.scrollTo({ top: 500, behavior: 'smooth' })} style={{ background: '#FF9900', color: 'white', border: 'none', padding: '12px 20px', borderRadius: '8px', fontWeight: 800 }}>Buy Now ↓</button>
        <button onClick={() => router.push('/sign-up')} style={{ background: 'white', color: '#0A7A42', border: 'none', padding: '12px 20px', borderRadius: '8px', fontWeight: 800, marginLeft: '8px' }}>Sell on VELA →</button>
      </div>

      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', padding: '0 12px' }}>
        <span style={{ background: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>✅ MoMo Escrow</span>
        <span style={{ background: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>🚚 Delivery Today</span>
        <span style={{ background: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 600 }}>✔️ Verified Sellers</span>
      </div>

      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', padding: '15px 12px' }}>
        {['All', 'Jordan', 'Handbag', 'Phone', 'TV', 'Net'].map(c => (
          <button key={c} onClick={() => setCat(c)} style={{ background: cat === c ? '#0A7A42' : 'white', color: cat === c ? 'white' : '#111', border: '1px solid #eee', padding: '8px 16px', borderRadius: '20px', whiteSpace: 'nowrap', fontWeight: 600 }}>{c}</button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', padding: '0 12px 30px' }}>
        {filtered.map(p => (
          <div key={p.id} style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
            <img onClick={() => router.push(`/product/${p.id}`)} src={p.img} alt={p.name} style={{ width: '100%', height: '150px', objectFit: 'cover', cursor: 'pointer' }} />
            <div style={{ padding: '10px' }}>
              <div onClick={() => router.push(`/product/${p.id}`)} style={{ fontSize: '13px', fontWeight: 600, height: '32px', overflow: 'hidden', cursor: 'pointer' }}>{p.name}</div>
              <div style={{ fontSize: '12px', color: '#FF9900' }}>⭐ {p.rating} • {p.loc}</div>
              <div style={{ margin: '5px 0' }}><span style={{ color: '#0A7A42', fontWeight: 900 }}>{p.price.toLocaleString()} UGX</span> <span style={{ color: '#999', textDecoration: 'line-through', fontSize: '12px' }}>{p.oldPrice.toLocaleString()}</span></div>
              <div style={{ background: '#FFF3E0', color: '#E65100', fontSize: '11px', padding: '3px 6px', borderRadius: '5px', display: 'inline-block', fontWeight: 700 }}>-{Math.round((1 - p.price / p.oldPrice) * 100)}% OFF</div>
              <button onClick={() => addToCart(p)} style={{ display: 'block', width: '100%', marginTop: '8px', background: '#0A7A42', color: 'white', border: 'none', padding: '9px', borderRadius: '8px', fontWeight: 700 }}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', padding: '20px', fontSize: '12px', color: '#888' }}>VELA - Nakivale Market Hub • Safe with MoMo Escrow</div>
    </div>
  )
}

