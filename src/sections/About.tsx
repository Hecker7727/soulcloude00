import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useEffect } from "react";
import { AnimatedTitle } from "@/components/AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

export const About = () => {
  useEffect(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  }, []);

  return (
    <div id="about" className="min-h-screen w-screen">
      <div className="relative mb-8 mt-36 flex flex-col items-center gap-5">
        <p className="font-general text-sm uppercase md:text-[10px]">Welcome to SoulCloude</p>
        <AnimatedTitle containerClass="mt-5 !text-black text-center">
          {"Disc<b>o</b>ver the p<b>l</b>ace where ideas meet people"}
        </AnimatedTitle>

        <div className="about-subtext">
          <p>Find the right teammates, join inspiring hackathons, and turn sparks into real projects.</p>
          <p>Builders. Organizers. Startups. One ecosystem.</p>
        </div>
      </div>

      <div className="h-dvh w-screen" id="clip">
        <div className="mask-clip-path about-image">
          <img src="/gw/img/about.webp" alt="Background" className="absolute left-0 top-0 size-full object-cover" />
        </div>
      </div>
    </div>
  );
};
