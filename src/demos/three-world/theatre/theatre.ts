import { getProject } from "@theatre/core";
import animationState from "./state.json";

export const cameraMovementSheet = getProject("Chingu29", {
  state: animationState as any,
}).sheet("CameraMovement");
