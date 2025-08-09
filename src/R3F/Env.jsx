import { MeshReflectorMaterial } from "@react-three/drei";
import React from "react";
import Ground from "./Ground";
import Truck from "./Vehicles/Truck";
import Mazda from "./Vehicles/Mazda";

const Env = () => {
  return (
    <>

    <color args={[0,0,0]} attach={"background"} />

    {/* Lighting  */}

    <spotLight
        intensity={3}
        color={[.4,.2,.7]}
        penumbra={.9}
        angle={1}
        position={[-5,5,0]}
    />
    <spotLight
        intensity={3}
        color={[.8,.3,.45]}
        penumbra={.9}
        angle={1}
        position={[5,5,0]}
        castShadow
    />
    <spotLight
        intensity={10}
        color={[1,1,1]}
        angle={1.5}
        position={[0,5,0]}
        castShadow
    />

    {/* <Truck /> */}

    <Mazda />

    <Ground />


      
    </>
  );
};

export default Env;
