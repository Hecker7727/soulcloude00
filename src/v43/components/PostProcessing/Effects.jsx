import { useLoader, useThree } from "@react-three/fiber";
import { KTX2Loader } from "three/examples/jsm/loaders/KTX2Loader";
import { useEffect, useState } from "react";

/**
 * Effects.jsx — defensive implementation
 * The original file depended on optional packages (@react-three/postprocessing).
 * That import can fail in environments where the dependency isn't installed,
 * causing the dev server to crash during import analysis.
 *
 * This version removes the static import and attempts a dynamic import at runtime.
 * If the optional package is unavailable, the component silently no-ops.
 */

export function Effects() {
  // KTX2Loader
  const gl = useThree((state) => state.gl);

  const CustomKTX2Loader = (path) =>
    useLoader(KTX2Loader, path, (loader) => {
      loader
        .setTranscoderPath(
          `https://cdn.jsdelivr.net/gh/pmndrs/drei-assets@master/basis/`
        )
        .detectSupport(gl);
    });

  // LUTs
  const lut18 = CustomKTX2Loader("/LUTs/Dozoran.ktx2");

  const [hasPostProcessing, setHasPostProcessing] = useState(false);

  useEffect(() => {
    let mounted = true;
    // Try to dynamically import the optional postprocessing wrapper.
    // If it exists, enable the visual effects; otherwise, skip them gracefully.
    (async () => {
      try {
        await import("@react-three/postprocessing");
        if (mounted) setHasPostProcessing(true);
      } catch (e) {
        // Optional dependency missing — fall back to no effects.
        // Log once so developer is aware without breaking the app.
        // eslint-disable-next-line no-console
        console.warn(
          "Optional @react-three/postprocessing not available — skipping post-processing effects."
        );
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  if (!hasPostProcessing) {
    return null;
  }

  // If the dynamic import succeeded, other code can render effects.
  // To keep this module safe even when the optional package isn't present,
  // we'll import and render the compositor dynamically here.
  const DynamicEffects = () => {
    // Lazy require inside render path after we've confirmed availability.
    // Use runtime imports to avoid static import-time failures.
    const { EffectComposer, LUT, Vignette } = require("@react-three/postprocessing");
    const { BlendFunction } = require("postprocessing");
    return (
      <EffectComposer dithering stencilBuffer={true}>
        <LUT lut={lut18} />
        <Vignette offset={0.2} darkness={0.85} blendFunction={BlendFunction.NORMAL} />
      </EffectComposer>
    );
  };

  return <>{/* Render dynamic effects safely */}<DynamicEffects /></>;
}
