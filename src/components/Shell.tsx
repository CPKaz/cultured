'use client'

import { usePathname } from 'next/navigation'
import Sidebar from './Sidebar'
import Header from './Header'
import GeometricCurtain from './GeometricCurtain'

export default function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const section = pathname === '/' ? undefined : pathname.split('/')[1] || undefined

  return (
    <div className="relative flex flex-col min-h-screen bg-bg text-text-primary">
      <GeometricCurtain />
      <div className="relative z-10 flex flex-col flex-1">
        <Header section={section} />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 px-4 py-6 md:px-10 md:py-8 pb-20 md:pb-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
