import { Color } from 'three'

/*
 * Pure data for the hero scene: no React, no rendering.
 * Every function returns plain numbers that CityScene.tsx turns into 3D objects.
 */

export type Tier = {
  /** Height where this tier starts */
  y: number
  size: number
  height: number
}

export type Building = {
  x: number
  z: number
  width: number
  depth: number
  height: number
}

export type WindowLight = {
  position: [number, number, number]
  /** Rotation around the vertical axis, so the window lies flat on its facade */
  rotationY: number
  color: Color
}

export type DroneRing = {
  radius: number
  y: number
  /** Radians per second; negative spins the other way */
  speed: number
  positions: Float32Array
  colors: Float32Array
}

export const NEON = {
  red: new Color('#f75049'),
  cyan: new Color('#5ef6ff'),
  yellow: new Color('#fcee09'),
  warm: new Color('#ffd9a0'),
}

/**
 * Tiny seeded random generator (mulberry32).
 * Same seed -> same numbers, so the scene looks identical on every visit.
 */
function createRandom(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Window color: mostly warm office light, some neon */
function pickWindowColor(random: () => number): Color {
  const roll = random()
  const base = roll < 0.5 ? NEON.warm : roll < 0.75 ? NEON.cyan : roll < 0.9 ? NEON.yellow : NEON.red
  // Above 1.0 on purpose: only bright colors glow with the bloom effect
  return base.clone().multiplyScalar(1.2 + random() * 1.6)
}

/* ---------------------------------------------------------------------------
 * The skyscraper: stacked tiers that get narrower toward the top
 * ------------------------------------------------------------------------- */

const TIER_SPECS: Array<[size: number, height: number]> = [
  [9, 16],
  [7.5, 14],
  [6, 12],
  [4.5, 9],
  [3, 5],
]

export const TOWER_TIERS: Tier[] = TIER_SPECS.reduce<Tier[]>((tiers, [size, height]) => {
  const previous = tiers.at(-1)
  const y = previous ? previous.y + previous.height : 0
  return [...tiers, { y, size, height }]
}, [])

export const TOWER_HEIGHT = TOWER_TIERS.reduce((total, tier) => total + tier.height, 0)

/** Grid of windows on the four facades of every tier; some stay dark. */
export function generateTowerWindows(seed = 2077): WindowLight[] {
  const random = createRandom(seed)
  const windows: WindowLight[] = []
  const COLUMN_GAP = 1.1
  const ROW_GAP = 1.4

  for (const tier of TOWER_TIERS) {
    const columns = Math.floor((tier.size - 1) / COLUMN_GAP)
    const rows = Math.floor((tier.height - 1) / ROW_GAP)
    const facadeDistance = tier.size / 2 + 0.03 // just outside the wall

    for (let face = 0; face < 4; face++) {
      const angle = (face * Math.PI) / 2

      for (let column = 0; column < columns; column++) {
        for (let row = 0; row < rows; row++) {
          if (random() < 0.4) continue // light off

          // Position on a facade facing +z, then rotated to the current face
          const u = (column - (columns - 1) / 2) * COLUMN_GAP
          windows.push({
            position: [
              u * Math.cos(angle) + facadeDistance * Math.sin(angle),
              tier.y + 1 + row * ROW_GAP,
              -u * Math.sin(angle) + facadeDistance * Math.cos(angle),
            ],
            rotationY: angle,
            color: pickWindowColor(random),
          })
        }
      }
    }
  }

  return windows
}

/* ---------------------------------------------------------------------------
 * Background city
 * ------------------------------------------------------------------------- */

/** Buildings scattered behind and around the tower, never between it and the camera. */
export function generateSkyline(seed = 1984, count = 260): Building[] {
  const random = createRandom(seed)
  const buildings: Building[] = []

  for (let i = 0; i < count; i++) {
    // Angles between -198° and 18°: the half of the circle behind the tower, plus the sides
    const angle = -Math.PI * 1.1 + random() * Math.PI * 1.2
    const radius = 22 + random() ** 0.7 * 120

    buildings.push({
      x: Math.cos(angle) * radius,
      z: Math.sin(angle) * radius,
      width: 4 + random() * 6,
      depth: 4 + random() * 6,
      height: 6 + random() ** 2 * 35 + radius * 0.1,
    })
  }

  return buildings
}

/** Lit windows of the background city as points (one point = one window). */
export function generateSkylineLights(buildings: Building[], seed = 1985) {
  const random = createRandom(seed)
  const positions: number[] = []
  const colors: number[] = []
  const GAP = 1.5

  for (const { x, z, width, depth, height } of buildings) {
    // [offset to the facade, length of the facade, is it along the x axis?]
    const facades: Array<[number, number, boolean]> = [
      [depth / 2, width, true],
      [-depth / 2, width, true],
      [width / 2, depth, false],
      [-width / 2, depth, false],
    ]

    for (const [offset, length, alongX] of facades) {
      for (let along = -length / 2 + GAP / 2; along < length / 2; along += GAP) {
        for (let y = 1.5; y < height - 0.5; y += GAP) {
          if (random() > 0.3) continue

          const facadeOffset = offset + Math.sign(offset) * 0.05
          positions.push(
            alongX ? x + along : x + facadeOffset,
            y,
            alongX ? z + facadeOffset : z + along,
          )
          const color = pickWindowColor(random)
          colors.push(color.r, color.g, color.b)
        }
      }
    }
  }

  return { positions: new Float32Array(positions), colors: new Float32Array(colors) }
}

/* ---------------------------------------------------------------------------
 * Drones orbiting the tower
 * ------------------------------------------------------------------------- */

const RING_SPECS: Array<Omit<DroneRing, 'positions' | 'colors'> & { count: number }> = [
  { radius: 9, y: 14, speed: 0.25, count: 70 },
  { radius: 12, y: 26, speed: -0.18, count: 90 },
  { radius: 8, y: 40, speed: 0.32, count: 50 },
]

export function generateDroneRings(seed = 42): DroneRing[] {
  const random = createRandom(seed)

  return RING_SPECS.map(({ count, ...ring }) => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const angle = random() * Math.PI * 2
      const radius = ring.radius + (random() - 0.5) * 3 // scattered, not a perfect circle
      positions.set(
        [Math.cos(angle) * radius, (random() - 0.5) * 2.5, Math.sin(angle) * radius],
        i * 3,
      )
      const color = random() < 0.5 ? NEON.red : NEON.cyan
      colors.set([color.r * 3, color.g * 3, color.b * 3], i * 3)
    }

    return { ...ring, positions, colors }
  })
}
