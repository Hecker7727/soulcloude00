import { useEffect, useRef } from "react";
import { editable as e, PerspectiveCamera, SheetProvider } from "@theatre/r3f";
import { cameraMovementSheet } from "./theatre/theatre";
import { Island } from "./Island";
import { Board } from "./Board";

export function Experience({ ready = true }: { ready?: boolean }) {
  const focusRef = useRef<any>(null);

  // Temporarily disable auto play of Theatre sequence to avoid camera moving to empty space
  useEffect(() => {
    // if (ready) {
    //   cameraMovementSheet.sequence.play({ range: [0, 0.7], rate: 0.3 });
    // }
  }, [ready]);

  return (
    <SheetProvider sheet={cameraMovementSheet}>
      <hemisphereLight skyColor="#ffffff" groundColor="#919191" intensity={0.3} />

      <PerspectiveCamera theatreKey="Camera" makeDefault position={[3, 2, 6]} fov={50} lookAt={focusRef} />
      <e.group theatreKey="CameraTarget" ref={focusRef} position={[0, 0, 0]} />

      {/* Place models around the origin so they are in view */}
      <group position={[0, -1.2, 0]}>
        <Island />
      </group>

      <group position={[2.2, -0.9, -1.5]}>
        <Board />
      </group>
    </SheetProvider>
  );
}
