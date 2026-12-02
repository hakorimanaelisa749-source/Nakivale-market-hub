'use client'
import { useState, useEffect, useRef, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

function ChatPage() {
  const router = useRouter()
  const params = useSearchParams()

  const [seller, setSeller] = useState("Amina's Shop")
  const [product, setProduct] = useState('Leather Handbag - Premium')
  const [price, setPrice] = useState('180,000')
  const [img, setImg] = useState('https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400')
  const [messages, setMessages] = useState<any[]>([])
  const [text, setText] = useState('')
  const [loaded, setLoaded] = useState(false)
  const bottomRef = useRef<any>(null)

  useEffect(() => {
    // ALL localStorage work ONLY here - never in render, so no blank crash
    let target: any = null
    try { target = JSON.parse(localStorage.getItem('vela_chat_target') || 'null') } catch {}
    const s = target?.seller || params.get('seller') || "Amina's Shop"
    const p = target?.product || params.get('product') || 'Leather Handbag - Premium'
    const pr = target?.price || params.get('price') || '180,000'
    setSeller(s)
    setProduct(p)
    setPrice(pr)

    const saved = localStorage.getItem('vela_products')
    if (saved) {
      try {
        const list = JSON.parse(saved)
        const found = list.find((x: any) => x.name === p)
        if (found?.img) setImg(found.img)
      } catch {}
    }

    const key = `vela_chat_${s}`
    const old = localStorage.getItem(key)
    if (old) {
      setMessages(JSON.parse(old))
    } else {
      const first = [{ from: 'seller', text: `Hello! Welcome to ${s}. You asked about "${p}" - ${pr} UGX. Yes, it's available! Do you want delivery today in Nakivale?`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]
      setMessages(first)
      localStorage.setItem(key, JSON.stringify(first))
    }
    setLoaded(true)
  }, [params])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const send = () => {
    if (!text.trim()) return
    const newMsg = { from: 'me', text: text.trim(), time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    const updated = [...messages, newMsg]
    setMessages(updated)
    localStorage.setItem(`vela_chat_${seller}`, JSON.stringify(updated))
    setText('')
    setTimeout(() => {
      const replies = [
        `Yes, "${product}" is still available! Do you want it today?`,
        `I can deliver today in Nakivale. Where are you?`,
        `Price is ${price} UGX. Pay with MoMo Escrow, your money is safe until you get it.`,
      ]
      const reply = { from: 'seller', text: replies[Math.floor(Math.random() * replies.length)], time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      const updated2 = [...updated, reply]
      setMessages(updated2)
      localStorage.setItem(`vela_chat_${seller}`, JSON.stringify(updated2))
    }, 1500)
  }

  if (!loaded) return <div style={{ background: 'white', minHeight: '100vh', padding: '20px', textAlign: 'center' }}>Loading chat...</div>

  const quickMsgs = ['Is it still available?', 'Can you deliver today?', 'Can you reduce price?', 'Where are you in Nakivale?']

  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: '#FFFFFF', padding: '12px', display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid #EEEEEE', position: 'sticky', top: 0, zIndex: 10 }}>
        <button onClick={() => router.back()} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>←</button>
        <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#FF6B00', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>{seller.charAt(0)}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: '15px', color: '#111' }}>{seller} ✔️ Verified</div>
          <div style={{ fontSize: '11px', color: '#0A7A42' }}>● Online now • Replies fast</div>
        </div>
        <button style={{ background: '#F5F5F5', border: 'none', padding: '8px 12px', borderRadius: '20px', fontSize: '18px' }}>📞</button>
      </div>

      <div style={{ margin: '10px', background: '#FFFFFF', padding: '8px', borderRadius: '12px', display: 'flex', gap: '10px', alignItems: 'center', border: '1px solid #EEEEEE' }}>
        <img src={img} style={{ width: '55px', height: '55px', borderRadius: '8px', objectFit: 'cover', background: '#F5F5F5' }} />
        <div style={{ flex: 1 }}><div style={{ fontWeight: 700, fontSize: '13px', color: '#111' }}>{product}</div><div style={{ color: '#FF6B00', fontWeight: 800, fontSize: '13px' }}>{price} UGX</div></div>
      </div>

      <div style={{ flex: 1, padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px', background: '#FFFFFF' }}>
        <div style={{ textAlign: 'center', fontSize: '11px', color: '#888', background: '#F5F5F5', padding: '6px 10px', borderRadius: '10px', alignSelf: 'center' }}>🔒 MoMo Escrow Protected • Do not send money outside VELA</div>
        {messages.map((m: any, i: number) => (
          <div key={i} style={{ alignSelf: m.from === 'me' ? 'flex-end' : 'flex-start', background: m.from === 'me' ? '#FF6B00' : '#F5F5F5', color: m.from === 'me' ? 'white' : '#111', padding: '10px 12px', borderRadius: '14px', maxWidth: '80%', fontSize: '14px', lineHeight: '1.4' }}>
            {m.text}
            <div style={{ fontSize: '10px', opacity: 0.7, textAlign: 'right', marginTop: '4px' }}>{m.time} {m.from === 'me' ? '✓✓' : ''}</div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', padding: '0 10px 8px', background: '#FFFFFF' }}>
        {quickMsgs.map(q => (
          <button key={q} onClick={() => setText(q)} style={{ background: '#FFFFFF', border: '1px solid #E0E0E0', padding: '6px 12px', borderRadius: '20px', whiteSpace: 'nowrap', fontSize: '12px', fontWeight: 600, color: '#333' }}>{q}</button>
        ))}
      </div>

      <div style={{ background: '#FFFFFF', padding: '10px', display: 'flex', gap: '8px', position: 'sticky', bottom: 0, borderTop: '1px solid #EEEEEE' }}>
        <input value={text} onChange={e => setText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') send() }} placeholder="Type message..." style={{ flex: 1, padding: '12px', borderRadius: '20px', border: '1px solid #E0E0E0', outline: 'none', background: '#FFFFFF' }} />
        <button onClick={send} style={{ background: '#FF6B00', color: 'white', border: 'none', width: '46px', height: '46px', borderRadius: '50%', fontSize: '20px' }}>➤</button>
      </div>
    </div>
  )
}

export default function Chat() {
  return <Suspense fallback={<div style={{ padding: '20px', textAlign: 'center', background: 'white' }}>Loading chat...</div>}><ChatPage /></Suspense>
}
