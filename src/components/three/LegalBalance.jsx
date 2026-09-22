import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";

/** Terazi formu — hukuk temasına uygun, abartısız. */
export default function LegalBalance() {
  const beam = useRef();
  const pans = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const tilt = Math.sin(t * 0.35) * 0.06;
    if (beam.current) beam.current.rotation.z = tilt;
    if (pans.current) pans.current.rotation.z = -tilt * 0.5;
  });

  return (
    <group position={[0, 0.1, 0]} rotation={[0, 0.25, 0]} scale={0.95}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 6, 4]} intensity={1.1} color="#fef3c7" />
      <spotLight position={[-3, 5, 2]} intensity={0.4} color="#64748b" />

      <Float speed={0.5} floatIntensity={0.06}>
        <group>
          <mesh position={[0, -0.95, 0]}>
            <cylinderGeometry args={[0.08, 0.12, 1.1, 24]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.55} roughness={0.4} />
          </mesh>
          <mesh position={[0, -1.45, 0]}>
            <cylinderGeometry args={[0.55, 0.55, 0.06, 32]} />
            <meshStandardMaterial color="#475569" metalness={0.4} roughness={0.5} />
          </mesh>

          <group ref={beam} position={[0, -0.35, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.035, 0.035, 2.4, 16]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.65} roughness={0.35} />
            </mesh>
            <mesh position={[0, 0.22, 0]}>
              <sphereGeometry args={[0.07, 16, 16]} />
              <meshStandardMaterial color="#fbbf24" metalness={0.7} roughness={0.3} />
            </mesh>
          </group>

          <group ref={pans}>
            <group position={[-1.05, -0.55, 0]}>
              <mesh>
                <cylinderGeometry args={[0.42, 0.38, 0.07, 24]} />
                <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.45} />
              </mesh>
            </group>
            <group position={[1.05, -0.55, 0]}>
              <mesh>
                <cylinderGeometry args={[0.42, 0.38, 0.07, 24]} />
                <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.45} />
              </mesh>
            </group>
          </group>
        </group>
      </Float>
    </group>
  );
}
