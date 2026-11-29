"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { sections, SectionId } from "@/data/portfolio";

export const input = { keys: {} as Record<string, boolean>, yaw: 0, pitch: 0.35, joy: { x: 0, y: 0 }, paused: false };
type Box = { x: number; z: number; w: number; d: number };
const S = 34; // half-size of courtyard
const colliders: Box[] = [
  { x: 0, z: -S, w: S * 2, d: 2 }, { x: 0, z: S, w: S * 2, d: 2 }, { x: -S, z: 0, w: 2, d: S * 2 }, { x: S, z: 0, w: 2, d: S * 2 },
  { x: 0, z: -26, w: 12, d: 6 }, // keep
  ...[[-8, -10], [8, -10], [-8, 10], [8, 10], [-22, 0], [22, 0], [-22, -18], [22, 18]].map(([x, z]) => ({ x, z, w: 2.2, d: 2.2 })),
  ...sections.map((s) => ({ x: s.pos[0], z: s.pos[1], w: 1.6, d: 1.6 })),
];
const R = 0.6;
function resolve(p: THREE.Vector3) {
  for (const b of colliders) {
    const cx = Math.max(b.x - b.w / 2, Math.min(p.x, b.x + b.w / 2)), cz = Math.max(b.z - b.d / 2, Math.min(p.z, b.z + b.d / 2));
    const dx = p.x - cx, dz = p.z - cz, d = Math.hypot(dx, dz);
    if (d < R) { if (d > 1e-4) { p.x = cx + (dx / d) * R; p.z = cz + (dz / d) * R; } else p.x += R; }
  }
}
const steel = <meshStandardMaterial color="#9a9ea6" metalness={0.6} roughness={0.5} />;
const dark = <meshStandardMaterial color="#3a383d" metalness={0.5} roughness={0.6} />;
const cloth = <meshStandardMaterial color="#6e1419" roughness={0.95} side={THREE.DoubleSide} />;

function Knight({ walk }: { walk: React.MutableRefObject<number> }) {
  const g = useRef<THREE.Group>(null!), l = useRef<THREE.Mesh>(null!), r = useRef<THREE.Mesh>(null!), sw = useRef<THREE.Group>(null!), cape = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 9, a = walk.current;
    l.current.rotation.x = Math.sin(t) * 0.7 * a; r.current.rotation.x = -Math.sin(t) * 0.7 * a;
    sw.current.rotation.x = -0.3 + Math.sin(t) * 0.25 * a; cape.current.rotation.x = 0.15 + a * 0.35 + Math.sin(t * 0.5) * 0.05;
    g.current.position.y = Math.abs(Math.sin(t)) * 0.06 * a;
  });
  return (
    <group ref={g}>
      <mesh position={[0, 1.15, 0]}>{dark}<boxGeometry args={[0.8, 0.9, 0.45]} /></mesh>
      <mesh position={[0, 1.4, 0.02]}>{steel}<boxGeometry args={[0.95, 0.4, 0.55]} /></mesh>
      <mesh position={[0, 1.95, 0]}>{steel}<sphereGeometry args={[0.3, 20, 16]} /></mesh>
      <mesh position={[0, 1.95, 0.27]}><boxGeometry args={[0.28, 0.035, 0.05]} /><meshBasicMaterial color="#000" /></mesh>
      <mesh position={[0, 1.88, 0.29]}><boxGeometry args={[0.035, 0.22, 0.05]} /><meshBasicMaterial color="#000" /></mesh>
      <mesh ref={l} position={[-0.2, 0.45, 0]}>{steel}<boxGeometry args={[0.28, 0.8, 0.3]} /></mesh>
      <mesh ref={r} position={[0.2, 0.45, 0]}>{steel}<boxGeometry args={[0.28, 0.8, 0.3]} /></mesh>
      <mesh ref={cape} position={[0, 1.3, -0.3]} rotation={[0.15, 0, 0]}>{cloth}<planeGeometry args={[0.95, 1.5, 1, 4]} /></mesh>
      <group ref={sw} position={[0.6, 1.2, 0.1]}>
        <mesh position={[0, 0, 0.7]}>{steel}<boxGeometry args={[0.07, 0.025, 1.4]} /></mesh>
        <mesh position={[0, 0, 0]}>{dark}<boxGeometry args={[0.3, 0.05, 0.05]} /></mesh>
      </group>
      <mesh position={[-0.62, 1.15, 0.15]} rotation={[0, 0.2, 0]}>{steel}<cylinderGeometry args={[0.4, 0.4, 0.06, 6]} /></mesh>
    </group>
  );
}

function Player({ onNear }: { onNear: (id: SectionId | null) => void }) {
  const ref = useRef<THREE.Group>(null!), walk = useRef(0), pos = useMemo(() => new THREE.Vector3(0, 0, 8), []), near = useRef<SectionId | null>(null);
  const { camera } = useThree();
  useFrame((_, dt) => {
    dt = Math.min(dt, 0.05);
    const k = input.keys, f = (k.w ? 1 : 0) - (k.s ? 1 : 0) - input.joy.y, s = (k.d ? 1 : 0) - (k.a ? 1 : 0) + input.joy.x;
    const len = Math.hypot(f, s);
    if (len > 0.05 && !input.paused) {
      const y = input.yaw, fx = -Math.sin(y), fz = -Math.cos(y), rx = Math.cos(y), rz = -Math.sin(y);
      const mx = (fx * f + rx * s) / Math.max(len, 1), mz = (fz * f + rz * s) / Math.max(len, 1), sp = k.shift ? 7 : 4.5;
      pos.x += mx * sp * dt; pos.z += mz * sp * dt; resolve(pos);
      const target = Math.atan2(mx, mz); let d = target - ref.current.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d));
      ref.current.rotation.y += d * Math.min(1, dt * 12); walk.current = Math.min(1, walk.current + dt * 6);
    } else walk.current = Math.max(0, walk.current - dt * 6);
    ref.current.position.copy(pos);
    const dist = 6, cp = Math.cos(input.pitch);
    const tgt = new THREE.Vector3(pos.x + Math.sin(input.yaw) * dist * cp, pos.y + 1.8 + Math.sin(input.pitch) * dist, pos.z + Math.cos(input.yaw) * dist * cp);
    camera.position.lerp(tgt, 1 - Math.exp(-dt * 10)); camera.lookAt(pos.x, 1.5, pos.z);
    let n: SectionId | null = null;
    for (const sc of sections) if (Math.hypot(pos.x - sc.pos[0], pos.z - sc.pos[1]) < 3) n = sc.id;
    if (n !== near.current) { near.current = n; onNear(n); }
  });
  return <group ref={ref}><Knight walk={walk} /></group>;
}

function Ash({ count = 600 }) {
  const ref = useRef<THREE.Points>(null!);
  const arr = useMemo(() => Float32Array.from({ length: count * 3 }, (_, i) => (i % 3 === 1 ? Math.random() * 14 : (Math.random() - 0.5) * 70)), [count]);
  useFrame((_, dt) => { const a = ref.current.geometry.attributes.position.array as Float32Array; for (let i = 0; i < count; i++) { a[i * 3 + 1] -= dt * 0.4; a[i * 3] += dt * 0.25; if (a[i * 3 + 1] < 0) a[i * 3 + 1] = 14; if (a[i * 3] > 35) a[i * 3] = -35; } ref.current.geometry.attributes.position.needsUpdate = true; });
  return <points ref={ref}><bufferGeometry><bufferAttribute attach="attributes-position" array={arr} count={count} itemSize={3} /></bufferGeometry><pointsMaterial size={0.07} color="#e0a58f" transparent opacity={0.7} depthWrite={false} /></points>;
}

const stone = <meshStandardMaterial color="#4a4650" roughness={0.95} />;
function Scene({ onNear, low }: { onNear: (id: SectionId | null) => void; low: boolean }) {
  return (
    <>
      <color attach="background" args={["#1c1214"]} /><fog attach="fog" args={["#1c1214", 14, 70]} />
      <hemisphereLight args={["#8a7f95", "#2a1416", 1.1]} /><ambientLight intensity={0.6} color="#9a8f95" />
      <directionalLight position={[-20, 30, -20]} intensity={2.2} color="#d8a0a0" castShadow={!low} />
      <mesh position={[-25, 40, -70]}><sphereGeometry args={[7, 24, 16]} /><meshBasicMaterial color="#b3282e" fog={false} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[S * 2, S * 2]} /><meshStandardMaterial color="#34303a" roughness={1} /></mesh>
      {colliders.slice(0, 4).map((b, i) => <mesh key={i} position={[b.x, 4, b.z]}>{stone}<boxGeometry args={[b.w, 8, b.d]} /></mesh>)}
      <mesh position={[0, 7, -26]}>{stone}<boxGeometry args={[12, 14, 6]} /></mesh>
      {[-4, 0, 4].map((x) => <mesh key={x} position={[x, 18, -26]}>{stone}<coneGeometry args={[1.6, 8, 4]} /></mesh>)}
      {colliders.slice(5, 13).map((b, i) => <mesh key={i} position={[b.x, 3, b.z]}>{stone}<cylinderGeometry args={[1, 1.15, 6, 8]} /></mesh>)}
      {[-8, 8].map((x) => <mesh key={x} position={[x, 5, -9.2]}>{cloth}<planeGeometry args={[1.6, 5]} /></mesh>)}
      {sections.map((s) => (
        <group key={s.id} position={[s.pos[0], 0, s.pos[1]]}>
          <mesh position={[0, 0.5, 0]}>{stone}<boxGeometry args={[1.6, 1, 1.6]} /></mesh>
          <mesh position={[0, 1.4, 0]}><octahedronGeometry args={[0.3]} /><meshStandardMaterial color="#b3282e" emissive="#b3282e" emissiveIntensity={2} /></mesh>
          <pointLight position={[0, 1.6, 0]} color="#d03a40" intensity={low ? 60 : 120} distance={14} />
        </group>
      ))}
      <pointLight position={[0, 6, 12]} intensity={150} distance={30} color="#e0c8c0" /><Player onNear={onNear} />{!low && <Ash />}
    </>
  );
}
export default function World({ onNear, low }: { onNear: (id: SectionId | null) => void; low: boolean }) {
  return <Canvas shadows={!low} dpr={low ? 1 : [1, 1.75]} camera={{ fov: 60, position: [0, 4, 14] }} gl={{ antialias: !low }}><Scene onNear={onNear} low={low} /></Canvas>;
}
