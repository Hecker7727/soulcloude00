import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollJourney() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const [vw, setVw] = useState<number>(typeof window !== 'undefined' ? window.innerWidth : 0);


  const frameCount = 179;
  const currentFrame = (i: number) => `/scroll/optimized_blender_imgs/${(i + 1).toString()}.webp`;
  const images = useMemo(() => Array.from({ length: frameCount }, () => new Image()), []);
  const state = useRef({ frame: 0 });

  useEffect(() => {
    images.forEach((img, i) => {
      img.src = currentFrame(i);
    });
  }, [images]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const context = canvas.getContext("2d")!;

    const render = () => {
      const first = images[0];
      if (!first?.complete || first.naturalWidth === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, w, h);
      context.drawImage(images[state.current.frame], 0, 0, w, h);
    };

    gsap.to(state.current, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        scrub: 0.5,
        pin: canvas,
        end: "500%",
      },
      onUpdate: render,
    });

    const tl = gsap.timeline({ scrollTrigger: { scrub: 1, start: "60%", end: "80%" } });
    tl.fromTo(headlineRef.current, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1 });

    // Unique touch: progress bar at top indicating journey progress
    const progress = document.createElement('div');
    progress.style.position = 'fixed';
    progress.style.top = '0';
    progress.style.left = '0';
    progress.style.height = '4px';
    progress.style.background = '#edff66';
    progress.style.zIndex = '50';
    progress.style.width = '0%';
    document.body.appendChild(progress);

    gsap.to(progress, {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: canvas,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });

    images[0].onload = render;

    // Resize handler to keep canvas responsive
    const onResize = () => { setVw(window.innerWidth); render(); };
    window.addEventListener("resize", onResize);


    return () => {
      window.removeEventListener("resize", onResize);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [images]);

  const headlinePos = vw < 768
    ? "left-1/2 bottom-1/4 -translate-x-1/2 translate-y-1/2"
    : "right-[15%] bottom-[35%] translate-x-[-15%] translate-y-[-35%]";

  return (
    <section className="relative w-screen h-[600vh] bg-black text-white">
      <h2 ref={headlineRef} className={`fixed z-10 ${headlinePos} text-2xl md:text-5xl font-zentry uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]`}>
        Build your journey.
      </h2>
      <canvas ref={canvasRef} className="block w-screen h-screen" />
    </section>
  );
}
