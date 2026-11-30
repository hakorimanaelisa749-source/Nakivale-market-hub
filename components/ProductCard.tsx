'use client'
import { useState } from 'react'

export default function ProductCard({ product }: { product: any }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        style={{
          border: '1px solid #FFE8D6',
          borderRadius: '14px',
          padding: '10px',
          background: 'white',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        }}
      >
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            style={{
              width: '100%',
              height: '130px',
              objectFit: 'cover',
              borderRadius: '10px',
              background: '#FFF5EB'
            }}
          />
        ) : (
          <div style={{ width: '100%', height: '130px', background: '#FFF5EB', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px' }}>
            📦
          </div>
        )}

        <h3 style={{ margin: '8px 0 2px', fontSize: '14px', lineHeight: '1.2', height: '34px', overflow: 'hidden' }}>
          {product.name || 'Product'}
        </h3>

        <p style={{ margin: '0 0 6px', color: '#666', fontSize: '12px', height: '18px', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
          {product.description || ''}
        </p>

        <p style={{ fontWeight: 'bold', margin: '0 0 8px', color: '#EA580C', fontSize: '15px' }}>
          {product.price ? `${product.price} UGX` : 'Price on request'}
        </p>

        <button
          style={{
            width: '100%',
            background: '#FF6B00',
            color: 'white',
            border: 'none',
            padding: '8px',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '13px',
            cursor: 'pointer'
          }}
        >
          View Product
        </button>
      </div>

      {/* BIG IMAGE WHEN TAPPED */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.9)',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
          }}
        >
          <button
            onClick={() => setOpen(false)}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              background: 'white',
              color: 'black',
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              border: 'none',
              fontWeight: 'bold',
              fontSize: '18px',
              cursor: 'pointer'
            }}
          >
            X
          </button>

          {product.image_url && (
            <img
              src={product.image_url}
              alt={product.name}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '100%',
                maxHeight: '70vh',
                borderRadius: '14px',
                objectFit: 'contain',
              }}
            />
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              width: '100%',
              maxWidth: '420px',
              borderRadius: '14px',
              padding: '16px',
              marginTop: '12px',
              textAlign: 'center'
            }}
          >
            <h2 style={{ margin: '0 0 4px' }}>{product.name}</h2>
            <p style={{ margin: '0 0 8px', color: '#666', fontSize: '14px' }}>{product.description}</p>
            <p style={{ fontWeight: 'bold', color: '#EA580C', fontSize: '20px', margin: '0 0 12px' }}>
              {product.price ? `${product.price} UGX` : 'Price on request'}
            </p>
            <button style={{ width: '100%', background: '#FF6B00', color: 'white', border: 'none', padding: '13px', borderRadius: '10px', fontWeight: 'bold', fontSize: '15px' }}>
              Buy Now with MoMo Escrow
            </button>
          </div>
        </div>
      )}
    </>
  )
}
