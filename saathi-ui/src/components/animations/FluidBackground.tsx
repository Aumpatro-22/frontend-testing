"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo, useEffect, useCallback } from "react";
import * as THREE from "three";

const vertexShader = `
  attribute float aScale;
  attribute float aSpeed;
  attribute float aOffset;
  uniform float uTime;
  uniform vec2 uMouse;
  varying float vAlpha;
  varying float vDist;
  
  void main() {
    vec3 pos = position;
    
    // Organic floating motion
    float t = uTime * aSpeed + aOffset;
    pos.x += sin(t * 0.7) * 2.0;
    pos.y += cos(t * 0.5) * 1.5 + sin(t * 0.3) * 0.5;
    pos.z += sin(t * 0.4) * 1.0;
    
    // Mouse influence — particles are gently attracted
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    float dist = length(uMouse - mvPos.xy * 0.03);
    vDist = dist;
    
    // Particles near cursor get slightly bigger and brighter
    float mouseInfluence = smoothstep(3.0, 0.0, dist);
    float scale = aScale * (1.0 + mouseInfluence * 2.0);
    
    gl_PointSize = scale * (200.0 / -mvPos.z);
    gl_Position = projectionMatrix * mvPos;
    
    vAlpha = 0.15 + mouseInfluence * 0.6;
  }
`;

const fragmentShader = `
  varying float vAlpha;
  varying float vDist;
  
  void main() {
    // Soft circular particle
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    
    float alpha = smoothstep(0.5, 0.0, d) * vAlpha;
    
    // Color shifts from blue to cyan based on distance from center
    vec3 blue = vec3(0.29, 0.49, 1.0);
    vec3 cyan = vec3(0.0, 0.85, 1.0);
    vec3 color = mix(cyan, blue, smoothstep(0.0, 3.0, vDist));
    
    gl_FragColor = vec4(color, alpha);
  }
`;

function Particles() {
  const count = 600;
  const meshRef = useRef<THREE.Points>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current = {
      x: (e.clientX / window.innerWidth) * 2 - 1,
      y: -(e.clientY / window.innerHeight) * 2 + 1,
    };
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  const { positions, scales, speeds, offsets } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);
    const offsets = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
      scales[i] = 0.3 + Math.random() * 1.5;
      speeds[i] = 0.1 + Math.random() * 0.4;
      offsets[i] = Math.random() * Math.PI * 2;
    }

    return { positions, scales, speeds, offsets };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    []
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const material = meshRef.current.material as THREE.ShaderMaterial;
    material.uniforms.uTime.value = state.clock.getElapsedTime();
    material.uniforms.uMouse.value.set(
      mouseRef.current.x * 15,
      mouseRef.current.y * 15
    );
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aScale"
          args={[scales, 1]}
          count={count}
          array={scales}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-aSpeed"
          args={[speeds, 1]}
          count={count}
          array={speeds}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-aOffset"
          args={[offsets, 1]}
          count={count}
          array={offsets}
          itemSize={1}
        />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function FluidBackground() {
  return (
    <div className="absolute inset-0 z-[1]" style={{ pointerEvents: "none" }}>
      <Canvas
        camera={{ position: [0, 0, 20], fov: 75 }}
        gl={{ alpha: true, antialias: false }}
        style={{ pointerEvents: "auto" }}
      >
        <Particles />
      </Canvas>
    </div>
  );
}
