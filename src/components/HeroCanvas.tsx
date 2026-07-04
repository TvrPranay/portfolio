import { Suspense, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Icosahedron, TorusKnot, Sphere, Environment } from "@react-three/drei";
import type { Group } from "three";

function Scene({ mouse }: { mouse: { x: number; y: number } }) {
  const group = useRef<Group>(null);
  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.15;
    // parallax
    const targetX = mouse.y * 0.3;
    const targetY = mouse.x * 0.5;
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.05;
    group.current.position.x += (mouse.x * 0.6 - group.current.position.x) * 0.05;
    group.current.position.y += (-mouse.y * 0.4 - group.current.position.y) * 0.05;
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={1.2} floatIntensity={2}>
        <Icosahedron args={[1.1, 0]} position={[-2.4, 1.1, 0]}>
          <meshStandardMaterial color="#2D5BFF" roughness={0.25} metalness={0.15} />
        </Icosahedron>
      </Float>
      <Float speed={1.1} rotationIntensity={2} floatIntensity={1.6}>
        <TorusKnot args={[0.85, 0.28, 128, 24]} position={[2.2, 0.4, -0.5]}>
          <meshStandardMaterial color="#FF5C5C" roughness={0.35} metalness={0.2} />
        </TorusKnot>
      </Float>
      <Float speed={1.8} rotationIntensity={1.5} floatIntensity={2.4}>
        <Icosahedron args={[0.7, 0]} position={[1.4, -1.6, 0.8]}>
          <meshStandardMaterial color="#C6F135" roughness={0.3} />
        </Icosahedron>
      </Float>
      <Float speed={1.3} rotationIntensity={1} floatIntensity={1.8}>
        <Sphere args={[0.55, 32, 32]} position={[-2.2, -1.4, 0.6]}>
          <meshStandardMaterial color="#FFD23F" roughness={0.4} />
        </Sphere>
      </Float>
      <Float speed={1} rotationIntensity={1.6} floatIntensity={1.4}>
        <Icosahedron args={[0.5, 0]} position={[0.2, 1.9, -0.4]}>
          <meshStandardMaterial color="#6C2BD9" roughness={0.35} />
        </Icosahedron>
      </Float>
    </group>
  );
}

export function HeroCanvas() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const handler = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [isMobile]);

  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} />
      <directionalLight position={[-5, -3, -5]} intensity={0.6} color="#FF5C5C" />
      <Suspense fallback={null}>
        <Scene mouse={mouse} />
        <Environment preset="studio" />
      </Suspense>
    </Canvas>
  );
}
