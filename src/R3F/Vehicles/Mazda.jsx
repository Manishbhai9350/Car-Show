import { useAnimations, useGLTF } from '@react-three/drei'
import React, { useEffect } from 'react'

const Mazda = () => {

    const { scene, animations } = useGLTF('/Mazda/scene.gltf')

    console.log()

    const { actions } = useAnimations(animations)

    useEffect(() => {

        scene.traverse(node => {
            if(node.isObject3D){
                node.receiveShadow = true;
                node.castShadow = true;
            }
        })
      
        console.log(actions)
      return () => {
        
      }
    }, [])  
    

  return (
    <group position={[-3,.07,-2]} >
        <primitive object={scene} />
    </group>
  )
}

export default Mazda