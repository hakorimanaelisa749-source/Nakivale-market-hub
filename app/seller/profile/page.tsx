'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function SellerProfile() {
  const router = useRouter()
  const [shop, setShop] = useState<any>(null)
  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    const s = localStorage.getItem('vela_shop')
    if (s) setShop(JSON.parse(s))
    const p = localStorage.getItem('vela_products')
    if (p) setProducts(JSON.parse(p))
  }, [])

  const shopName = shop?.name || "Elisa's Shop"
  const rating = shop?.rating || 4.8
  const reviews = shop?.reviews || 124

  const chatSeller = () => {
    const firstProduct = products[0]
    router.push(`/chat?seller=${encodeURIComponent(shopName)}&product=${encodeURIComponent(firstProduct?.name || 'Product')}&price=${(firstProduct?.price || 0).toLocaleString()}&img=${encodeURIComponent(firstProduct?.img || '')}`)
  }

  return (
    <div style={{ background: '#FFF7F0', minHeight: '100vh', fontFamily: 'sans-serif', padding: '15px' }}>
      <div onClick={() => router.push('/seller')} style={{ cursor: 'pointer', fontWeight: 700, color: '#FF6B00' }}>← Back to Dashboard</div>

      {/* PROFILE HEADER - SCREEN 8 */}
      <div style={{ background: 'white', padding: '20px', borderRadius: '16px', marginTop: '14px', textAlign: 'center', border: '1px solid #FFE8D6' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: '#FF6B00', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '32px', margin: '0 auto' }}>{shopName.charAt(0)}</div>
        <h1 style={{ fontSize: '21px', margin: '10px 0 2px' }}>{shopName} ✔️</h1>
        <div style={{ fontSize: '13px', color: '#666' }}>Verified Seller • {shop?.district || 'Nakivale'}, {shop?.zone || 'Zone 3'}</div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '12px' }}>
          <span style={{ background: '#E8F5E9', color: '#0A7A42', padding: '5px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>✔️ Verified</span>
          <span style={{ background: '#FFF3E0', color: '#E65100', padding: '5px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>🚚 Fast Delivery</span>
          <span style={{ background: '#FFF7F0', padding: '5px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>🛡️ Escrow Protected</span>
        </div>

        {/* RATING */}
        <div style={{ background: '#FFF7F0', borderRadius: '12px', padding: '14px', marginTop: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
          <div>
            <div style={{ fontSize: '32px', fontWeight: 900, color: '#FF6B00' }}>⭐ {rating}</div>
            <div style={{ fontSize: '12px', color: '#666' }}>{reviews} reviews</div>
          </div>
          <div style={{ textAlign: 'left', fontSize: '12px', lineHeight: '1.8' }}>
            <div>⭐⭐⭐⭐⭐ 82%</div>
            <div>⭐⭐⭐⭐ 12%</div>
            <div>⭐⭐⭐ 4%</div>
            <div>⭐⭐ 1% • ⭐ 1%</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
          <button onClick={() => router.push('/seller/add-product')} style={{ flex: 1, background: '#FF6B00', color: 'white', border: 'none', padding: '12px', borderRadius: '10px', fontWeight: 800 }}>+ Add Product</button>
          <button onClick={chatSeller} style={{ flex: 1, background: 'white', color: '#FF6B00', border: '2px solid #FF6B00', padding: '10px', borderRadius: '10px', fontWeight: 800 }}>💬 Chat Seller</button>
        </div>
      </div>

      {/* REVIEWS */}
      <h3 style={{ margin: '16px 0 8px' }}>What buyers say</h3>
      <div style={{ background: 'white', padding: '12px', borderRadius: '12px' }}>
        <div style={{ fontWeight: 700, fontSize: '13px' }}>⭐⭐⭐⭐⭐ John K. • Nakivale</div>
        <div style={{ fontSize: '13px', color: '#555', marginTop: '4px' }}>"Jordan arrived in 30 mins, original, Boda was fast. Trusted seller!"</div>
      </div>
      <div style={{ background: 'white', padding: '12px', borderRadius: '12px', marginTop: '8px' }}>
        <div style={{ fontWeight: 700, fontSize: '13px' }}>⭐⭐⭐⭐⭐ Amina M. • Kampala</div>
        <div style={{ fontSize: '13px', color: '#555', marginTop: '4px' }}>"Handbag is exactly like photo. Escrow made me feel safe."</div>
      </div>

      {/* PRODUCTS OF THIS SELLER */}
      <h3 style={{ margin: '16px 0 8px' }}>Products from this shop ({products.length})</h3>
      {products.length === 0 ? (
        <div style={{ background: 'white', padding: '16px', borderRadius: '12px', textAlign: 'center', color: '#888', fontSize: '13px' }}>No products yet. Add your first product.</div>
      ) : products.map((p: any) => (
        <div key={p.id} onClick={() => router.push(`/product/${p.id}`)} style={{ background: 'white', padding: '12px', borderRadius: '12px', display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '8px', cursor: 'pointer' }}>
          <img src={p.img} alt={p.name} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
          <div style={{ flex: 1 }}><div style={{ fontWeight: 700 }}>{p.name}</div><div style={{ fontSize: '13px', color: '#FF6B00', fontWeight: 800 }}>{p.price?.toLocaleString()} UGX</div></div>
          <button onClick={(e) => { e.stopPropagation(); router.push('/tracking') }} style={{ background: '#FFF3E0', color: '#E65100', border: 'none', padding: '8px 10px', borderRadius: '8px', fontWeight: 800, fontSize: '12px' }}>Track Boda →</button>
        </div>
      ))}
    </div>
  )
}
