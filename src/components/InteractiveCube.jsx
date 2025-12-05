import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { MeshDistortMaterial, Text } from '@react-three/drei'
import * as THREE from 'three'

const InteractiveCube = () => {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.01
      
      if (hovered) {
        meshRef.current.rotation.y += 0.02
      }
      
      // Animation de pulsation
      const scale = clicked ? 1.2 : hovered ? 1.1 : 1
      meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1)
    }
  })

  return (
    <group>
      <mesh
        ref={meshRef}
        onClick={() => setClicked(!clicked)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[2, 2, 2]} />
        <MeshDistortMaterial
          color={clicked ? "#ec4899" : hovered ? "#8b5cf6" : "#3b82f6"}
          distort={0.3}
          speed={2}
          roughness={0.05}
          metalness={0.95}
          emissive={clicked ? "#ec4899" : hovered ? "#8b5cf6" : "#3b82f6"}
          emissiveIntensity={hovered ? 0.4 : clicked ? 0.5 : 0.2}
        />
      </mesh>
      
      <Text
        position={[0, -3, 0]}
        fontSize={0.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {clicked ? "Cliqué !" : hovered ? "Survolez-moi" : "Cube Interactif"}
      </Text>
    </group>
  )
}

export default InteractiveCube

