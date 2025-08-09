import { MeshReflectorMaterial } from '@react-three/drei'
import { useLoader } from '@react-three/fiber'
import React, { useEffect } from 'react'
import { RepeatWrapping, TextureLoader, /* LinearEncoding */ } from 'three'

const Ground = () => {

    const [NormalMap,RoughnessMap] = useLoader(TextureLoader,[
        '/Textures/normal.jpg',
        '/Textures/roughness.jpg',
    ])

    useEffect(() => {

        NormalMap.wrapS = RoughnessMap.wrapS = RepeatWrapping
        NormalMap.wrapT = RoughnessMap.wrapT = RepeatWrapping

        NormalMap.repeat.set(5,5)
        RoughnessMap.repeat.set(5,5)

        // NormalMap.encoding = LinearEncoding;
    },[NormalMap,RoughnessMap])

  return (
      <mesh castShadow receiveShadow position={[0,-2,0]} rotation={[-Math.PI/2,0,0]} >
            <planeGeometry  args={[50,50]} />
            {/* <MeshReflectorMaterial
                envMapIntensity={0}
                dithering={0}
                color={[.015,.015,.015]}
                roughness={.7}
                blur={[1000,500]}
                mixBlur={30}
                mixStrength={80}
                mixContrast={1}
                resolution={1024}
                mirror={0}
                depthScale={.01}
                minDepthThreshold={.9}
                maxDepthThreshold={1}
                depthToBlurRatioBias={.25}
                debug={0}
                reflectorOffset={.2}
                normalMap={NormalMap}
                roughnessMap={RoughnessMap}
            /> */}
            <meshStandardMaterial />
        </mesh>
  )
}

export default Ground