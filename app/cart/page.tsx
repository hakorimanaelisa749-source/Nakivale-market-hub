'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Cart() {
  const router = useRouter()
  const [items, setItems] = useState<any[]>([])

  // Load real cart from home page
  useEffect(() => {
    const saved = localStorage.getItem('vela_cart')
    if (saved) {
      const raw = JSON.parse(saved)
      // Group same products together into qty
      const grouped: any[] = []
      raw.forEach((p: any) => {
        const found = grouped.find(i => i.id === p.id)
        if (found) found.qty += 1
        else grouped.push({ ...p, qty: 1 })
      })
      setItems(grouped)
    }
  }, [])

  const save = (newItems: any[]) => {
    setItems(newItems)
    // Save back to storage, expanded by qty
    const expanded: any[] = []
    newItems.forEach(i => { for(let k=0;k<i.qty;k++) expanded.push(i) })
    localStorage.setItem('vela_cart', JSON.stringify(expanded))
  }

  const add = (id: number) => save(items.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i))
  const minus = (id: number) => save(items.map(i => i.id === id && i.qty > 1 ? { ...i, qty: i.qty - 1 } : i))
  const remove = (id: number) => save(items.filter(i => i.id !== id))

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const delivery = items.length > 0 ? 10000 : 0
  const total = subtotal + delivery

  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh', fontFamily: 'sans-serif', padding: '15px' }}>
      <div onClick={() => router.push('/')} style={{ cursor: 'pointer', fontWeight: 700, color: '#0A7A42', marginBottom: '10px' }}>← Back to Shop</div>
      <h1 style={{ fontSize: '22px' }}>My Cart 🛒 <span style={{ color: '#0A7A42' }}>({items.length})</span></h1>
      <p style={{ color: '#666', fontSize: '13px' }}>Money stays in Escrow until you receive</p>

      {items.length === 0 && <div style={{ background: 'white', padding: '30px', textAlign: 'center', borderRadius: '12px', marginTop: '20px' }}>Your cart is empty. <span onClick={() => router.push('/')} style={{ color: '#0A7A42', fontWeight: 800, cursor: 'pointer' }}>Go shop!</span></div>}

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
          <button onClick={() => router.push('/checkout')} style={{ width: '100%', background: '#FF9900', color: 'white', border: 'none', padding: '14px', borderRadius: '10px', fontWeight: 800, marginTop: '12px', fontSize: '16px' }}>Checkout with MoMo Escrow →</button>
        </div>
      )}
    </div>
  )
}
