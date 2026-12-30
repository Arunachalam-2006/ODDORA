'use client'

import useRevealAnimation from '../../hooks/useRevealAnimation'

export default function RevealObserver({ children }) {
  const containerRef = useRevealAnimation()
  return <div ref={containerRef}>{children}</div>
}
