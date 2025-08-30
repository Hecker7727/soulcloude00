import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { ThreeWorldOverlay } from "./Overlay";
import { Experience } from "./Experience";

export function ThreeWorld() {
  useEffect(() => {
    // Placeholder: this will be replaced with Theatre.js sequence and overlays
  }, []);

  return (
    <section className="relative w-screen h-screen overflow-hidden">
      <ThreeWorldOverlay onSelect={() => { /* TODO: camera tween per section */ }} />
      <Canvas
        shadows
        camera={{ position: [6, 5, 12], fov: 50 }}
        className="fixed inset-0 z-0 w-screen h-screen"
      >
        <color args={["#0a0a0a"]} attach="background" />
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
        <Suspense fallback={null}>
          <Experience />
          <OrbitControls enableDamping enablePan={false} />
        </Suspense>
      </Canvas>
    </section>
  );
}
