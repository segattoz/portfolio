import { useMemo, useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group, Mesh, PointLight, Quaternion, Vector3, MathUtils } from 'three';
import type { MotionValue } from 'motion/react';
import { frameVertices, particleBuffer, connectionBuffer } from './coreGeometry';
export interface CoreMotion {
  pointer: RefObject<{ x: number; y: number }>;
  progress: MotionValue<number>;
  animate: boolean;
}
function Strut({ from, to }: { from: Vector3; to: Vector3 }) {
  const configuration = useMemo(
    () => ({
      mid: from.clone().add(to).multiplyScalar(0.5),
      length: from.distanceTo(to),
      quaternion: new Quaternion().setFromUnitVectors(
        new Vector3(0, 1, 0),
        to.clone().sub(from).normalize(),
      ),
    }),
    [from, to],
  );
  return (
    <mesh position={configuration.mid} quaternion={configuration.quaternion}>
      <cylinderGeometry args={[0.035, 0.035, configuration.length, 8]} />
      <meshStandardMaterial color="#bfc4cd" metalness={0.85} roughness={0.25} />
    </mesh>
  );
}
export function DigitalCore({ pointer, progress, animate }: CoreMotion) {
  const group = useRef<Group>(null),
    inner = useRef<Mesh>(null),
    light = useRef<PointLight>(null);
  // O loop altera objetos Three diretamente. Não cria estado React a cada quadro.
  useFrame((state, delta) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const scroll = progress.get();
    group.current.rotation.y = MathUtils.damp(
      group.current.rotation.y,
      (animate ? t * 0.11 : 0) + pointer.current.x * 0.3 + scroll * 1.3,
      3,
      delta,
    );
    group.current.rotation.x = MathUtils.damp(
      group.current.rotation.x,
      -0.15 + pointer.current.y * 0.18 + scroll * 0.35,
      3,
      delta,
    );
    group.current.position.y = animate ? Math.sin(t * 0.4) * 0.09 : 0;
    if (inner.current) {
      inner.current.rotation.y = animate ? -t * 0.18 : 0;
      inner.current.scale.setScalar(1 + (animate ? Math.sin(t * 1.5) * 0.045 : 0));
    }
    if (light.current) light.current.intensity = animate ? 9 + Math.sin(t * 1.5) * 3 : 9;
    state.camera.position.x = MathUtils.damp(
      state.camera.position.x,
      pointer.current.x * 0.2,
      2,
      delta,
    );
    state.camera.lookAt(0, 0, 0);
  });
  return (
    <group ref={group} rotation={[-0.15, 0.4, -0.28]}>
      {[0, 1, 2].map((index) => (
        <group key={index} rotation={[0, (index * Math.PI) / 3, index * 0.25]}>
          {frameVertices.map((point, i) => (
            <Strut key={i} from={point} to={frameVertices[(i + 1) % 4]} />
          ))}
        </group>
      ))}
      <mesh ref={inner}>
        <octahedronGeometry args={[0.76, 0]} />
        <meshStandardMaterial
          color="#131b35"
          metalness={0.8}
          roughness={0.15}
          emissive="#214ee2"
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh scale={1.15}>
        <octahedronGeometry args={[0.76, 0]} />
        <meshBasicMaterial color="#779aff" wireframe transparent opacity={0.7} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particleBuffer, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#a9c4ff" size={0.028} transparent opacity={0.7} sizeAttenuation />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[connectionBuffer, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#7797d5" transparent opacity={0.14} />
      </lineSegments>
      {frameVertices.map((point, index) => (
        <mesh key={index} position={point}>
          <octahedronGeometry args={[0.09, 0]} />
          <meshBasicMaterial color="#c5d6ff" />
        </mesh>
      ))}
      <pointLight ref={light} position={[1, 1, 2]} color="#638eff" intensity={10} distance={12} />
    </group>
  );
}
