import type { Metadata } from 'next'
import './globals.css'
import ConditionalLayout from '@/components/ConditionalLayout'

export const metadata: Metadata = {
  title: 'Devlify — Full Stack & AI Solutions',
  description: 'We build scalable, production-ready digital products. From idea to deployment, everything handled end-to-end.',
  keywords: ['web development', 'AI', 'SaaS', 'mobile apps', 'full stack', 'devlify'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ConditionalLayout>{children}</ConditionalLayout>
      </body>
    </html>
  )
}
