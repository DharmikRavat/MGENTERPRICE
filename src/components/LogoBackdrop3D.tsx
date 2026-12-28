import React, { Component, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

class BackdropErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    return this.state.hasError ? null : this.props.children
  }
}

function CinematicParticles({ phaseRef }: { phaseRef: React.MutableRefObject<number> }) {
  const pointsRef = useRef<THREE.Points>(null)
  const beamRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const count = 420

  const { positions, colors, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const spd = new Float32Array(count)
    const red = new THREE.Color('#E31E24')
    const green = new THREE.Color('#009846')
    const orange = new THREE.Color('#FF6B21')
    const white = new THREE.Color('#dce3ec')

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12
      spd[i] = 0.08 + Math.random() * 0.25

      const r = Math.random()
      const c = r < 0.28 ? red : r < 0.44 ? green : r < 0.56 ? orange : white
      col[i * 3] = c.r
      col[i * 3 + 1] = c.g
      col[i * 3 + 2] = c.b
    }
    return { positions: pos, colors: col, speeds: spd }
  }, [])

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime()
    const phase = phaseRef.current

    // Slow cinematic camera approach during Scene 1 -> settle by Scene 6
    const targetZ = phase < 1 ? 9.8 : phase < 2 ? 7.4 : phase < 4 ? 6.6 : 6.2
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, Math.min(delta * 1.4, 0.08))
    state.camera.position.x = Math.sin(t * 0.18) * 0.25
    state.camera.position.y = Math.cos(t * 0.14) * 0.12
    state.camera.lookAt(0, 0, 0)

    if (pointsRef.current) {
      const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < count; i++) {
        let x = attr.getX(i) + speeds[i] * delta * 0.9
        let y = attr.getY(i) + Math.sin(t * 0.6 + i) * delta * 0.04
        if (x > 9) x = -9
        attr.setXY(i, x, y)
      }
      attr.needsUpdate = true
      pointsRef.current.rotation.z = Math.sin(t * 0.08) * 0.04
    }

    if (beamRef.current) {
      beamRef.current.position.x = Math.sin(t * 0.35) * 2.2
      const mat = beamRef.current.material as THREE.MeshBasicMaterial
      const targetOp = phase >= 1 && phase < 5 ? 0.12 : 0.06
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOp, 0.05)
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.12
      const s = 1 + Math.sin(t * 0.6) * 0.025
      ringRef.current.scale.set(s, s, 1)
      const mat = ringRef.current.material as THREE.MeshBasicMaterial
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, phase >= 2 ? 0.18 : 0.05, 0.05)
    }
  })

  return (
    <group>
      <ambientLight intensity={0.25} />
      <pointLight position={[-4, 1.5, 4]} color="#E31E24" intensity={phaseRef.current >= 2 ? 12 : 4} distance={14} />
      <pointLight position={[2, 1.2, 4]} color="#009846" intensity={phaseRef.current >= 3 ? 10 : 0} distance={12} />

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.048}
          vertexColors
          transparent
          opacity={0.78}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Subtle volumetric light beam */}
      <mesh ref={beamRef} position={[0, 0, -2]} rotation={[0, 0, -0.35]}>
        <planeGeometry args={[2.8, 12]} />
        <meshBasicMaterial
          color="#E31E24"
          transparent
          opacity={0.08}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Subtle orbital ring */}
      <mesh ref={ringRef} position={[0, 0, -1.6]}>
        <ringGeometry args={[2.9, 2.93, 96]} />
        <meshBasicMaterial
          color="#FFFFFF"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}

export function LogoBackdrop3D({ phase }: { phase: number }) {
  const phaseRef = useRef(phase)
  phaseRef.current = phase

  return (
    <BackdropErrorBoundary>
      <div className="pointer-events-none absolute inset-0">
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 10], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <CinematicParticles phaseRef={phaseRef} />
        </Canvas>
      </div>
    </BackdropErrorBoundary>
  )
}
