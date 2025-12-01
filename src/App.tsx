import './App.css'

import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';

function App() {

  const objectUrl = '/models/model.glb'; // bytesToObjectUrl(bytes);

  console.log(`objectUrl: ${objectUrl}`);

  const gltf = useGLTF(objectUrl);

  console.log(`scene: ${gltf.scene}`);

  return (
    <Canvas>
      <ambientLight/>
      <directionalLight position={[5,5,5]} />
      <primitive object={gltf.scene} />
      <OrbitControls />
    </Canvas>
  )
}

export default App