import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Environment, Stars } from '@react-three/drei'
import { Suspense, useState } from 'react'
import InteractiveCube from './InteractiveCube'
import FloatingSphere from './FloatingSphere'
import DataVisualization from './DataVisualization'
import './Scene3D.css'

const Scene3D = () => {
  const [selectedView, setSelectedView] = useState('interactive')

  return (
    <div className="scene-container">
      <div className="scene-controls">
        <button 
          className={`control-btn ${selectedView === 'interactive' ? 'active' : ''}`}
          onClick={() => setSelectedView('interactive')}
        >
          Cube Interactif
        </button>
        <button 
          className={`control-btn ${selectedView === 'floating' ? 'active' : ''}`}
          onClick={() => setSelectedView('floating')}
        >
          Sphères Flottantes
        </button>
        <button 
          className={`control-btn ${selectedView === 'data' ? 'active' : ''}`}
          onClick={() => setSelectedView('data')}
        >
          Visualisation de Données
        </button>
      </div>

      <div className="canvas-wrapper">
        <Canvas
          shadows
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={3}
            maxDistance={15}
          />
          
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} castShadow />
          <pointLight position={[-10, -10, -5]} intensity={0.8} color="#8b5cf6" />
          <pointLight position={[10, -10, -5]} intensity={0.8} color="#ec4899" />
          <pointLight position={[0, 10, 0]} intensity={0.6} color="#3b82f6" />
          
          <Environment preset="night" />
          <Stars radius={100} depth={50} count={5000} factor={4} fade speed={1} />

          <Suspense fallback={null}>
            {selectedView === 'interactive' && <InteractiveCube />}
            {selectedView === 'floating' && <FloatingSphere />}
            {selectedView === 'data' && <DataVisualization />}
          </Suspense>
        </Canvas>
      </div>

      <div className="scene-info">
        <h3>Contrôles</h3>
        <p>🖱️ Cliquez et glissez pour faire tourner la scène</p>
        <p>🔍 Utilisez la molette pour zoomer</p>
        <p>🎯 Cliquez sur les objets pour interagir</p>
      </div>
    </div>
  )
}

export default Scene3D

