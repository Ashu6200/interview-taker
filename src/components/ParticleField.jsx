'use client'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, MeshTransmissionMaterial } from '@react-three/drei'
import { useRef, useMemo, Suspense } from 'react'
import * as THREE from 'three'

function FloatingOrb({ position, scale, speed, color, distort = 0.3, opacity = 0.12 }) {
    const mesh = useRef()

    useFrame((state) => {
        const t = state.clock.elapsedTime
        mesh.current.rotation.x = t * speed * 0.15
        mesh.current.rotation.z = t * speed * 0.1
    })

    return (
        <Float speed={speed * 0.8} rotationIntensity={0.4} floatIntensity={1.5}>
            <mesh ref={mesh} position={position} scale={scale}>
                <icosahedronGeometry args={[1, 3]} />
                <MeshDistortMaterial
                    color={color}
                    transparent
                    opacity={opacity}
                    distort={distort}
                    speed={1.5}
                    roughness={0.2}
                    metalness={0.1}
                />
            </mesh>
        </Float>
    )
}

function ParticleCloud({ count = 120, color = '#000000' }) {
    const points = useRef()
    const positions = useMemo(() => {
        const pos = new Float32Array(count * 3)
        for (let i = 0; i < count; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 14
            pos[i * 3 + 1] = (Math.random() - 0.5) * 8
            pos[i * 3 + 2] = (Math.random() - 0.5) * 6
        }
        return pos
    }, [count])

    useFrame((state) => {
        const t = state.clock.elapsedTime
        points.current.rotation.y = t * 0.02
        points.current.rotation.x = Math.sin(t * 0.01) * 0.1
    })

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={positions}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.03}
                color={color}
                transparent
                opacity={0.5}
                sizeAttenuation
            />
        </points>
    )
}

function Scene({ variant = 'default' }) {
    const configs = {
        default: {
            orbs: [
                { position: [-4, 1.5, -3], scale: 1.8, speed: 0.8, color: '#000000', distort: 0.35, opacity: 0.08 },
                { position: [3.5, -1, -4], scale: 1.2, speed: 1.2, color: '#71717a', distort: 0.4, opacity: 0.06 },
                { position: [0.5, 2, -2], scale: 0.7, speed: 1.5, color: '#09090b', distort: 0.5, opacity: 0.1 },
                { position: [-2, -2, -5], scale: 2, speed: 0.6, color: '#3f3f46', distort: 0.25, opacity: 0.05 },
            ],
            particles: true,
            particleColor: '#3f3f46',
        },
        cta: {
            orbs: [
                { position: [-3, 1, -2], scale: 2, speed: 0.5, color: '#000000', distort: 0.3, opacity: 0.06 },
                { position: [4, -1.5, -3], scale: 1.5, speed: 0.8, color: '#71717a', distort: 0.35, opacity: 0.04 },
                { position: [1, 2.5, -4], scale: 1, speed: 1, color: '#09090b', distort: 0.4, opacity: 0.08 },
            ],
            particles: true,
            particleColor: '#3f3f46',
        },
    }

    const config = configs[variant] || configs.default

    return (
        <>
            <ambientLight intensity={0.3} />
            <directionalLight position={[5, 5, 5]} intensity={0.2} />
            {config.orbs.map((orb, i) => (
                <FloatingOrb key={i} {...orb} />
            ))}
            {config.particles && (
                <ParticleCloud count={80} color={config.particleColor || '#000000'} />
            )}
        </>
    )
}

export default function ParticleField({ variant = 'default', className = '' }) {
    return (
        <div className={`absolute inset-0 pointer-events-none ${className}`} style={{ zIndex: 0 }}>
            <Suspense fallback={null}>
                <Canvas
                    camera={{ position: [0, 0, 5], fov: 60 }}
                    dpr={[1, 1.5]}
                    gl={{ antialias: true, alpha: true }}
                    style={{ background: 'transparent' }}
                >
                    <Scene variant={variant} />
                </Canvas>
            </Suspense>
        </div>
    )
}
