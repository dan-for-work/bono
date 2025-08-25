import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import { fragmentShader } from "./fragmentShader";
import { vertexShader } from "./vertexShader";

export default function WIVOShaderPlane({ width = 2, height = 1 }) {
  const meshRef = useRef();
  const { size } = useThree();

  const uniforms = useRef({
    u_resolution: { value: new THREE.Vector2(size.width, size.height) },
    u_mouse: { value: new THREE.Vector2(0, 0) },
    u_time: { value: 0 },
  });

  useFrame((state) => {
    uniforms.current.u_time.value = state.clock.getElapsedTime();
    uniforms.current.u_resolution.value.set(size.width, size.height);
    uniforms.current.u_mouse.value.set(
      state.mouse.x * 0.5 * size.width + size.width / 2,
      (state.mouse.y * 0.5 + 0.5) * size.height
    );
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[width, height]} />
      <shaderMaterial
        fragmentShader={fragmentShader}
        vertexShader={vertexShader}
        uniforms={uniforms.current}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
