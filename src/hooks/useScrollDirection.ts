import { useEffect, useState } from 'react'

export type ScrollDirection = 'up' | 'down'

type Options = {
  /** Minimum scroll distance (px) before the direction changes. Avoids flicker on tiny moves. */
  threshold?: number
}

/**
 * Tracks whether the user is scrolling up or down, and whether the page is at the top.
 */
export function useScrollDirection({ threshold = 10 }: Options = {}) {
  const [direction, setDirection] = useState<ScrollDirection>('up')
  const [isAtTop, setIsAtTop] = useState(() => window.scrollY < threshold)

  useEffect(() => {
    let lastY = window.scrollY
    let frameId: number | null = null

    const update = () => {
      const y = window.scrollY
      setIsAtTop(y < threshold)

      if (Math.abs(y - lastY) >= threshold) {
        setDirection(y > lastY ? 'down' : 'up')
        lastY = y
      }
      frameId = null
    }

    // Scroll fires many times per frame; read the position at most once per frame.
    const onScroll = () => {
      if (frameId === null) {
        frameId = requestAnimationFrame(update)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frameId !== null) cancelAnimationFrame(frameId)
    }
  }, [threshold])

  return { direction, isAtTop }
}
