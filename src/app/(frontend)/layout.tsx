import React from 'react'
import './styles.css'

export const metadata = {
  description: '해시코퍼레이션 게시판이 통합된 Payload CMS 3 starter',
  title: 'Payload Board Starter',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="ko">
      <body className="bg-white text-gray-900 antialiased">
        <main>{children}</main>
      </body>
    </html>
  )
}
