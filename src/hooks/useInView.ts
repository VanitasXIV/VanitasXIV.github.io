import { useEffect, useRef, useState } from 'react'

/**
 * Tells whether an element is on screen.
 * Attach the returned ref to the element you want to watch.
 */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [isInView, setIsInView] = useState(true)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting))
    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return [ref, isInView] as const
}
