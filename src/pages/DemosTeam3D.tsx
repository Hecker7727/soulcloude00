import { ThreeWorld } from "../demos/three-world/ThreeWorld";
import { Navbar } from "../sections/Navbar";

export default function DemosTeam3D() {
  return (
    <>
      {/* Navbar should always stay on top */}
      <Navbar />
      <ThreeWorld />
      <section className="relative z-10 w-screen bg-black text-white flex items-center justify-center py-10">
        <div className="text-center max-w-xl px-6">
          <h1 className="text-3xl md:text-5xl font-zentry uppercase">soulcloude Team Tour</h1>
          <p className="opacity-80 mt-3">This scene will be replaced with the soulcloude Team & Tech tour (React Three Fiber + Theatre.js), including overlays for Mission, Team, Stack, Showcase, and Credits.</p>
        </div>
      </section>
    </>
  );
}
