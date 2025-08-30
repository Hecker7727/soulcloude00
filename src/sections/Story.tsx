import gsap from "gsap";
import { useRef } from "react";
import { AnimatedTitle } from "@/components/AnimatedTitle";
import { Button } from "@/components/Button";
import { RoundedCorners } from "@/sections/svg/RoundedCorners";

export const Story = () => {
  const frameRef = useRef<HTMLImageElement>(null);

  const handleMouseLeave = () => {
    const element = frameRef.current;
    if (!element) return;
    gsap.to(element, { duration: 0.3, rotateX: 0, rotateY: 0, ease: "power1.inOut" });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLImageElement>) => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const { clientX, clientY } = e;
    const element = frameRef.current;
    if (!element) return;
    const rect = element.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    gsap.to(element, { duration: 0.3, rotateX, rotateY, transformPerspective: 500, ease: "power1.inOut" });
  };

  return (
    <section id="story" className="min-h-dvh w-screen bg-black text-blue-50">
      <div className="flex size-full flex-col items-center py-10 pb-24">
        <p className="font-general text-sm uppercase md:text-[10px]">The builder journey</p>
        <div className="relative size-full">
          <AnimatedTitle containerClass="mt-5 pointer-events-none mix-blend-difference relative z-10">
            {"From id<b>e</b>a to st<b>a</b>rtup"}
          </AnimatedTitle>

          <div className="story-img-container">
            <div className="story-img-mask">
              <div className="story-img-content">
                <img ref={frameRef} onMouseLeave={handleMouseLeave} onMouseUp={handleMouseLeave} onMouseEnter={handleMouseLeave} onMouseMove={handleMouseMove} src="/gw/img/entrance.webp" alt="Journey" className="object-contain" />
              </div>
            </div>
            <RoundedCorners />
          </div>
        </div>

        <div className="-mt-80 flex w-full justify-center md:-mt-64 md:me-44 md:justify-end">
          <div className="flex h-full w-fit flex-col items-center md:items-start">
            <p className="mt-3 max-w-sm text-center font-circular-web text-violet-50 md:text-start">
              Start small, find a team, build together, and launch. SoulCloude gives you the flow and tools to go from idea to impact.
            </p>
            <Button id="realm-button" containerClass="mt-5">Get Started</Button>
          </div>
        </div>
      </div>
    </section>
  );
};
