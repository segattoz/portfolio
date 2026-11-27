import { Canvas } from '@react-three/fiber';
import { DigitalCore, type CoreMotion } from './DigitalCore';
import { CoreFallback } from './CoreFallback';
export default function CoreCanvas({ active, ...motion }: CoreMotion & { active: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 44 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      frameloop={active && motion.animate ? 'always' : 'demand'}
      fallback={<CoreFallback />}
    >
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 5, 4]} color="#ffffff" intensity={4} />
      <directionalLight position={[-4, 0, 1]} color="#7e94bb" intensity={2} />
      <DigitalCore {...motion} />
    </Canvas>
  );
}
