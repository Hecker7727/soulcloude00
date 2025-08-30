// import studio from "@theatre/studio";
// import extension from "@theatre/r3f/dist/extension";
import { getProject } from "@theatre/core";

import animationState from "./May03_TheatreState.json"; // keep state, studio disabled

export function initTheatreStudio() {
  // Studio disabled in unified site unless explicitly re-enabled
}

export const campFireSheet = getProject("Chingu29", {
  state: animationState,
}).sheet("Campfire");

export const cameraMovementSheet = getProject("Chingu29", {
  state: animationState,
}).sheet("CameraMovement");
