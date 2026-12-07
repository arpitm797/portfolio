"use client";

import { Canvas } from "@react-three/fiber";
import { Float, MeshDistortMaterial, OrbitControls, Sphere, TorusKnot } from "@react-three/drei";

function Crystal() {
  return (
    <Float speed={1.25} rotationIntensity={0.35} floatIntensity={0.65}>
      <TorusKnot args={[0.82, 0.27, 180, 24, 2, 3]} rotation={[0.35, 0.2, 0]}>
        <MeshDistortMaterial color="#b49aff" emissive="#5032a8" emissiveIntensity={0.7} roughness={0.16} metalness={0.68} distort={0.14} speed={1.35} />
      </TorusKnot>
      <Sphere args={[0.12, 32, 32]} position={[1.35, 0.8, 0.2]}>
        <meshStandardMaterial color="#91e4fa" emissive="#247da1" emissiveIntensity={1.6} />
      </Sphere>
      <Sphere args={[0.075, 32, 32]} position={[-1.35, -0.75, 0.3]}>
        <meshStandardMaterial color="#e5c9a2" emissive="#8d5c32" emissiveIntensity={1.15} />
      </Sphere>
    </Float>
  );
}

export default function CrystalScene() {
  return (
    <div className="scene-shell" aria-label="Floating abstract 3D violet glass sculpture">
      <div className="scene-glow" />
      <Canvas camera={{ position: [0, 0, 4.4], fov: 42 }} dpr={[1, 1.6]}>
        <ambientLight intensity={1.2} />
        <pointLight position={[3, 3, 3]} intensity={26} color="#8ce3ff" />
        <pointLight position={[-3, -2, 2]} intensity={20} color="#9b79ff" />
        <pointLight position={[0, -3, -2]} intensity={8} color="#e2b883" />
        <Crystal />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.55} />
      </Canvas>
    </div>
  );
}
