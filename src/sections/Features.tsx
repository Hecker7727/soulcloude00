import { VIDEO_LINKS } from "@/site/constants";
import { PropsWithChildren, useRef, useState } from "react";

interface BentoTiltProps { className?: string; }

const BentoTilt = ({ children, className = "" }: PropsWithChildren<BentoTiltProps>) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!itemRef.current) return;
    const { left, top, width, height } = itemRef.current.getBoundingClientRect();
    const relativeX = (e.clientX - left) / width;
    const relativeY = (e.clientY - top) / height;
    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;
    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(0.98, 0.98, 0.98)`;
    setTransformStyle(newTransform);
  };
  const handleMouseLeave = () => setTransformStyle("");

  return (
    <div ref={itemRef} className={className} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} style={{ transform: transformStyle }}>
      {children}
    </div>
  );
};

interface BentoCardProps {
  src: string;
  title: React.ReactNode;
  description?: string;
}

const BentoCard = ({ src, title, description }: BentoCardProps) => {
  return (
    <article className="relative size-full">
      <video src={src} loop muted autoPlay playsInline preload="metadata" className="absolute left-0 top-0 size-full object-cover object-center" />
      <div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="bento-title special-font">{title}</h1>
          {description && (<p className="tetx-xl mt-3 max-w-64 md:text-base">{description}</p>)}
        </div>
      </div>
    </article>
  );
};

export const Features = () => {
  return (
    <section className="bg-black pb-52">
      <div className="container mx-auto px-3 md:px-10">
        <div className="px-5 py-32">
          <p className="font-circular-web text-lg text-blue-50">Build together</p>
          <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50">
            Discover hackathons, form balanced teams, collaborate, and grow projects into startups. One app, a complete journey.
          </p>
        </div>

        <BentoTilt className="border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]">
          <BentoCard src={VIDEO_LINKS.feature1} title={(<>Hac<b>k</b>athons</>)} description="Find events, register solo or with a team, and manage submissions and judging." />
        </BentoTilt>

        <div id="nexus" className="grid h-[135vh] grid-cols-2 grid-rows-3 gap-7">
          <BentoTilt className="bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2">
            <BentoCard src={VIDEO_LINKS.feature2} title={(<>Te<b>a</b>ms</>)} description="Create teams, invite members, configure role slots, and collaborate effectively." />
          </BentoTilt>

          <BentoTilt className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0">
            <BentoCard src={VIDEO_LINKS.feature3} title={(<>Start<b>u</b>ps</>)} description="Explore the roles marketplace and discover recommended matches based on profiles." />
          </BentoTilt>

          <BentoTilt className="bento-tilt_1 me-14 md:col-span-1 md:me-0">
            <BentoCard src={VIDEO_LINKS.feature4} title={(<>A<b>I</b> onboardi<b>n</b>g</>)} description="Conversational onboarding and concise summaries to supercharge profiles." />
          </BentoTilt>

          <BentoTilt className="bento-tilt_2">
            <div className="flex size-full flex-col justify-between bg-violet-300 p-5">
              <h1 className="bento-title special-font max-w-64 text-black">M<b>e</b>ssagin<b>g</b> & Notific<b>a</b>tions</h1>
              <div className="m-5 self-end text-black">Real-time chat, in-app notifications, and alerts.</div>
            </div>
          </BentoTilt>

          <BentoTilt className="bento-tilt_2">
            <video src={VIDEO_LINKS.feature5} loop muted autoPlay className="size-full object-cover object-center" />
          </BentoTilt>
        </div>
      </div>
    </section>
  );
};
