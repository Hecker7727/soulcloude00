import { useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { Group } from "three";

export function Board(props: JSX.IntrinsicElements['group']) {
  const group = useRef<Group>(null);
  const gltf = useGLTF(encodeURI("/v43/models/board/board.glb"));
  return (
    <group ref={group} {...props} dispose={null}>
      <primitive object={gltf.scene} />
    </group>
  );
}

useGLTF.preload(encodeURI("/v43/models/board/board.glb"));
