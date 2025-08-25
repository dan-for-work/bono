import { Canvas } from "@react-three/fiber";
import WIVOShaderPlane from "./WIVOShaderPlane";

export default function LensEffect({ className }) {
  return (
    <Canvas className={`${className} pointer-events-none`}>
      <WIVOShaderPlane width={16} height={8} />
    </Canvas>
  );
}
