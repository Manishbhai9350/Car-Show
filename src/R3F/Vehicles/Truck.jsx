import { useGLTF } from '@react-three/drei'
import React from 'react'

const Truck = () => {

    const { scene } = useGLTF('/truck/scene.gltf');



  return (
    <group position={[-1.7,-2,4]} scale={[.01,.01,.01]}>
        <primitive object={scene} />
    </group>
  )
}

export default Truck