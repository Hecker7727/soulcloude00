export function Enter3DTourCta() {
  return (
    <section className="w-screen bg-black text-blue-50 py-16">
      <div className="container mx-auto px-6">
        <h3 className="text-2xl md:text-4xl font-zentry uppercase">Explore the 3D Team Tour</h3>
        <p className="opacity-80 mt-2 max-w-xl">Take a guided 3D tour through SoulCloude’s mission, team, stack, and showcase. Built with React Three Fiber + Theatre.js.</p>
        <div className="mt-6 flex gap-4 flex-wrap">
          <a href="/team" className="rounded-full bg-yellow-300 text-black px-6 py-3 text-sm uppercase hover:opacity-80">Enter 3D Tour</a>
        </div>
      </div>
    </section>
  );
}
