import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, OrbitControls } from '@react-three/drei';

export const AnimatedSphere = () => {
  const meshRef = useRef();
  useFrame(({ clock }) => {
    meshRef.current.rotation.y = clock.getElapsedTime() / 3;
    meshRef.current.rotation.x = clock.getElapsedTime() / 6;
  });

  return (
    <mesh ref={meshRef} scale={2.5}>
      <sphereGeometry args={[1, 64, 64]} />
      <MeshDistortMaterial
        color="#00aaff"
        distort={0.35}
        speed={2}
        roughness={0}
        metalness={0.7}
      />
    </mesh>
  );
};

const AnimatedSphereCanvas = () => (
  <Canvas style={{ height: '300px', width: '100%' }} camera={{ position: [0, 0, 5], fov: 50 }}>
    <ambientLight intensity={0.5} />
    <pointLight position={[10, 10, 10]} intensity={1.5} />
    <AnimatedSphere />
    <OrbitControls enableZoom={false} enablePan={false} />
  </Canvas>
);

export default AnimatedSphereCanvas;