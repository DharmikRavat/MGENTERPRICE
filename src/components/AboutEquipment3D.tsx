import React, { Component, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

class AboutErrorBoundary extends Component<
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

function SafetyEquipmentAssembly() {
  const groupRef = useRef<THREE.Group>(null)
  const beaconRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.35
      groupRef.current.position.y = Math.sin(t * 1.1) * 0.08
    }
    if (beaconRef.current) {
      const p = Math.pow(Math.max(0, Math.sin(t * 3.5)), 3)
      const mat = beaconRef.current.material as THREE.MeshStandardMaterial
      mat.emissiveIntensity = 1.4 + p * 4.5
    }
  })

  return (
    <group ref={groupRef} position={[0, -0.15, 0]}>
      {/* Brushed steel pedestal ring */}
      <mesh position={[0, -1.25, 0]}>
        <cylinderGeometry args={[1.65, 1.8, 0.14, 48]} />
        <meshStandardMaterial color="#181d25" metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh position={[0, -1.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.45, 1.5, 48]} />
        <meshBasicMaterial color="#E52B24" transparent opacity={0.6} />
      </mesh>

      {/* Main Red Fire Alarm Control Panel Cabinet */}
      <group position={[0, 0.05, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.45, 1.9, 0.56]} />
          <meshStandardMaterial color="#cc221b" metalness={0.45} roughness={0.32} />
        </mesh>
        {/* Front recessed dark bezel */}
        <mesh position={[0, 0.05, 0.285]}>
          <boxGeometry args={[1.22, 1.62, 0.04]} />
          <meshStandardMaterial color="#161b22" metalness={0.65} roughness={0.38} />
        </mesh>
        {/* Glowing green diagnostic LCD */}
        <mesh position={[0, 0.45, 0.31]}>
          <planeGeometry args={[0.92, 0.42]} />
          <meshStandardMaterial color="#052113" emissive="#009846" emissiveIntensity={1.6} />
        </mesh>
        {/* Status LED matrix */}
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3, 4].map((c) => (
            <mesh key={`${r}-${c}`} position={[-0.36 + c * 0.18, 0.02 - r * 0.16, 0.315]}>
              <sphereGeometry args={[0.026, 12, 12]} />
              <meshStandardMaterial
                color={r === 0 && c < 2 ? '#E52B24' : '#00c45c'}
                emissive={r === 0 && c < 2 ? '#E52B24' : '#009846'}
                emissiveIntensity={2.0}
              />
            </mesh>
          ))
        )}
        {/* Key lock & keypad bar */}
        <mesh position={[0.42, -0.52, 0.315]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.055, 0.055, 0.04, 16]} />
          <meshStandardMaterial color="#c9cfd6" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Pressurized Fire Suppression Cylinder on right */}
      <group position={[1.15, -0.35, -0.15]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.26, 0.26, 1.38, 28]} />
          <meshStandardMaterial color="#d4261f" metalness={0.55} roughness={0.28} />
        </mesh>
        <mesh position={[0, 0.69, 0]}>
          <sphereGeometry args={[0.26, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#d4261f" metalness={0.55} roughness={0.28} />
        </mesh>
        {/* Brass valve assembly */}
        <mesh position={[0, 0.99, 0]}>
          <cylinderGeometry args={[0.07, 0.09, 0.22, 16]} />
          <meshStandardMaterial color="#d4a64c" metalness={0.9} roughness={0.22} />
        </mesh>
      </group>

      {/* Industrial Dome Smoke Detector floating on left */}
      <group position={[-1.08, 0.55, 0.35]} rotation={[0.35, 0.4, -0.18]}>
        <mesh>
          <cylinderGeometry args={[0.34, 0.4, 0.16, 32]} />
          <meshStandardMaterial color="#e4e8ed" roughness={0.35} metalness={0.18} />
        </mesh>
        <mesh position={[0, 0.12, 0]}>
          <cylinderGeometry args={[0.22, 0.3, 0.1, 32]} />
          <meshStandardMaterial color="#272d36" roughness={0.45} metalness={0.5} />
        </mesh>
        <mesh position={[0.24, 0.02, 0.2]}>
          <sphereGeometry args={[0.036, 12, 12]} />
          <meshStandardMaterial color="#E52B24" emissive="#E52B24" emissiveIntensity={3.5} />
        </mesh>
      </group>

      {/* Top Revolving Fire Hooter Beacon */}
      <group position={[0, 1.18, 0]}>
        <mesh>
          <cylinderGeometry args={[0.18, 0.22, 0.18, 24]} />
          <meshStandardMaterial color="#212731" metalness={0.75} roughness={0.3} />
        </mesh>
        <mesh ref={beaconRef} position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.12, 0.15, 0.24, 24]} />
          <meshStandardMaterial
            color="#ff3b33"
            emissive="#E52B24"
            emissiveIntensity={3.2}
            transparent
            opacity={0.9}
          />
        </mesh>
      </group>
    </group>
  )
}

export function AboutEquipment3D() {
  const fallback = (
    <div className="flex h-[380px] items-center justify-center p-6 sm:h-[440px]">
      <img
        src="/assets/equipment/fire-alarm-panels.png"
        alt="Fire Alarm Control Panels & Detection Equipment"
        className="max-h-full w-auto object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.6)]"
        loading="lazy"
      />
    </div>
  )

  return (
    <AboutErrorBoundary fallback={fallback}>
      <div className="relative h-[420px] w-full sm:h-[480px]">
        <div
          className="pointer-events-none absolute inset-6 rounded-full blur-[90px]"
          style={{ background: 'radial-gradient(circle, rgba(229,43,36,0.22) 0%, rgba(255,107,33,0.12) 45%, transparent 75%)' }}
        />
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.9, 5.1], fov: 38 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.45} />
          <directionalLight position={[5, 6, 5]} intensity={1.15} color="#ffffff" />
          <pointLight position={[-4, 2, 3]} intensity={12} color="#E52B24" distance={10} />
          <pointLight position={[4, 1, 2]} intensity={8} color="#FF6B21" distance={9} />
          <SafetyEquipmentAssembly />
          <ContactShadows position={[0, -1.32, 0]} opacity={0.45} scale={6} blur={2.4} far={4} />
          <Environment resolution={128} frames={1}>
            <Lightformer form="rect" intensity={2.0} position={[0, 8, 2]} rotation={[Math.PI / 2, 0, 0]} scale={[10, 10, 1]} color="#eef3f8" />
            <Lightformer form="rect" intensity={2.4} position={[-6, 3, 4]} rotation={[0, Math.PI / 3, 0]} scale={[6, 6, 1]} color="#E52B24" />
            <Lightformer form="rect" intensity={2.0} position={[6, 3, 4]} rotation={[0, -Math.PI / 3, 0]} scale={[6, 6, 1]} color="#FF6B21" />
          </Environment>
          <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
        </Canvas>
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-[#080A0D]/75 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#A7ADB5] backdrop-blur-md">
          Drag to Rotate 3D Equipment
        </div>
      </div>
    </AboutErrorBoundary>
  )
}
