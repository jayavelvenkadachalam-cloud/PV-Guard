import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Line, Float } from '@react-three/drei';
import * as THREE from 'three';

class WebGLErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/80 p-6 text-center">
          <div className="w-16 h-16 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-3">
            <span className="text-amber-400 font-mono text-sm">PV-3D</span>
          </div>
          <p className="text-sm text-slate-300 font-medium">
            Interactive PV Array Telemetry View
          </p>
          <p className="text-xs text-slate-500 mt-1">
            WebGL acceleration unavailable on this device
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function EnergyParticles({ count = 24, reducedMotion }) {
  const meshRef = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const offsets = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        phase: i / count,
        speed: 0.25 + (i % 4) * 0.05,
        lane: (i % 3) - 1,
      })),
    [count]
  );

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = reducedMotion ? 0.35 : clock.getElapsedTime();
    offsets.forEach((p, i) => {
      const progress = (t * p.speed + p.phase) % 1;
      // Flow from panel array (-1.2..1.2) down to edge node (0, -1.05, 1.55)
      const x = THREE.MathUtils.lerp(p.lane * 0.95, 0, progress);
      const y = THREE.MathUtils.lerp(0.2 - progress * 0.4, -0.95, progress);
      const z = THREE.MathUtils.lerp(-0.2, 1.45, progress);
      dummy.position.set(x, y, z);
      const scale = Math.sin(progress * Math.PI) * 0.045 + 0.01;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#22d3ee" transparent opacity={0.9} />
    </instancedMesh>
  );
}

function FloatingSunParticles({ count = 28, reducedMotion }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 1] = Math.random() * 3.2 - 0.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (!ref.current || reducedMotion) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.03;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#fbbf24"
        transparent
        opacity={0.45}
        sizeAttenuation
      />
    </points>
  );
}

function PVPanelModule({ position, sensorValues }) {
  const cols = 6;
  const rows = 4;
  const cellW = 0.34;
  const cellH = 0.34;
  const gap = 0.03;

  const cells = useMemo(() => {
    const list = [];
    const totalW = cols * (cellW + gap) - gap;
    const totalH = rows * (cellH + gap) - gap;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        list.push({
          id: `${r}-${c}`,
          x: -totalW / 2 + c * (cellW + gap) + cellW / 2,
          y: -totalH / 2 + r * (cellH + gap) + cellH / 2,
        });
      }
    }
    return list;
  }, []);

  return (
    <group position={position} rotation={[-0.48, 0, 0]}>
      {/* Aluminum Outer Frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.38, 1.66, 0.08]} />
        <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.3} />
      </mesh>

      {/* Dark Backplate */}
      <mesh position={[0, 0, 0.042]}>
        <boxGeometry args={[2.24, 1.52, 0.015]} />
        <meshStandardMaterial color="#090d16" roughness={0.5} />
      </mesh>

      {/* Individual Silicon PV Cells */}
      {cells.map((cell) => (
        <mesh key={cell.id} position={[cell.x, cell.y, 0.052]}>
          <boxGeometry args={[cellW, cellH, 0.008]} />
          <meshStandardMaterial
            color="#0f294a"
            metalness={0.65}
            roughness={0.18}
            emissive="#0ea5e9"
            emissiveIntensity={0.08}
          />
        </mesh>
      ))}

      {/* Mounting Pedestal */}
      <mesh position={[0, -0.2, -0.45]} rotation={[0.48, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 0.9, 10]} />
        <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Sensor Indicator Nodes on Panel */}
      <mesh position={[0.95, 0.65, 0.07]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial color="#fbbf24" />
      </mesh>
      <mesh position={[-0.95, -0.65, 0.07]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial color="#22d3ee" />
      </mesh>

      {/* Compact Data Label */}
      <Html position={[0.98, 0.78, 0.12]} center distanceFactor={6}>
        <div className="pointer-events-none select-none rounded-md border border-amber-500/40 bg-slate-950/85 px-2 py-0.5 text-[10px] font-mono text-amber-300 whitespace-nowrap backdrop-blur-md shadow-lg">
          {sensorValues?.irradiance ?? 850} W/m²
        </div>
      </Html>
    </group>
  );
}

function SolarArrayRig({ sensorValues, reducedMotion }) {
  const groupRef = useRef();

  useFrame(({ mouse }) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouse.x * 0.18,
      0.04
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -mouse.y * 0.08,
      0.04
    );
  });

  return (
    <group ref={groupRef}>
      {/* Dual PV Panel Array */}
      <PVPanelModule position={[-1.28, 0.15, 0]} sensorValues={sensorValues} />
      <PVPanelModule position={[1.28, 0.15, 0]} sensorValues={sensorValues} />

      {/* Edge AI / ESP32 Telemetry Node */}
      <group position={[0, -0.95, 1.45]}>
        <mesh>
          <boxGeometry args={[0.72, 0.24, 0.44]} />
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.6}
            roughness={0.3}
            emissive="#06b6d4"
            emissiveIntensity={0.18}
          />
        </mesh>
        <mesh position={[0.24, 0.13, 0.12]}>
          <sphereGeometry args={[0.032, 10, 10]} />
          <meshBasicMaterial color="#10b981" />
        </mesh>
        <Html position={[0, 0.34, 0]} center distanceFactor={6}>
          <div className="pointer-events-none select-none rounded-md border border-cyan-500/40 bg-slate-950/90 px-2.5 py-1 text-[10px] font-mono text-cyan-300 whitespace-nowrap backdrop-blur-md shadow-lg">
            ESP32 Edge Node · {sensorValues?.voltage_V ?? 230}V /{' '}
            {sensorValues?.current_A ?? 10.5}A
          </div>
        </Html>
      </group>

      {/* Connection Lines from Panels to Edge Node */}
      <Line
        points={[
          [-1.28, -0.25, 0.45],
          [-0.6, -0.65, 0.95],
          [0, -0.95, 1.45],
        ]}
        color="#22d3ee"
        lineWidth={1.5}
        transparent
        opacity={0.65}
      />
      <Line
        points={[
          [1.28, -0.25, 0.45],
          [0.6, -0.65, 0.95],
          [0, -0.95, 1.45],
        ]}
        color="#f59e0b"
        lineWidth={1.5}
        transparent
        opacity={0.65}
      />

      {/* Energy Flow Particles */}
      <EnergyParticles reducedMotion={reducedMotion} />

      {/* Ground Reference Grid Ring */}
      <mesh position={[0, -1.08, 0.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.95, 2.0, 48]} />
        <meshBasicMaterial color="#1e293b" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

export default function SolarScene({ sensorValues, isMobile = false }) {
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );

  return (
    <WebGLErrorBoundary>
      <div
        className="relative w-full h-full min-h-[320px] sm:min-h-[420px] lg:min-h-[480px] rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800/80 bg-gradient-to-b from-slate-900 via-[#080d1a] to-[#050811]"
        aria-label="Interactive 3D Solar PV Array Visualization"
      >
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 1.65, 5.1], fov: 42 }}
          gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.55} />
          {/* Sun Light Source */}
          <directionalLight position={[4, 6, 4]} intensity={1.8} color="#fde68a" />
          <pointLight position={[-3, 2, -2]} intensity={0.7} color="#38bdf8" />

          {/* Sun Orb */}
          <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0} floatIntensity={0.2}>
            <mesh position={[2.8, 2.3, -1.8]}>
              <sphereGeometry args={[0.26, 20, 20]} />
              <meshBasicMaterial color="#fbbf24" />
            </mesh>
          </Float>

          <FloatingSunParticles count={isMobile ? 14 : 28} reducedMotion={reducedMotion} />
          <SolarArrayRig sensorValues={sensorValues} reducedMotion={reducedMotion} />

          <OrbitControls
            enablePan={false}
            enableZoom={false}
            minPolarAngle={Math.PI / 5}
            maxPolarAngle={Math.PI / 2.1}
            autoRotate={!reducedMotion}
            autoRotateSpeed={0.45}
          />
        </Canvas>

        {/* Subtle HUD Overlay */}
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span className="rounded-md bg-slate-950/75 border border-slate-800 px-2.5 py-1 backdrop-blur-sm">
            Drag to rotate · Move cursor to tilt
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-slate-950/75 border border-slate-800 px-2.5 py-1 backdrop-blur-sm text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            3D PV Telemetry Rig
          </span>
        </div>
      </div>
    </WebGLErrorBoundary>
  );
}
