'use client'
import { useState } from 'react'

export default function Cart() {
  const [items, setItems] = useState([
    { id: 1, name: 'Leather Handbag - Premium', price: 180000, oldPrice: 250000, qty: 1, img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400' },
    { id: 2, name: 'Jordan 1 Retro - Nakivale', price: 150000, oldPrice: 220000, qty: 1, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400' },
  ])

  const add = (id: number) => setItems(items.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i))
  const minus = (id: number) => setItems(items.map(i => i.id === id && i.qty > 1 ? { ...i, qty: i.qty - 1 } : i))
  const remove = (id: number) => setItems(items.filter(i => i.id !== id))

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const delivery = 10000
  const total = subtotal + delivery

  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh', fontFamily: 'sans-serif', padding: '15px' }}>
      <h1 style={{ fontSize: '22px' }}>My Cart 🛒 <span style={{ color: '#0A7A42' }}>({items.length})</span></h1>
      <p style={{ color: '#666', fontSize: '13px' }}>Money stays in Escrow until you receive</p>

      {items.length === 0 && <div style={{ background: 'white', padding: '30px', textAlign: 'center', borderRadius: '12px', marginTop: '20px' }}>Your cart is empty. Go shop!</div>}

      {items.map(item => (
        <div key={item.id} style={{ background: 'white', display: 'flex', gap: '12px', padding: '12px', borderRadius: '12px', marginTop: '12px' }}>
          <img src={item.img} alt={item.name} style={{ width: '80px', height: '80px', borderRadius: '10px', objectFit: 'cover' }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: '14px' }}>{item.name}</div>
            <div><span style={{ color: '#0A7A42', fontWeight: 900 }}>{item.price.toLocaleString()} UGX</span> <span style={{ textDecoration: 'line-through', color: '#999', fontSize: '12px' }}>{item.oldPrice.toLocaleString()}</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '8px' }}>
              <button onClick={() => minus(item.id)} style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #ddd', background: 'white' }}>-</button>
              <span style={{ fontWeight: 800 }}>{item.qty}</span>
              <button onClick={() => add(item.id)} style={{ width: '28px', height: '28px', borderRadius: '50%', border: 'none', background: '#0A7A42', color: 'white' }}>+</button>
              <span onClick={() => remove(item.id)} style={{ color: 'red', fontSize: '12px', marginLeft: 'auto', cursor: 'pointer' }}>Remove ✕</span>
            </div>
          </div>
        </div>
      ))}

      {items.length > 0 && (
        <div style={{ background: 'white', padding: '15px', borderRadius: '12px', marginTop: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}><span>Subtotal</span><span>{subtotal.toLocaleString()} UGX</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}><span>Delivery</span><span>{delivery.toLocaleString()} UGX</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 900, fontSize: '17px', borderTop: '1px solid #eee', paddingTop: '10px' }}><span>Total</span><span style={{ color: '#0A7A42' }}>{total.toLocaleString()} UGX</span></div>
          <div style={{ background: '#FFF3E0', padding: '10px', borderRadius: '8px', fontSize: '12px', marginTop: '10px', color: '#E65100', fontWeight: 700 }}>🔒 You save {(items.reduce((s, i) => s + (i.oldPrice - i.price) * i.qty, 0)).toLocaleString()} UGX today!</div>
          <button onClick={() => alert('Going to MoMo Escrow Checkout - Total ' + total.toLocaleString())} style={{ width: '100%', background: '#FF9900', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 800, marginTop: '12px', fontSize: '16px' }}>Checkout with MoMo Escrow →</button>
        </div>
      )}
    </div>
  )
}
