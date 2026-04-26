'use client'

import AnimatedWord from './AnimatedWord'

interface HeaderProps {
  section?: string
}

export default function Header({ section }: HeaderProps) {
  return (
    <header className="flex items-center justify-center px-10 py-8 border-b border-border">
      <AnimatedWord
        word={section ?? 'culture'}
        className="font-display text-2xl md:text-4xl font-bold text-text-primary tracking-tight"
      />
    </header>
  )
}
