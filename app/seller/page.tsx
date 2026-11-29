'use client'
export default function Seller() {
  return (
    <div style={{ background: '#F5F5F5', minHeight: '100vh', fontFamily: 'sans-serif', padding: '15px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: '#0A7A42', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '20px' }}>A</div>
        <div><div style={{ fontWeight: 800 }}>Amina&apos;s Shop ✔️</div><div style={{ fontSize: '12px', color: '#666' }}>Verified Seller • Nakivale</div></div>
        <button style={{ marginLeft: 'auto', background: '#FF9900', color: 'white', border: 'none', padding: '10px 14px', borderRadius: '8px', fontWeight: 800 }}>+ Add Product</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '15px' }}>
        <div style={{ background: '#0A7A42', color: 'white', padding: '15px', borderRadius: '12px' }}><div style={{ fontSize: '12px' }}>Total Sales</div><div style={{ fontSize: '20px', fontWeight: 900 }}>1,250,000 UGX</div><div style={{ fontSize: '12px' }}>+24% this week</div></div>
        <div style={{ background: 'white', padding: '15px', borderRadius: '12px' }}><div style={{ fontSize: '12px' }}>In Escrow (Pending)</div><div style={{ fontSize: '20px', fontWeight: 900, color: '#FF9900' }}>340,000 UGX</div><div style={{ fontSize: '12px' }}>2 orders waiting</div></div>
        <div style={{ background: 'white', padding: '15px', borderRadius: '12px' }}><div style={{ fontSize: '12px' }}>Orders</div><div style={{ fontSize: '20px', fontWeight: 900 }}>42</div></div>
        <div style={{ background: 'white', padding: '15px', borderRadius: '12px' }}><div style={{ fontSize: '12px' }}>Rating</div><div style={{ fontSize: '20px', fontWeight: 900 }}>⭐ 4.9</div></div>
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

      <button onClick={() => alert('Withdraw request sent to MoMo!')} style={{ width: '100%', background: '#0A7A42', color: 'white', border: 'none', padding: '15px', borderRadius: '10px', fontWeight: 800, marginTop: '15px' }}>Withdraw to MoMo →</button>
    </div>
  )
}
