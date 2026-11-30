import './globals.css'
import React from 'react'
import NextTopLoader from 'nextjs-toploader'

export const metadata = {
  title: 'VELA - Nakivale Market Hub | Buy Safe With MoMo Escrow',
  description: 'VELA Uganda marketplace in Nakivale, Kampala, Mbarara. Buy Jordan, phones, TV, mosquito nets with MoMo Escrow. Safe delivery. VELA Nakivale Market Hub.',
  metadataBase: new URL('https://vela-shop-online.netlify.app'),
  alternates: {
    canonical: 'https://vela-shop-online.netlify.app/',
  },
  verification: {
    google: "AeAf2tuPs3Xi8FsQmkhUgvv7VX_hhgPOfRwlDV8HeQo",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NextTopLoader
          color="#FF6B00"
          height={3}
          showSpinner={false}
          speed={200}
          shadow="0 0 10px #FF6B00, 0 0 5px #FF6B00"
        />
        {children}
      </body>
    </html>
  )
}
