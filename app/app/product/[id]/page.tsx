'use client'
import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'

const products = [
  { id: 1, name: 'Jordan 1 Retro - Nakivale', price: 150000, oldPrice: 220000, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', loc: 'Nakivale', rating: 4.8, desc: 'Original Jordan 1 Retro, strong sole, comfortable for daily wear. Delivery today in Nakivale. Verified seller, money protected by MoMo Escrow.', seller: "Amina's Shop" },
  { id: 2, name: 'Leather Handbag - Premium', price: 180000, oldPrice: 250000, img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800', loc: 'Kampala', rating: 4.9, desc: 'Original leather, strong zip, fits phone, wallet and keys. Delivery today in Nakivale. Verified seller, money protected by MoMo Escrow.', seller: "Amina's Shop" },
  { id: 3, name: 'Samsung Galaxy A14', price: 420000, oldPrice: 550000, img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800', loc: 'Mbarara', rating: 4.7, desc: 'Samsung Galaxy A14, good battery, clear camera. Tested before delivery. Verified seller, money protected by MoMo Escrow.', seller: "Amina's Shop" },
  { id: 4, name: 'Smart TV 32 inch', price: 550000, oldPrice: 680000, img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800', loc: 'Nakivale', rating: 4.6, desc: 'Smart TV 32 inch, HD, with remote and warranty. Delivery and setup in Nakivale. Verified seller, money protected by MoMo Escrow.', seller: "Amina's Shop" },
  { id: 5, name: 'Mosquito Net - Double', price: 35000, oldPrice: 50000, img: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800', loc: 'Nakivale', rating: 4.8, desc: 'Double mosquito net, strong and long lasting. Protect your family. Delivery today in Nakivale.', seller: "Amina's Shop" },
  { id: 6, name: 'Sneakers Air Max', price: 120000, oldPrice: 180000, img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800', loc: 'Kampala', rating: 4.5, desc: 'Air Max Sneakers, light and comfortable. All sizes available. Delivery today in Nakivale.', seller: "Amina's Shop" },
]

export default function Product() {
  const router = useRouter()
  const params = useParams()
  const id = params.id
  const [product, setProduct] = useState<any>(products[1])

  useEffect(() => {
    // 1. Try default products (id = 1,2,3...)
    let found: any = products.find(p => String(p.id) === String(id))
    // 2. Try seller products (id can be long like 123456789)
    if (!found) {
      const saved = localStorage.getItem('vela_products')
      if (saved) {
        const sellerProducts = JSON.parse(saved)
        found = sellerProducts.find((p: any) => String(p.id) === String(id))
      }
    }
    if (found) setProduct(found)
    // 3. Try shop name for seller name
    const s = localStorage.getItem('vela_shop')
    if (s) {
      const shop = JSON.parse(s)
      if (shop.name && found && !found.seller) {
        setProduct({ ...found, seller: shop.name })
      }
    }
  }, [id])

  const [qty, setQty] = useState(1)
  const price = product.price || 0
  const oldPrice = product.oldPrice || product.price || 0
  const sellerName = product.seller || product.shopName || "Amina's Shop"

  const addToCart = () => {
    const saved = JSON.parse(localStorage.getItem('vela_cart') || '[]')
    for(let i=0;i<qty;i++) saved.push(product)
    localStorage.setItem('vela_cart', JSON.stringify(saved))
    router.push('/cart')
  }

  const buyNow = () => {
    addToCart()
    router.push('/checkout')
  }

  const chatSeller = () => {
    // FIXED: No &img= in link - photo is loaded by Chat page from storage, so link stays short
    router.push(`/chat?seller=${encodeURIComponent(sellerName)}&product=${encodeURIComponent(product.name)}&price=${price.toLocaleString()}`)
  }

  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh', fontFamily: 'sans-serif', paddingBottom: '90px' }}>
      <div style={{ background: 'white', padding: '12px 15px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <span onClick={() => router.push('/')} style={{ fontSize: '20px', cursor: 'pointer' }}>←</span>
        <span style={{ fontWeight: 800 }}>Product Details</span>
        <span onClick={() => router.push('/cart')} style={{ marginLeft: 'auto', cursor: 'pointer' }}>❤️ 🛒</span>
      </div>

      <img src={product.img} alt={product.name} style={{ width: '100%', height: '320px', objectFit: 'cover' }} />

      <div style={{ background: 'white', padding: '15px', marginTop: '8px' }}>
        <div style={{ background: '#FF9900', color: 'white', display: 'inline-block', padding: '4px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 700 }}>-{oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0}% OFF TODAY</div>
        <h1 style={{ fontSize: '20px', margin: '10px 0 5px' }}>{product.name}</h1>
        <div style={{ color: '#FF9900', fontSize: '14px' }}>⭐ {product.rating || 4.8} (128 reviews) • {product.loc || 'Nakivale'}</div>
        <div style={{ marginTop: '10px' }}>
          <span style={{ fontSize: '24px', color: '#0A7A42', fontWeight: 900 }}>{price.toLocaleString()} UGX</span>
          <span style={{ textDecoration: 'line-through', color: '#999', marginLeft: '8px' }}>{oldPrice.toLocaleString()} UGX</span>
        </div>
        <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.5' }}>{product.desc || 'Good quality product. Delivery today in Nakivale. Verified seller, money protected by MoMo Escrow.'}</p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '15px' }}>
          <span style={{ fontWeight: 700 }}>Quantity:</span>
          <button onClick={() => qty > 1 && setQty(qty - 1)} style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #ddd', background: 'white' }}>-</button>
          <span style={{ fontWeight: 800 }}>{qty}</span>
          <button onClick={() => setQty(qty + 1)} style={{ width: '32px', height: '32px', borderRadius: '50%', border: 'none', background: '#0A7A42', color: 'white' }}>+</button>
          <span style={{ marginLeft: 'auto', fontWeight: 800 }}>Total: {(price * qty).toLocaleString()} UGX</span>
        </div>
      </div>

      <div style={{ background: 'white', padding: '15px', marginTop: '8px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#0A7A42', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{sellerName.charAt(0)}</div>
        <div><div style={{ fontWeight: 700 }}>{sellerName} ✔️ Verified</div><div style={{ fontSize: '12px', color: '#666' }}>98% Positive • Nakivale Zone 2</div></div>
        <button onClick={chatSeller} style={{ marginLeft: 'auto', border: '1px solid #0A7A42', color: '#0A7A42', background: 'white', padding: '8px 12px', borderRadius: '8px', fontWeight: 700 }}>Chat Seller</button>
      </div>

      <div style={{ background: '#E8F5E9', padding: '12px', margin: '10px 15px', borderRadius: '10px', fontSize: '13px', fontWeight: 600 }}>🔒 MoMo Escrow: Your money is held safe until you confirm you got it.</div>

      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'white', padding: '12px', display: 'flex', gap: '10px', boxShadow: '0 -2px 10px rgba(0,0,0,0.1)' }}>
        <button onClick={addToCart} style={{ flex: 1, background: 'white', border: '2px solid #0A7A42', color: '#0A7A42', padding: '13px', borderRadius: '10px', fontWeight: 800 }}>Add to Cart</button>
        <button onClick={buyNow} style={{ flex: 1, background: '#FF9900', border: 'none', color: 'white', padding: '13px', borderRadius: '10px', fontWeight: 800 }}>Buy Now →</button>
      </div>
    </div>
  )
}
