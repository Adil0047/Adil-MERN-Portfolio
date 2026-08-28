"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Points, PointMaterial } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as THREE from "three";

function seededValue(index, salt) {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function ParticleField({ compact, scrollProgress }) {
  const points = useRef();
  const count = compact ? 380 : 900;
  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      const radius = 2.6 + seededValue(index, 1) * 5.2;
      const theta = seededValue(index, 2) * Math.PI * 2;
      const phi = Math.acos(2 * seededValue(index, 3) - 1);
      array[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      array[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      array[index * 3 + 2] = radius * Math.cos(phi);
    }
    return array;
  }, [count]);

  useFrame((state, delta) => {
    if (!points.current) return;
    points.current.rotation.y += delta * 0.018;
    points.current.rotation.x = THREE.MathUtils.lerp(
      points.current.rotation.x,
      state.pointer.y * 0.08,
      0.025,
    );
    points.current.rotation.z = THREE.MathUtils.lerp(
      points.current.rotation.z,
      state.pointer.x * 0.05,
      0.025,
    );
    points.current.position.y = THREE.MathUtils.lerp(
      points.current.position.y,
      scrollProgress.current * -0.55,
      0.025,
    );
  });

  return (
    <Points ref={points} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#c8ff5a"
        size={compact ? 0.012 : 0.016}
        sizeAttenuation
        depthWrite={false}
        opacity={0.46}
      />
    </Points>
  );
}

function CoreObject({ scrollProgress }) {
  const object = useRef();
  useFrame((state, delta) => {
    if (!object.current) return;
    object.current.rotation.x += delta * 0.06;
    object.current.rotation.y += delta * 0.09;
    object.current.position.x = THREE.MathUtils.lerp(
      object.current.position.x,
      state.pointer.x * 0.35,
      0.02,
    );
    object.current.position.y = THREE.MathUtils.lerp(
      object.current.position.y,
      scrollProgress.current * -0.7,
      0.02,
    );
  });

  return (
    <Float speed={0.7} rotationIntensity={0.25} floatIntensity={0.35}>
      <mesh ref={object} position={[2.6, 0, -2.8]}>
        <icosahedronGeometry args={[1.45, 2]} />
        <meshBasicMaterial color="#6e8dff" wireframe transparent opacity={0.13} />
      </mesh>
    </Float>
  );
}

export default function ReactiveBackground() {
  const reduceMotion = useReducedMotion();
  const scrollProgress = useRef(0);
  const compact =
    typeof window !== "undefined" &&
    (window.innerWidth < 768 ||
      (navigator.hardwareConcurrency || 8) < 6 ||
      navigator.connection?.saveData ||
      window.matchMedia("(pointer: coarse)").matches);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const updateScroll = () => {
      const maximum = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      scrollProgress.current = window.scrollY / maximum;
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, [reduceMotion]);

  if (reduceMotion) return <div className="background-fallback" aria-hidden="true" />;

  return (
    <div className="reactive-background" aria-hidden="true">
      <Canvas
        dpr={compact ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 56 }}
        gl={{ antialias: !compact, powerPreference: "high-performance", alpha: true }}
        performance={{ min: 0.5 }}
      >
        <ParticleField compact={compact} scrollProgress={scrollProgress} />
        {!compact && <CoreObject scrollProgress={scrollProgress} />}
      </Canvas>
    </div>
  );
}
