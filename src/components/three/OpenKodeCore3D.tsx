import { useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line, RoundedBox } from '@react-three/drei'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import * as THREE from 'three'
import { SERVICES, type ServiceItem } from '../../data/services'

interface OpenKodeCore3DProps {
  scrollProgress: number
  isVisible: boolean
  onSelectService?: (service: ServiceItem) => void
}

// 9 orbital positions grouped into 3 pillar rings vs assembled vertical tower
const ORBIT_POSITIONS: Array<[number, number, number]> = [
  [-1.9, 1.2, 0.5],
  [1.8, 1.4, -0.4],
  [-1.6, 0.2, 1.3],
  [1.7, 0.4, 0.9],
  [-2.0, -0.8, -0.5],
  [2.0, -0.6, -0.8],
  [0.1, 1.9, -1.1],
  [-1.2, -1.6, 0.9],
  [1.3, -1.5, 0.7],
]

const TOWER_POSITIONS: Array<[number, number, number]> = SERVICES.map((_, idx) => [
  0,
  (idx - 4) * 0.42,
  0,
])

function CoreCluster({
  scrollProgress,
  hoveredId,
  setHoveredId,
  onSelectService,
}: {
  scrollProgress: number
  hoveredId: string | null
  setHoveredId: (id: string | null) => void
  onSelectService?: (service: ServiceItem) => void
}) {
  const groupRef = useRef<THREE.Group>(null)
  const coreRef = useRef<THREE.Mesh>(null)
  const blockRefs = useRef<Array<THREE.Mesh | null>>([])

  const tempVec = useMemo(() => new THREE.Vector3(), [])

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    if (groupRef.current) {
      // Cursor parallax + gentle idle rotation
      const targetRotY = state.pointer.x * 0.32 + t * 0.12
      const targetRotX = -state.pointer.y * 0.22
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 4),
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        Math.min(1, delta * 4),
      )
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.45
      coreRef.current.rotation.x += delta * 0.25
    }

    // Assemble blocks from orbit -> vertical tower as scrollProgress goes 0 -> 1
    SERVICES.forEach((srv, idx) => {
      const mesh = blockRefs.current[idx]
      if (!mesh) return
      const orbit = ORBIT_POSITIONS[idx]
      const tower = TOWER_POSITIONS[idx]
      const floatY = Math.sin(t * 1.4 + idx * 0.7) * 0.08 * (1 - scrollProgress)
      tempVec.set(
        THREE.MathUtils.lerp(orbit[0], tower[0], scrollProgress),
        THREE.MathUtils.lerp(orbit[1], tower[1], scrollProgress) + floatY,
        THREE.MathUtils.lerp(orbit[2], tower[2], scrollProgress),
      )
      mesh.position.lerp(tempVec, Math.min(1, delta * 6))
      const isHovered = hoveredId === srv.id
      const targetScale = isHovered ? 1.18 : 1
      mesh.scale.setScalar(
        THREE.MathUtils.lerp(mesh.scale.x, targetScale, Math.min(1, delta * 8)),
      )
    })

    // Subtle camera push-in on scroll (kept framed inside card)
    state.camera.position.z = THREE.MathUtils.lerp(
      state.camera.position.z,
      7.8 - scrollProgress * 1.4,
      Math.min(1, delta * 4),
    )
  })

  return (
    <group ref={groupRef}>
      {/* Glowing Central Core */}
      <mesh ref={coreRef}>
        <octahedronGeometry args={[0.62, 0]} />
        <meshStandardMaterial
          color="#8B6CF6"
          emissive="#8B6CF6"
          emissiveIntensity={1.35}
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>

      {/* 3 Pillar Orbital Rings */}
      <mesh rotation={[Math.PI / 2.6, 0.3, 0]}>
        <torusGeometry args={[2.1, 0.012, 16, 80]} />
        <meshBasicMaterial color="#8B6CF6" transparent opacity={0.28} />
      </mesh>
      <mesh rotation={[-Math.PI / 3.2, -0.4, 0.2]}>
        <torusGeometry args={[2.45, 0.01, 16, 80]} />
        <meshBasicMaterial color="#67E8F9" transparent opacity={0.18} />
      </mesh>

      {/* 9 Service Modular Blocks + Light Lines */}
      {SERVICES.map((service, idx) => {
        const isHovered = hoveredId === service.id
        const orbit = ORBIT_POSITIONS[idx]
        return (
          <group key={service.id}>
            <Line
              points={[
                [0, 0, 0],
                [
                  THREE.MathUtils.lerp(orbit[0], TOWER_POSITIONS[idx][0], scrollProgress),
                  THREE.MathUtils.lerp(orbit[1], TOWER_POSITIONS[idx][1], scrollProgress),
                  THREE.MathUtils.lerp(orbit[2], TOWER_POSITIONS[idx][2], scrollProgress),
                ],
              ]}
              color={isHovered ? '#67E8F9' : '#8B6CF6'}
              lineWidth={isHovered ? 1.6 : 0.8}
              transparent
              opacity={isHovered ? 0.9 : 0.28}
            />

            <RoundedBox
              ref={(el) => {
                blockRefs.current[idx] = el
              }}
              args={[0.52, 0.32, 0.52]}
              radius={0.05}
              smoothness={3}
              position={orbit}
              onPointerOver={(e) => {
                e.stopPropagation()
                setHoveredId(service.id)
                document.body.style.cursor = 'pointer'
              }}
              onPointerOut={() => {
                setHoveredId(null)
                document.body.style.cursor = 'auto'
              }}
              onClick={(e) => {
                e.stopPropagation()
                onSelectService?.(service)
              }}
            >
              <meshPhysicalMaterial
                color={isHovered ? '#8B6CFF' : '#2A2250'}
                emissive="#8B6CFF"
                emissiveIntensity={isHovered ? 1.2 : 0.15}
                metalness={0.85}
                roughness={0.25}
                clearcoat={1}
              />
            </RoundedBox>
          </group>
        )
      })}
    </group>
  )
}

export default function OpenKodeCore3D({
  scrollProgress,
  isVisible,
  onSelectService,
}: OpenKodeCore3DProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const activeService =
    SERVICES.find((s) => s.id === hoveredId) ?? SERVICES[0]

  return (
    <div className="obsidian-glass obsidian-card relative h-[460px] w-full overflow-hidden rounded-[24px] p-6 shadow-[0_0_64px_-16px_rgba(139,108,255,0.28)] lg:h-[540px]">
      {/* Top Control Room HUD */}
      <div className="pointer-events-none absolute top-6 right-6 left-6 z-10 flex items-center justify-between">
        <span className="type-mono text-ink-2">OPENKODEX CORE // 3D</span>
        <span className="type-mono text-cyan">
          {hoveredId ? `NODE ${activeService.index} / ACTIVE` : '9 NODES / ONLINE'}
        </span>
      </div>

      <Canvas
        dpr={[1, 1.75]}
        frameloop={isVisible ? 'always' : 'never'}
        camera={{ position: [0, 0, 7.8], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.75} />
        <hemisphereLight args={['#A78BFF', '#050507', 0.9]} />
        {/* Violet rim light */}
        <pointLight position={[4.5, 4.5, 4.5]} intensity={2.4} color="#8B6CFF" />
        {/* Cyan back light */}
        <pointLight position={[-4.5, -3.5, -3.5]} intensity={1.6} color="#38D5F5" />
        <directionalLight position={[0, 4, 5]} intensity={1.1} color="#F6F6F9" />

        <CoreCluster
          scrollProgress={scrollProgress}
          hoveredId={hoveredId}
          setHoveredId={setHoveredId}
          onSelectService={onSelectService}
        />

        <EffectComposer>
          <Bloom
            mipmapBlur
            luminanceThreshold={0.75}
            intensity={0.45}
          />
        </EffectComposer>
      </Canvas>

      {/* Bottom Live Readout Tooltip */}
      <div className="obsidian-glass pointer-events-none absolute right-6 bottom-6 left-6 z-10 flex items-center justify-between rounded-control px-4 py-2.5 shadow-sm">
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-ink">
            {activeService.index} · {activeService.title}
          </p>
          <p className="truncate text-[12px] text-ink-2">{activeService.summary}</p>
        </div>
        <span className="type-mono ml-3 shrink-0 text-violet">
          {activeService.pillar}
        </span>
      </div>
    </div>
  )
}
