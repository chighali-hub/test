import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Sphere } from '@react-three/drei'
import * as THREE from 'three'

const FloatingSphere = () => {
  const sphere1Ref = useRef()
  const sphere2Ref = useRef()
  const sphere3Ref = useRef()
  const groupRef = useRef()

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    if (sphere1Ref.current) {
      sphere1Ref.current.position.y = Math.sin(time * 1.5) * 0.5
      sphere1Ref.current.rotation.x += 0.01
      sphere1Ref.current.rotation.y += 0.01
    }
    
    if (sphere2Ref.current) {
      sphere2Ref.current.position.y = Math.sin(time * 1.5 + Math.PI / 3) * 0.5
      sphere2Ref.current.rotation.x -= 0.01
      sphere2Ref.current.rotation.z += 0.01
    }
    
    if (sphere3Ref.current) {
      sphere3Ref.current.position.y = Math.sin(time * 1.5 + (2 * Math.PI) / 3) * 0.5
      sphere3Ref.current.rotation.y -= 0.01
      sphere3Ref.current.rotation.z -= 0.01
    }
    
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005
    }
  })

  return (
    <group ref={groupRef}>
      <Sphere ref={sphere1Ref} args={[1, 64, 64]} position={[-3, 0, 0]} castShadow>
        <MeshDistortMaterial
          color="#8b5cf6"
          distort={0.4}
          speed={1.5}
          roughness={0.05}
          metalness={0.95}
          emissive="#8b5cf6"
          emissiveIntensity={0.3}
        />
      </Sphere>
      
      <Sphere ref={sphere2Ref} args={[1, 64, 64]} position={[0, 0, 0]} castShadow>
        <MeshDistortMaterial
          color="#ec4899"
          distort={0.5}
          speed={2}
          roughness={0.05}
          metalness={0.95}
          emissive="#ec4899"
          emissiveIntensity={0.3}
        />
      </Sphere>
      
      <Sphere ref={sphere3Ref} args={[1, 64, 64]} position={[3, 0, 0]} castShadow>
        <MeshDistortMaterial
          color="#3b82f6"
          distort={0.3}
          speed={1.8}
          roughness={0.05}
          metalness={0.95}
          emissive="#3b82f6"
          emissiveIntensity={0.3}
        />
      </Sphere>
    </group>
  )
}

export default FloatingSphere

