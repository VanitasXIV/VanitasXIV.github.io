import { lazy, Suspense, useState } from 'react'
import { useInView } from '../../../hooks/useInView'
import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion'
import { Button } from '../../ui/Button/Button'
import { FRAMES_PER_CHAR, ScrambleText } from '../../ui/ScrambleText/ScrambleText'
import styles from './Hero.module.css'

const GREETING = "Hello, I'm "
const NAME = 'Iván'

// Three.js is heavy: load it in its own file, after the page text is already visible
const CityScene = lazy(() => import('./CityScene'))

export function Hero() {
  const [sectionRef, isInView] = useInView<HTMLElement>()
  const prefersReducedMotion = usePrefersReducedMotion()
  const [scramblePlay, setScramblePlay] = useState(0)

  return (
    <section id="home" ref={sectionRef} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.scene} aria-hidden="true">
        <Suspense fallback={null}>
          {/* Pause the animation when the hero is off-screen or motion is reduced */}
          <CityScene active={isInView && !prefersReducedMotion} />
        </Suspense>
      </div>

      <div className={styles.content}>
        <p className={styles.eyebrow}>{'// System online'}</p>
        {/* aria-label keeps the real text for screen readers while the letters scramble */}
        <h1
          id="hero-title"
          className={styles.title}
          aria-label={`${GREETING}${NAME}`}
          onPointerEnter={() => setScramblePlay((count) => count + 1)}
        >
          <ScrambleText text={GREETING} play={scramblePlay} aria-hidden="true" />
          <ScrambleText
            text={NAME}
            play={scramblePlay}
            delayFrames={GREETING.length * FRAMES_PER_CHAR}
            className={styles.name}
            aria-hidden="true"
          />
        </h1>
        <p className={styles.fullName}>Iván Gonzalo Gómez</p>
        <p className={styles.tagline}>Software Architecture student · QA Analyst</p>

        <div className={styles.actions}>
          <Button href="#contact">Contact me</Button>
          <Button variant="secondary" href="#works">
            See my work
          </Button>
        </div>
      </div>

      <a href="#works" className={styles.scrollHint}>
        Scroll
      </a>
    </section>
  )
}
