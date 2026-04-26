'use client'

import { usePathname, useRouter } from 'next/navigation'

const NAV_ITEMS = [
  { label: 'food',  href: '/food' },
  { label: 'music', href: '/music' },
  { label: 'books', href: '/books' },
  { label: 'art',   href: '/art' },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const navItems = NAV_ITEMS.map(({ label, href }) => {
    const active = pathname.startsWith(href)
    return { label, href, active }
  })

  return (
    <>
      {/* Desktop — left sidebar */}
      <nav className="hidden md:flex w-[220px] border-r border-border flex-col pt-10 px-6 shrink-0">
        <ul className="flex flex-col gap-1">
          {navItems.map(({ label, href, active }) => (
            <li key={label}>
              <button
                onClick={() => router.push(href)}
                className={`
                  w-full text-left font-display text-lg font-semibold px-3 py-2 rounded
                  transition-colors duration-150
                  ${active
                    ? 'text-accent bg-accent-muted'
                    : 'text-text-primary hover:bg-surface-raised'
                  }
                `}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile — fixed bottom bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-bg border-t border-border flex">
        {navItems.map(({ label, href, active }) => (
          <button
            key={label}
            onClick={() => router.push(href)}
            className={`
              flex-1 py-4 font-display text-sm font-semibold transition-colors duration-150
              ${active ? 'text-accent' : 'text-text-secondary'}
            `}
          >
            {label}
          </button>
        ))}
      </nav>
    </>
  )
}
