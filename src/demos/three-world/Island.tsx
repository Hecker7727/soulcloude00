import { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { Group } from "three";

export function Island(props: JSX.IntrinsicElements['group']) {
  const group = useRef<Group>(null);
  // Use the transformed asset if available (smaller)
  const gltf = useGLTF(encodeURI("/v43/models/island/Floating Port-transformed.glb"));
  return (
    <group ref={group} {...props} dispose={null}>
      <primitive object={gltf.scene} />
    </group>
  );
}

useGLTF.preload(encodeURI("/v43/models/island/Floating Port-transformed.glb"));
