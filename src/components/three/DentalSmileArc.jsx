import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
/** Diş dizisi — gülüş hattını andıran sade form (dekoratif orb değil). */
export default function DentalSmileArc() {
  const group = useRef();
  const teeth = useMemo(() => {
    const count = 9;
    const radius = 1.35;
    const start = Math.PI * 0.15;
    const end = Math.PI * 0.85;
    return Array.from({ length: count }, (_, i) => {
      const t = i / (count - 1);
      const a = start + (end - start) * t;
      return {
        position: [Math.cos(a) * radius, Math.sin(a) * radius * 0.55 - 0.15, 0],
        scale: 0.11 + (1 - Math.abs(t - 0.5) * 1.4) * 0.05,
      };
    });
  }, []);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.12) * 0.04;
  });

  return (
    <group ref={group} position={[0, -0.15, 0]} rotation={[0.15, -0.35, 0]}>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={1.15} color="#fff7ed" />
      <directionalLight position={[-4, 1, 2]} intensity={0.35} color="#99f6e4" />
      <Float speed={0.6} floatIntensity={0.08} rotationIntensity={0.02}>
        <group>
          {teeth.map((t, i) => (
            <mesh key={i} position={t.position} scale={[t.scale * 0.85, t.scale * 1.15, t.scale * 0.7]}>
              <capsuleGeometry args={[0.35, 0.55, 8, 16]} />
              <meshPhysicalMaterial
                color="#f8fafc"
                roughness={0.12}
                metalness={0.05}
                clearcoat={0.85}
                clearcoatRoughness={0.15}
                envMapIntensity={0.8}
              />
            </mesh>
          ))}
          <mesh position={[0, -0.55, -0.08]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.05, 0.018, 8, 64, Math.PI * 0.72]} />
            <meshStandardMaterial color="#d4b06a" metalness={0.6} roughness={0.35} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}
