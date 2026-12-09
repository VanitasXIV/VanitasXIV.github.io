import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import { Group, InstancedMesh, MeshBasicMaterial, Object3D, Vector3 } from 'three'
import {
  generateDroneRings,
  generateSkyline,
  generateSkylineLights,
  generateTowerWindows,
  TOWER_HEIGHT,
  TOWER_TIERS,
  type Building,
  type DroneRing,
} from './city'

const BACKGROUND = '#0e0e17'
const CAMERA_POSITION = new Vector3(0, 18, 80)
const CAMERA_TARGET = new Vector3(0, 30, 0)

type SceneProps = {
  /** When false the scene renders once and stays still (off-screen or reduced motion). */
  active: boolean
}

export default function CityScene({ active }: SceneProps) {
  return (
    <Canvas
      camera={{ position: CAMERA_POSITION.toArray(), fov: 50, near: 0.1, far: 400 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false }}
      frameloop={active ? 'always' : 'demand'}
      onCreated={({ camera }) => camera.lookAt(CAMERA_TARGET)}
    >
      <color attach="background" args={[BACKGROUND]} />
      <fog attach="fog" args={[BACKGROUND, 70, 200]} />

      <ambientLight intensity={0.6} color="#6b5b95" />
      <directionalLight position={[-20, 40, 25]} intensity={0.8} color="#ffd9a0" />

      <CameraRig active={active} />
      <World active={active} />

      <EffectComposer>
        <Bloom intensity={1} luminanceThreshold={0.6} luminanceSmoothing={0.2} mipmapBlur />
      </EffectComposer>
    </Canvas>
  )
}

/**
 * Tower, drones and city, all centered on the tower.
 * The tower sits to the right so the hero text on the left stays readable;
 * on narrow screens it moves toward the center so it doesn't fall off the edge.
 */
function World({ active }: SceneProps) {
  const isNarrow = useThree(({ size }) => size.width < 700)
  const towerX = isNarrow ? 6 : 16

  return (
    <group position={[towerX, 0, 0]}>
      {/* Neon rim lights on both sides of the tower */}
      <pointLight position={[14, 20, 10]} intensity={600} color="#f75049" />
      <pointLight position={[-14, 32, 8]} intensity={600} color="#5ef6ff" />

      <Tower active={active} />
      <DroneRings active={active} />
      <Skyline />

      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[600, 600]} />
        <meshStandardMaterial color="#08080f" />
      </mesh>
    </group>
  )
}

/** Camera drifts toward the pointer for a parallax effect. */
function CameraRig({ active }: SceneProps) {
  const pointer = useRef({ x: 0, y: 0 })

  // The hero text sits on top of the canvas, so listen to the whole window
  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onPointerMove)
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  useFrame(({ camera }) => {
    if (!active) return
    // Move 3% of the remaining distance each frame: smooth easing
    camera.position.x += (CAMERA_POSITION.x + pointer.current.x * 10 - camera.position.x) * 0.03
    camera.position.y += (CAMERA_POSITION.y - pointer.current.y * 6 - camera.position.y) * 0.03
    camera.lookAt(CAMERA_TARGET)
  })

  return null
}

/* ---------------------------------------------------------------------------
 * The skyscraper
 * ------------------------------------------------------------------------- */

function Tower({ active }: SceneProps) {
  const groupRef = useRef<Group>(null)
  const beaconRef = useRef<MeshBasicMaterial>(null)

  useFrame(({ clock }, delta) => {
    if (!active) return
    if (groupRef.current) groupRef.current.rotation.y += delta * 0.08

    // Beacon blinks: bright for a short moment every 1.5 seconds
    if (beaconRef.current) {
      const isOn = clock.elapsedTime % 1.5 < 0.2
      beaconRef.current.color.setRGB(isOn ? 4 : 0.3, isOn ? 0.6 : 0.05, isOn ? 0.5 : 0.05)
    }
  })

  return (
    <group ref={groupRef}>
      {TOWER_TIERS.map((tier, index) => (
        <group key={tier.y} position={[0, tier.y, 0]}>
          <mesh position={[0, tier.height / 2, 0]}>
            <boxGeometry args={[tier.size, tier.height, tier.size]} />
            <meshStandardMaterial color="#1a1a2e" metalness={0.6} roughness={0.4} flatShading />
          </mesh>
          <TierNeonEdges size={tier.size} height={tier.height} color={index % 2 === 0 ? 'red' : 'cyan'} />
        </group>
      ))}

      <TowerWindows />

      {/* Vertical neon sign on one facade */}
      <mesh position={[TOWER_TIERS[0].size / 2 + 0.3, 9, 0]}>
        <boxGeometry args={[0.3, 10, 1.6]} />
        <meshBasicMaterial color={[3, 0.8, 0.7]} toneMapped={false} />
      </mesh>

      {/* Antenna with a blinking beacon */}
      <mesh position={[0, TOWER_HEIGHT + 4, 0]}>
        <cylinderGeometry args={[0.08, 0.15, 8]} />
        <meshStandardMaterial color="#2a2a40" />
      </mesh>
      <mesh position={[0, TOWER_HEIGHT + 8.2, 0]}>
        <sphereGeometry args={[0.35]} />
        <meshBasicMaterial ref={beaconRef} toneMapped={false} />
      </mesh>
    </group>
  )
}

const EDGE_COLORS = {
  red: [2.5, 0.6, 0.55],
  cyan: [0.6, 2.4, 2.6],
} as const

/** Glowing strips along the four vertical corners and the roof edge of a tier. */
function TierNeonEdges({ size, height, color }: { size: number; height: number; color: keyof typeof EDGE_COLORS }) {
  const half = size / 2
  const corners: Array<[number, number]> = [
    [half, half],
    [-half, half],
    [-half, -half],
    [half, -half],
  ]

  return (
    <group>
      {corners.map(([x, z]) => (
        <mesh key={`v${x}${z}`} position={[x, height / 2, z]}>
          <boxGeometry args={[0.12, height, 0.12]} />
          <meshBasicMaterial color={EDGE_COLORS[color]} toneMapped={false} />
        </mesh>
      ))}
      {/* Roof outline: two strips along x, two along z */}
      {[half, -half].map((offset) => (
        <group key={`h${offset}`}>
          <mesh position={[0, height, offset]}>
            <boxGeometry args={[size, 0.12, 0.12]} />
            <meshBasicMaterial color={EDGE_COLORS[color]} toneMapped={false} />
          </mesh>
          <mesh position={[offset, height, 0]}>
            <boxGeometry args={[0.12, 0.12, size]} />
            <meshBasicMaterial color={EDGE_COLORS[color]} toneMapped={false} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

/** Thousands of windows drawn in one GPU call with InstancedMesh. */
function TowerWindows() {
  const meshRef = useRef<InstancedMesh>(null)
  const windows = useMemo(() => generateTowerWindows(), [])

  useLayoutEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return

    const helper = new Object3D()
    windows.forEach(({ position, rotationY, color }, index) => {
      helper.position.set(...position)
      helper.rotation.set(0, rotationY, 0)
      helper.updateMatrix()
      mesh.setMatrixAt(index, helper.matrix)
      mesh.setColorAt(index, color)
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [windows])

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, windows.length]}>
      <boxGeometry args={[0.55, 0.7, 0.05]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  )
}

/* ---------------------------------------------------------------------------
 * Drones and background city
 * ------------------------------------------------------------------------- */

function DroneRings({ active }: SceneProps) {
  const rings = useMemo(() => generateDroneRings(), [])
  return rings.map((ring) => <Drones key={ring.y} ring={ring} active={active} />)
}

/** One ring of drone lights; the whole ring spins around the tower. */
function Drones({ ring, active }: { ring: DroneRing; active: boolean }) {
  const ref = useRef<Group>(null)

  useFrame((_, delta) => {
    if (active && ref.current) ref.current.rotation.y += delta * ring.speed
  })

  return (
    <group ref={ref} position={[0, ring.y, 0]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[ring.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[ring.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.35} vertexColors toneMapped={false} />
      </points>
    </group>
  )
}

function Skyline() {
  const meshRef = useRef<InstancedMesh>(null)
  const buildings = useMemo(() => generateSkyline(), [])
  const lights = useMemo(() => generateSkylineLights(buildings), [buildings])

  useLayoutEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return

    const helper = new Object3D()
    buildings.forEach(({ x, z, width, depth, height }: Building, index) => {
      helper.position.set(x, height / 2, z)
      helper.scale.set(width, height, depth)
      helper.updateMatrix()
      mesh.setMatrixAt(index, helper.matrix)
    })
    mesh.instanceMatrix.needsUpdate = true
  }, [buildings])

  return (
    <group>
      <instancedMesh ref={meshRef} args={[undefined, undefined, buildings.length]}>
        <boxGeometry />
        <meshStandardMaterial color="#12121f" metalness={0.4} roughness={0.7} />
      </instancedMesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lights.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[lights.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.45} vertexColors toneMapped={false} />
      </points>
    </group>
  )
}
