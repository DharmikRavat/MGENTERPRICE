import React, { Component, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, Lightformer } from '@react-three/drei'
import * as THREE from 'three'

function IndustrialBuilding() {
  const groupRef = useRef<THREE.Group>(null)
  const cctvRef = useRef<THREE.Group>(null)
  const scanRef = useRef<THREE.Mesh>(null)
  const strobeRefs = useRef<(THREE.Mesh | null)[]>([])

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()

    // Subtle breathing / pointer-driven camera parallax
    const px = state.pointer.x * 0.65
    const py = state.pointer.y * 0.3
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, 3.8 + px, Math.min(delta * 2, 0.08))
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 2.35 + py, Math.min(delta * 2, 0.08))
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 8.6, Math.min(delta * 0.9, 0.04))
    state.camera.lookAt(1.3, 1.4, 0)

    if (cctvRef.current) {
      cctvRef.current.rotation.y = Math.sin(t * 0.55) * 0.55
    }

    if (scanRef.current) {
      const y = 0.2 + ((t * 0.55) % 3.6)
      scanRef.current.position.y = y
      const mat = scanRef.current.material as THREE.MeshBasicMaterial
      mat.opacity = 0.22 * Math.sin((y / 3.8) * Math.PI)
    }

    strobeRefs.current.forEach((m, idx) => {
      if (!m) return
      const pulse = Math.pow(Math.max(0, Math.sin(t * 2.8 + idx * 1.4)), 4)
      const mat = m.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 1.2 + pulse * 5.2
    })
  })

  return (
    <group ref={groupRef} position={[1.7, -0.35, -0.5]}>
      {/* Reflective dark ground apron */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.5, 0, 0]} receiveShadow>
        <planeGeometry args={[28, 28]} />
        <meshStandardMaterial color="#0b0e13" roughness={0.28} metalness={0.65} />
      </mesh>

      {/* Main steel-and-glass industrial facility core */}
      <mesh position={[0.4, 1.9, 0]} castShadow receiveShadow>
        <boxGeometry args={[5.2, 3.8, 3.4]} />
        <meshStandardMaterial color="#12161d" roughness={0.55} metalness={0.55} />
      </mesh>

      {/* Recessed dark glass curtain wall front */}
      <mesh position={[0.4, 1.85, 1.72]}>
        <boxGeometry args={[4.75, 3.15, 0.04]} />
        <meshPhysicalMaterial
          color="#0a131e"
          roughness={0.08}
          metalness={0.72}
          clearcoat={1}
          clearcoatRoughness={0.06}
          opacity={0.62}
          transparent
        />
      </mesh>

      {/* Warm lit interior command center backdrop */}
      <mesh position={[1.2, 1.1, 1.45]}>
        <planeGeometry args={[2.2, 1.45]} />
        <meshStandardMaterial color="#1c1816" emissive="#FF6B21" emissiveIntensity={0.24} roughness={0.8} />
      </mesh>

      {/* Steel structural I-beam mullions */}
      {[-1.95, -0.78, 0.39, 1.56, 2.73].map((x, idx) => (
        <mesh key={`col-${idx}`} position={[x, 1.9, 1.76]}>
          <boxGeometry args={[0.14, 3.85, 0.18]} />
          <meshStandardMaterial color="#1c222b" metalness={0.82} roughness={0.35} />
        </mesh>
      ))}
      {[0.25, 1.85, 3.45].map((y, idx) => (
        <mesh key={`beam-${idx}`} position={[0.4, y, 1.76]}>
          <boxGeometry args={[5.35, 0.14, 0.2]} />
          <meshStandardMaterial color="#202731" metalness={0.82} roughness={0.32} />
        </mesh>
      ))}

      {/* Steel roof canopy overhang */}
      <mesh position={[-0.1, 3.56, 2.45]}>
        <boxGeometry args={[6.1, 0.18, 1.6]} />
        <meshStandardMaterial color="#1a2029" metalness={0.85} roughness={0.3} />
      </mesh>

      {/* Red Fire Sprinkler overhead pipe grid & nozzles */}
      <group position={[0.2, 3.38, 2.25]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.045, 0.045, 5.2, 14]} />
          <meshStandardMaterial color="#E52B24" metalness={0.65} roughness={0.32} />
        </mesh>
        {[-1.8, -0.9, 0, 0.9, 1.8].map((x, i) => (
          <group key={`spk-${i}`} position={[x, -0.09, 0]}>
            <mesh>
              <cylinderGeometry args={[0.025, 0.02, 0.12, 10]} />
              <meshStandardMaterial color="#c99a4a" metalness={0.9} roughness={0.22} />
            </mesh>
            <mesh position={[0, -0.07, 0]}>
              <coneGeometry args={[0.06, 0.05, 8]} />
              <meshStandardMaterial color="#e0b868" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 3D Smoke Detectors on underside of overhang */}
      {[-1.4, 0.4, 2.1].map((x, i) => (
        <group key={`det-${i}`} position={[x, 3.45, 2.65]}>
          <mesh>
            <cylinderGeometry args={[0.13, 0.16, 0.07, 20]} />
            <meshStandardMaterial color="#d8dde3" roughness={0.4} metalness={0.2} />
          </mesh>
          <mesh
            ref={(el) => { strobeRefs.current[i] = el }}
            position={[0, -0.04, 0.08]}
          >
            <sphereGeometry args={[0.026, 12, 12]} />
            <meshStandardMaterial color="#E52B24" emissive="#E52B24" emissiveIntensity={3} />
          </mesh>
        </group>
      ))}

      {/* 3D Fire Alarm Control Panel (right front steel column wall) */}
      <group position={[2.15, 1.4, 1.82]}>
        <mesh>
          <boxGeometry args={[0.68, 0.92, 0.18]} />
          <meshStandardMaterial color="#c8211b" metalness={0.45} roughness={0.35} />
        </mesh>
        {/* LCD status screen */}
        <mesh position={[0, 0.2, 0.095]}>
          <planeGeometry args={[0.46, 0.22]} />
          <meshStandardMaterial color="#091a12" emissive="#009846" emissiveIntensity={1.6} />
        </mesh>
        {/* Zone indicator LEDs */}
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2].map((col) => (
            <mesh key={`led-${row}-${col}`} position={[-0.14 + col * 0.14, -0.04 - row * 0.08, 0.096]}>
              <sphereGeometry args={[0.016, 8, 8]} />
              <meshStandardMaterial
                color={row === 0 && col === 0 ? '#E52B24' : '#00c45c'}
                emissive={row === 0 && col === 0 ? '#E52B24' : '#009846'}
                emissiveIntensity={2.2}
              />
            </mesh>
          ))
        )}
      </group>

      {/* 3D Manual Call Point */}
      <group position={[1.56, 1.28, 1.86]}>
        <mesh>
          <boxGeometry args={[0.16, 0.16, 0.08]} />
          <meshStandardMaterial color="#E52B24" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.043]}>
          <boxGeometry args={[0.1, 0.1, 0.01]} />
          <meshStandardMaterial color="#f5f5f5" emissive="#E52B24" emissiveIntensity={0.4} />
        </mesh>
      </group>

      {/* 3D Industrial Strobe / Fire Alarm Beacons */}
      {[-1.95, 2.73].map((x, i) => (
        <group key={`beacon-${i}`} position={[x, 2.55, 1.92]}>
          <mesh>
            <boxGeometry args={[0.16, 0.24, 0.12]} />
            <meshStandardMaterial color="#252c36" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh
            ref={(el) => { strobeRefs.current[3 + i] = el }}
            position={[0, 0.04, 0.08]}
          >
            <sphereGeometry args={[0.068, 16, 16]} />
            <meshStandardMaterial color="#ff3b33" emissive="#E52B24" emissiveIntensity={4.5} />
          </mesh>
          <pointLight position={[0, 0, 0.35]} color="#E52B24" intensity={4.5} distance={4.2} />
        </group>
      ))}

      {/* 3D Emergency Twin-Spot Light */}
      <group position={[-0.78, 2.95, 1.88]}>
        <mesh>
          <boxGeometry args={[0.42, 0.12, 0.1]} />
          <meshStandardMaterial color="#d2d7de" roughness={0.4} />
        </mesh>
        {[-0.14, 0.14].map((lx, idx) => (
          <mesh key={idx} position={[lx, 0.08, 0.02]}>
            <cylinderGeometry args={[0.045, 0.055, 0.08, 12]} />
            <meshStandardMaterial color="#ffffff" emissive="#dbeeff" emissiveIntensity={2.6} />
          </mesh>
        ))}
      </group>

      {/* 3D Industrial CCTV Dome / PTZ Camera (animated horizontal sweep) */}
      <group position={[-1.95, 3.35, 3.05]}>
        <mesh position={[0, 0.14, -0.05]}>
          <cylinderGeometry args={[0.04, 0.04, 0.28, 12]} />
          <meshStandardMaterial color="#2b3340" metalness={0.8} roughness={0.25} />
        </mesh>
        <group ref={cctvRef}>
          <mesh>
            <sphereGeometry args={[0.16, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
            <meshStandardMaterial color="#cfd5dc" metalness={0.5} roughness={0.3} />
          </mesh>
          <mesh position={[0, -0.04, 0]}>
            <sphereGeometry args={[0.135, 20, 20]} />
            <meshStandardMaterial color="#0b0d12" metalness={0.9} roughness={0.08} />
          </mesh>
          {/* Subtle camera scanning cone */}
          <mesh position={[0, -0.85, 1.05]} rotation={[-0.72, 0, 0]}>
            <coneGeometry args={[0.9, 2.2, 24, 1, true]} />
            <meshBasicMaterial
              color="#FF6B21"
              transparent
              opacity={0.07}
              side={THREE.DoubleSide}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      </group>

      {/* Subtle architectural scanning laser line */}
      <mesh ref={scanRef} position={[0.4, 1.2, 1.98]}>
        <planeGeometry args={[5.4, 0.06]} />
        <meshBasicMaterial
          color="#E52B24"
          transparent
          opacity={0.22}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Floating ambient hazard sensor rings */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.25}>
        <mesh position={[-2.2, 2.6, 2.9]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.26, 0.285, 32]} />
          <meshBasicMaterial color="#E52B24" transparent opacity={0.45} side={THREE.DoubleSide} />
        </mesh>
      </Float>

      {/* Lighting */}
      <ambientLight intensity={0.26} />
      <directionalLight position={[-6, 9, 6]} intensity={0.85} color="#cbd8ea" />
      <pointLight position={[-3.2, 4.2, 4.5]} intensity={14} color="#E52B24" distance={14} />
      <pointLight position={[3.6, 2.2, 4.2]} intensity={10} color="#FF6B21" distance={11} />
      <pointLight position={[2.2, 1.6, 3.0]} intensity={3.2} color="#009846" distance={6} />
      <fog attach="fog" args={['#080A0D', 9, 22]} />
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={1.6} position={[-6, 6, 4]} rotation={[0, Math.PI / 4, 0]} scale={[8, 4, 1]} color="#cbd8ea" />
        <Lightformer form="rect" intensity={2.2} position={[6, 3, 5]} rotation={[0, -Math.PI / 3, 0]} scale={[6, 4, 1]} color="#ff7f50" />
        <Lightformer form="ring" intensity={1.8} position={[-3, 5, 6]} scale={4} color="#E52B24" />
      </Environment>
    </group>
  )
}

class SceneErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}

export function HeroScene3D() {
  return (
    <SceneErrorBoundary fallback={null}>
      <div className="pointer-events-none absolute inset-0 opacity-90">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [4.2, 2.5, 11.4], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <IndustrialBuilding />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  )
}
