import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Quote = () => {
  const bracketRef1 = useRef();
  const bracketRef2 = useRef();
  const containerRef = useRef();
  const imgRef = useRef();

  useGSAP(() => {
    // Reduce travel distance on mobile so brackets don't overflow
    const isMobile = window.innerWidth < 768;
    const maxX = isMobile ? 25 : 240;

    const sharedTrigger = {
      trigger: containerRef.current,
      start: "top center",
      end: "center center",
      scrub: true,
    };

    gsap.to(bracketRef1.current, {
      x: maxX,
      ease: "none",
      scrollTrigger: sharedTrigger,
    });

    gsap.to(bracketRef2.current, {
      x: -maxX,
      ease: "none",
      scrollTrigger: sharedTrigger,
    });

    gsap.to(imgRef.current, {
      scale: 1.3,
      ease: "power2.out",
      scrollTrigger: {
        trigger: imgRef.current,
        scrub: true,
      },
    });
  });

  return (
    <div
      ref={containerRef}
      className="w-full px-2 font-[national] flex flex-col items-center leading-[10vw] tracking-tight text-center py-30 min-h-screen bg-white text-black"
    >
      <h1 className="text-[14vw]">A</h1>
      <h1 className="text-[14vw]">SOLID</h1>
      <div className="w-full flex relative items-center justify-center">
        <h1 ref={bracketRef1} className="text-[14vw] absolute left-4 md:left-10">
          (
        </h1>
        <h1 className="text-[14vw]">NETWORK</h1>
        <h1 ref={bracketRef2} className="text-[14vw] absolute right-4 md:right-10">
          )
        </h1>
      </div>
      <div className="w-[70vw] md:w-80 mt-4 rounded-2xl overflow-hidden">
        <div ref={imgRef}>
          <img
            className="w-full"
            src="https://trucknroll.com/uploads/uploads/_medium/2332/SHOT02_251111_Truck_n_Roll_0126_shot02_v1.webp"
            alt=""
          />
        </div>
      </div>
      <h1 className="text-[14vw]">THAT</h1>
      <h1 className="text-[14vw]">NEVER</h1>
      <h1 className="text-[14vw]">SLEEPS</h1>
    </div>
  );
};

export default Quote;
