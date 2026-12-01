'use client'
import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'

export default function AddProduct() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [oldPrice, setOldPrice] = useState('')
  const [stock, setStock] = useState('1')
  const [desc, setDesc] = useState('')
  const [img, setImg] = useState('')
  const [loading, setLoading] = useState(false)

  // 2 SEPARATE INPUTS - Gallery vs Camera
  const galleryRef = useRef<HTMLInputElement>(null)
  const cameraRef = useRef<HTMLInputElement>(null)

  const handlePhoto = (e: any) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setImg(reader.result as string)
    reader.readAsDataURL(file)
  }

  const saveProduct = () => {
    if (!name.trim() || !price.trim()) {
      alert('Please fill Product Name and Price')
      return
    }
    if (!img) {
      alert('Please add a product photo first - Gallery or Take Photo')
      return
    }
    setLoading(true)
    const newProduct = {
      id: Date.now(),
      name,
      price: Number(price),
      oldPrice: Number(oldPrice) || Number(price),
      stock: Number(stock) || 1,
      desc,
      img,
      loc: 'Nakivale',
      rating: 5.0,
      status: 'pending'
    }
    const saved = localStorage.getItem('vela_products')
    const list = saved ? JSON.parse(saved) : []
    list.push(newProduct)
    localStorage.setItem('vela_products', JSON.stringify(list))
    setLoading(false)
    alert(`✅ "${name}" added! It will show after approval.`)
    router.push('/seller/approval')
  }

  return (
    <div style={{ background: '#FFF7F0', minHeight: '100vh', fontFamily: 'sans-serif', padding: '15px' }}>
      <div onClick={() => router.push('/seller')} style={{ cursor: 'pointer', fontWeight: 700, color: '#FF6B00' }}>← Back to Shop</div>
      <div style={{ textAlign: 'center', marginTop: '10px' }}>
        <div style={{ fontSize: '32px', fontWeight: 900, color: '#FF6B00' }}>VELA<span style={{ color: '#111' }}>.</span></div>
        <h1 style={{ fontSize: '22px', margin: '6px 0 2px' }}>Add Product 🛍️</h1>
        <p style={{ color: '#666', fontSize: '13px' }}>Add one product. Boda will pick it when someone buys.</p>
      </div>

      <div style={{ background: 'white', padding: '18px', borderRadius: '16px', marginTop: '14px', border: '1px solid #FFE8D6' }}>
        <label style={{ fontSize: '13px', fontWeight: 700 }}>Product Photo *</label>

        {/* HIDDEN INPUTS */}
        <input ref={galleryRef} type="file" accept="image/*" onChange={handlePhoto} style={{ display: 'none' }} />
        <input ref={cameraRef} type="file" accept="image/*" capture="environment" onChange={handlePhoto} style={{ display: 'none' }} />

        {/* PREVIEW OR PLACEHOLDER */}
        {img ? (
          <img src={img} alt="Product preview" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', margin: '8px 0 10px' }} />
        ) : (
          <div style={{ border: '2px dashed #FFD9B8', borderRadius: '12px', padding: '20px', textAlign: 'center', margin: '8px 0 10px', background: '#FFF7F0' }}>
            <div style={{ fontSize: '36px' }}>📸</div>
            <div style={{ fontWeight: 700, color: '#FF6B00' }}>No photo yet</div>
            <div style={{ fontSize: '12px', color: '#888' }}>Choose from Gallery or Take Photo below</div>
          </div>
        )}

        {/* 2 BUTTONS - GALLERY + CAMERA */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
          <button type="button" onClick={() => galleryRef.current?.click()} style={{ flex: 1, background: '#FFF7F0', color: '#FF6B00', border: '2px solid #FF6B00', padding: '12px 8px', borderRadius: '10px', fontWeight: 800, fontSize: '14px' }}>📁 Gallery<br /><span style={{ fontSize: '11px', fontWeight: 600, color: '#666' }}>Choose photo</span></button>
          <button type="button" onClick={() => cameraRef.current?.click()} style={{ flex: 1, background: '#FF6B00', color: 'white', border: 'none', padding: '12px 8px', borderRadius: '10px', fontWeight: 800, fontSize: '14px' }}>📸 Take Photo<br /><span style={{ fontSize: '11px', fontWeight: 600, opacity: 0.9 }}>Open camera</span></button>
        </div>
        {img && <button type="button" onClick={() => setImg('')} style={{ width: '100%', background: 'white', color: 'red', border: '1px solid #FFCCCC', padding: '9px', borderRadius: '8px', fontWeight: 700, marginBottom: '14px' }}>Remove Photo ✕</button>}

        <label style={{ fontSize: '13px', fontWeight: 700 }}>Product Name *</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Jordan 1 Retro" style={{ width: '100%', padding: '12px', margin: '6px 0 12px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />

        <div style={{ display: 'flex', gap: '10px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: '13px', fontWeight: 700 }}>Price UGX *</label>
            <input value={price} onChange={e => setPrice(e.target.value)} placeholder="150000" inputMode="numeric" style={{ width: '100%', padding: '12px', margin: '6px 0 12px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: '13px', fontWeight: 700 }}>Old Price (for discount)</label>
            <input value={oldPrice} onChange={e => setOldPrice(e.target.value)} placeholder="220000" inputMode="numeric" style={{ width: '100%', padding: '12px', margin: '6px 0 12px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />
          </div>
        </div>

        <label style={{ fontSize: '13px', fontWeight: 700 }}>Stock - How many do you have?</label>
        <input value={stock} onChange={e => setStock(e.target.value)} placeholder="1" inputMode="numeric" style={{ width: '100%', padding: '12px', margin: '6px 0 12px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box' }} />

        <label style={{ fontSize: '13px', fontWeight: 700 }}>Description</label>
        <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Size, color, condition - e.g. Size 42, New, Black/Red" style={{ width: '100%', padding: '12px', margin: '6px 0 15px', borderRadius: '10px', border: '1px solid #ddd', boxSizing: 'border-box', minHeight: '70px' }} />

        <button onClick={saveProduct} disabled={loading} style={{ width: '100%', background: '#FF6B00', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 800, fontSize: '16px', opacity: loading ? 0.6 : 1 }}>{loading ? 'Adding...' : 'Add Product → Waiting for Approval'}</button>
        <div style={{ textAlign: 'center', marginTop: '10px', fontSize: '12px', color: '#888' }}>Your product will go live after VELA approves your shop.</div>
      </div>
    </div>
  )
}
