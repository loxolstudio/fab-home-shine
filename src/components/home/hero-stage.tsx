import { Environment, Float, Lightformer, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

// Shared input state, written by window listeners and read every frame.
const input = { x: 0, y: 0, scroll: 0 };

type Vec3 = [number, number, number];
type Panel = { position: Vec3; rotation: Vec3; size: [number, number]; speed: number };

const PANELS: Panel[] = [
  { position: [0.1, 0.2, 0.4], rotation: [0.05, -0.45, 0.04], size: [2.1, 3.3], speed: 1.1 },
  { position: [-1.9, -0.5, -1.2], rotation: [-0.08, 0.35, -0.06], size: [1.6, 2.6], speed: 0.8 },
  { position: [2.0, 0.9, -1.6], rotation: [0.1, -0.7, 0.08], size: [1.5, 2.4], speed: 1.4 },
  { position: [1.5, -1.5, 1.2], rotation: [0.2, -0.25, -0.12], size: [1.1, 1.5], speed: 1.7 },
  { position: [-1.1, 1.7, 0.9], rotation: [-0.15, 0.5, 0.1], size: [1.0, 1.3], speed: 1.3 },
];

const BARS: { position: Vec3; height: number }[] = [
  { position: [-2.6, 0.4, -3.2], height: 5 },
  { position: [0.9, -0.6, -3.6], height: 6 },
  { position: [3.1, 0.8, -3.0], height: 4 },
];

function GlassPanel({ panel, animate }: { panel: Panel; animate: boolean }) {
  return (
    <Float
      speed={animate ? panel.speed : 0}
      rotationIntensity={0.35}
      floatIntensity={0.9}
      floatingRange={[-0.12, 0.12]}
    >
      <RoundedBox
        args={[panel.size[0], panel.size[1], 0.09]}
        radius={0.04}
        smoothness={4}
        position={panel.position}
        rotation={panel.rotation}
      >
        <meshPhysicalMaterial
          transmission={1}
          thickness={0.9}
          roughness={0.04}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0}
          color="#d9f2ff"
          attenuationColor="#7dd3fc"
          attenuationDistance={5}
          envMapIntensity={1.5}
        />
      </RoundedBox>
    </Float>
  );
}

function Droplets({ count, animate }: { count: number; animate: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const drops = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 11,
        y: (Math.random() - 0.5) * 10,
        z: -3 + Math.random() * 5.5,
        speed: 0.18 + Math.random() * 0.55,
        size: 0.035 + Math.random() * 0.1,
        phase: Math.random() * Math.PI * 2,
      })),
    [count],
  );

  useFrame((state, delta) => {
    const instanced = mesh.current;
    if (!instanced) return;
    const t = state.clock.elapsedTime;
    const step = Math.min(delta, 0.05);
    drops.forEach((drop, index) => {
      if (animate) {
        drop.y -= drop.speed * step;
        if (drop.y < -5) drop.y = 5;
      }
      dummy.position.set(drop.x + Math.sin(t * 0.6 + drop.phase) * 0.08, drop.y, drop.z);
      dummy.scale.set(drop.size, drop.size * 1.3, drop.size);
      dummy.updateMatrix();
      instanced.setMatrixAt(index, dummy.matrix);
    });
    instanced.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <sphereGeometry args={[1, 24, 24]} />
      <meshPhysicalMaterial
        color="#c7ecff"
        roughness={0}
        metalness={0.15}
        clearcoat={1}
        clearcoatRoughness={0}
        envMapIntensity={2.4}
        transparent
        opacity={0.9}
      />
    </instancedMesh>
  );
}

function Stage({ animate }: { animate: boolean }) {
  const rig = useRef<THREE.Group>(null);
  const viewportWidth = useThree((state) => state.viewport.width);
  const wide = viewportWidth > 6.5;

  useFrame((_, delta) => {
    const group = rig.current;
    if (!group) return;
    const ease = 1 - Math.exp(-Math.min(delta, 0.05) * 3);
    group.rotation.y += (input.x * 0.2 - group.rotation.y) * ease;
    group.rotation.x += (-input.y * 0.12 - group.rotation.x) * ease;
    group.position.y += (input.scroll * 2.4 - group.position.y) * ease;
  });

  return (
    <group position={[wide ? viewportWidth * 0.24 : 0.3, wide ? 0 : 0.6, 0]} scale={wide ? 1 : 0.7}>
      <group ref={rig}>
        {BARS.map((bar) => (
          <mesh key={bar.position.join()} position={bar.position}>
            <boxGeometry args={[0.035, bar.height, 0.035]} />
            <meshBasicMaterial color="#38bdf8" toneMapped={false} />
          </mesh>
        ))}
        {PANELS.map((panel) => (
          <GlassPanel key={panel.position.join()} panel={panel} animate={animate} />
        ))}
        <Droplets count={wide ? 90 : 55} animate={animate} />
      </group>
    </group>
  );
}

class StageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function HeroStage() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    const onMedia = () => setReduced(media.matches);
    media.addEventListener("change", onMedia);

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      input.x = (event.clientX / window.innerWidth) * 2 - 1;
      input.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    const onScroll = () => {
      input.scroll = Math.min(1.5, window.scrollY / Math.max(1, window.innerHeight));
    };
    onScroll();
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const el = wrap.current;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry) setVisible(entry.isIntersecting);
    });
    if (el) observer.observe(el);

    return () => {
      media.removeEventListener("change", onMedia);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={wrap} data-testid="hero-stage" className="absolute inset-0">
      <StageBoundary>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 9], fov: 35 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          frameloop={reduced ? "demand" : visible ? "always" : "never"}
        >
          <color attach="background" args={["#060A12"]} />
          <fog attach="fog" args={["#060A12", 9, 17]} />
          <ambientLight intensity={0.25} />
          <directionalLight position={[4, 6, 5]} intensity={2.2} />
          <pointLight position={[-4, -1, 3]} intensity={40} color="#0ea5e9" />
          <pointLight position={[3, 2, -4]} intensity={30} color="#7dd3fc" />
          <Stage animate={!reduced} />
          <Environment resolution={256}>
            <Lightformer intensity={3} position={[0, 5, -2]} scale={[10, 2, 1]} rotation-x={Math.PI / 2} />
            <Lightformer intensity={2.5} color="#7dd3fc" position={[-5, 1, 2]} scale={[2, 8, 1]} rotation-y={Math.PI / 2} />
            <Lightformer intensity={4} position={[5, 2, 3]} scale={[1, 6, 1]} rotation-y={-Math.PI / 2} />
            <Lightformer form="ring" intensity={2} color="#0ea5e9" position={[0, -2, 6]} scale={4} />
          </Environment>
        </Canvas>
      </StageBoundary>
    </div>
  );
}
