import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function useInView(ref: React.RefObject<Element>, options?: IntersectionObserverInit) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => setInView(e.isIntersecting));
    }, options ?? { root: null, rootMargin: "0px", threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, options]);
  return inView;
}

export function ScrollPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inView = useInView(containerRef);

  // Load a subset of frames for preview
  const frameCount = 40;
  const currentFrame = (i: number) => `/scroll/optimized_blender_imgs/${(i + 1).toString()}.webp`;
  const images = useMemo(() => Array.from({ length: frameCount }, () => new Image()), []);
  const state = useRef({ frame: 0 });

  useEffect(() => {
    if (!inView) return;
    images.forEach((img, i) => { img.src = currentFrame(i); });
  }, [images, inView]);

  useEffect(() => {
    if (!inView) return;
    const canvas = canvasRef.current!;
    const context = canvas.getContext("2d")!;

    const render = () => {
      const first = images[0];
      if (!first?.complete || first.naturalWidth === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = Math.min(window.innerHeight * 0.7, 700); // smaller height for preview
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, w, h);
      context.drawImage(images[state.current.frame], 0, 0, w, h);
    };

    const tween = gsap.to(state.current, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: canvas,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.5,
      },
      onUpdate: render,
    });

    images[0].onload = render;

    const onResize = () => render();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      tween.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [images, inView]);

  return (
    <section ref={containerRef} className="w-screen bg-black text-white py-12">
      <div className="container mx-auto px-6">
        <h3 className="text-2xl md:text-4xl font-zentry uppercase">Your journey — preview</h3>
        <p className="opacity-80 mt-2 max-w-xl">Scroll to scrub a short sequence. See the full experience in the Demos page.</p>
        <div className="mt-6">
          <canvas ref={canvasRef} className="block w-screen" style={{ height: "70vh" }} />
        </div>
        <div className="mt-4"><a href="/demos/scroll-journey" className="underline hover:opacity-80">Open full journey →</a></div>
      </div>
    </section>
  );
}
