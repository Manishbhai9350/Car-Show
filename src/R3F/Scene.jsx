import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import Env from './Env'

const Scene = () => {
  return (
    <Canvas shadows>
        <OrbitControls minPolarAngle={Math.PI * .1} maxPolarAngle={Math.PI / 2} maxZoom={10} maxDistance={25} minDistance={2} />
        <PerspectiveCamera position={[0,7,7]} makeDefault fov={50} />
        <Env /> 
    </Canvas>
  )
}

export default Scene