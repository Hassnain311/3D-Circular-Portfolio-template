import React from 'react'
import { Canvas } from '@react-three/fiber'
import "./style.css";
import { OrbitControls } from '@react-three/drei';

import Cyl from "./Cyl";
import { Bloom, EffectComposer, ToneMapping } from '@react-three/postprocessing';
const App = () => {

  return (
    <>
    <Canvas flat camera={{ fov: 30 }}>
      <OrbitControls />
      <ambientLight />
      <Cyl />
      <EffectComposer>
        <Bloom
          mipmapBlur
          intensity={7.0} // The bloom intensity.
          luminanceThreshold={0} // luminance threshold. Raise this value to mask out darker elements in the scene.
          luminanceSmoothing={0} // smoothness of the luminance threshold. Range is [0, 1]
        />
        {/* <ToneMapping adaptive /> */}

      </EffectComposer>

    </Canvas>
    <div className='w-full bg-black py-22'>
      <h1 className='text-white'>Welcome to my Portfolio</h1>
    </div>
    </>
    
   
    
  )
}

export default App
