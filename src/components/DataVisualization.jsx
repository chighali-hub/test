import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

// Données de visualisation (exemple : statistiques)
const dataPoints = [
  { value: 8, label: 'Q1', color: '#8b5cf6' },
  { value: 6, label: 'Q2', color: '#ec4899' },
  { value: 9, label: 'Q3', color: '#3b82f6' },
  { value: 7, label: 'Q4', color: '#06b6d4' },
  { value: 10, label: 'Q5', color: '#10b981' },
]

const DataVisualization = () => {
  const barsRef = useRef([])
  const groupRef = useRef()

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    barsRef.current.forEach((bar, index) => {
      if (bar) {
        // Animation de pulsation basée sur la valeur
        const scale = 1 + Math.sin(time * 2 + index) * 0.1
        bar.scale.y = scale
      }
    })
    
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(time * 0.5) * 0.2
    }
  })

  return (
    <group ref={groupRef}>
      {dataPoints.map((point, index) => {
        const x = (index - (dataPoints.length - 1) / 2) * 2.5
        const height = point.value * 0.3
        
        return (
          <group key={index} position={[x, 0, 0]}>
            <mesh
              ref={(el) => (barsRef.current[index] = el)}
              position={[0, height / 2, 0]}
              castShadow
            >
              <boxGeometry args={[0.8, height, 0.8]} />
              <meshStandardMaterial
                color={point.color}
                metalness={0.9}
                roughness={0.1}
                emissive={point.color}
                emissiveIntensity={0.4}
              />
            </mesh>
            
            <Text
              position={[0, height + 0.5, 0]}
              fontSize={0.3}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
            >
              {point.value}
            </Text>
            
            <Text
              position={[0, -1.5, 0]}
              fontSize={0.25}
              color="#b8b9c4"
              anchorX="center"
              anchorY="middle"
            >
              {point.label}
            </Text>
          </group>
        )
      })}
      
      <Text
        position={[0, 3, 0]}
        fontSize={0.6}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        Visualisation de Données 3D
      </Text>
    </group>
  )
}

export default DataVisualization

