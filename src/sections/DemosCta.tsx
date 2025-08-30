export function DemosCta() {
  return (
    <section className="w-screen bg-black text-blue-50 py-16">
      <div className="container mx-auto px-6">
        <h3 className="text-2xl md:text-4xl font-zentry uppercase">Try the interactive demos</h3>
        <p className="opacity-80 mt-2 max-w-xl">Explore a scroll-based journey and a 3D Team & Tech tour. These demos highlight the style and interactivity of SoulCloude experiences.</p>
        <div className="mt-6 flex gap-4 flex-wrap">
          <a href="/demos/scroll-journey" className="rounded-full bg-violet-300 text-black px-6 py-3 text-sm uppercase hover:opacity-80">Scroll Journey</a>
          <a href="#team-3d" className="rounded-full border border-white/20 px-6 py-3 text-sm uppercase hover:opacity-80 opacity-60 cursor-not-allowed">3D Team Tour (Next)</a>
        </div>
      </div>
    </section>
  );
}
