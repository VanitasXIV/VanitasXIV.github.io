import { useEffect, useState, type HTMLAttributes } from 'react'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'

const GLYPHS = '!<>-_\\/[]{}=+*^?#$%&@'

/** Frames each letter waits after the previous one before it resolves (~60 frames = 1s) */
export const FRAMES_PER_CHAR = 3

type ScrambleTextProps = HTMLAttributes<HTMLSpanElement> & {
  text: string
  /** Increase this number to play the effect again (e.g. on every hover) */
  play: number
  /** Extra frames to wait before the first letter resolves */
  delayFrames?: number
}

function randomGlyph() {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
}

/**
 * Scrambles the text into random symbols, then decodes it letter by letter, left to right.
 */
export function ScrambleText({ text, play, delayFrames = 0, ...rest }: ScrambleTextProps) {
  const [output, setOutput] = useState(text)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    // play starts at 0: nothing to animate until the first trigger
    if (play === 0 || prefersReducedMotion) return

    const chars = [...text]
    let frame = 0
    let frameId = 0

    const tick = () => {
      // How many letters are already decoded at this frame
      const resolved = Math.floor((frame - delayFrames) / FRAMES_PER_CHAR)

      setOutput(
        chars
          .map((char, index) => (char === ' ' || index < resolved ? char : randomGlyph()))
          .join(''),
      )

      if (resolved < chars.length) {
        frame++
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)

    // Runs if the effect restarts (new hover) or the component unmounts
    return () => {
      cancelAnimationFrame(frameId)
      setOutput(text)
    }
  }, [play, text, delayFrames, prefersReducedMotion])

  return <span {...rest}>{output}</span>
}
