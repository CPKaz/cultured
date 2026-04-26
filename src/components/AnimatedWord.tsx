'use client'

import { motion, AnimatePresence } from 'framer-motion'

interface AnimatedWordProps {
  word: string
  className?: string
}

export default function AnimatedWord({ word, className }: AnimatedWordProps) {
  return (
    <span className={`inline-flex overflow-hidden ${className ?? ''}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          className="inline-flex gap-[0.02em]"
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {word.split('').map((char, i) => (
            <motion.span
              key={i}
              className="inline-block"
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { delay: i * 0.04, duration: 0.3, ease: 'easeOut' },
                },
                exit: {
                  opacity: 0,
                  y: -10,
                  transition: { delay: i * 0.025, duration: 0.2, ease: 'easeIn' },
                },
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
