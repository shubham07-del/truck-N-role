import React, { useRef } from "react";
import Text3DFlip from "@/components/ui/text-3d-flip";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const WhatDo = () => {
  const borderRef = useRef();
  useGSAP(() => {
    gsap.to(borderRef.current, {
      width: "100%",
      duration: 3,
      ease: "power3.out",
      scrollTrigger: {
        trigger: borderRef.current,
        scrub: true,
      },
    });
  });

  return (
    <div className="w-full flex flex-col md:flex-row px-4 md:px-1 justify-between gap-6 md:gap-2 min-h-screen py-6 md:py-2 mt-4">
      {/* LEFT — image */}
      <div className="left w-full md:w-1/2">
        <div className="w-full md:w-120 h-[40vh] md:h-[42vh] relative overflow-hidden bg-green-600 rounded rounded-br-[38px]">
          <img
            className="w-full h-full object-cover"
            src="https://trucknroll.com/uploads/uploads/_w1200/1352/vlcsnap-2025-08-11-10h45m41s428.webp"
            alt=""
          />
          <div className="w-14 flex items-center justify-center h-14 hover:bg-[#5340e3] cursor-pointer bg-[#5743ea] rounded-full absolute bottom-2 right-2">
            <div className="tri w-2 h-2 bg-white rotate-90"></div>
          </div>
        </div>
      </div>

      {/* RIGHT — text */}
      <div className="right w-full md:w-1/2 relative mt-10 md:mt-0">
        <div ref={borderRef} className="absolute top-0 md:top-11.8 h-px bg-white"></div>
        <h1 className="font-[helvetica] text-base md:text-sm pl-2 tracking-tight pt-4 md:pt-1">What We Do</h1>

        <div className="w-full mt-6 md:mt-10 pr-3">
          {[
            "We don't just move \u00a0",
            "gear. We make sure \u00a0",
            "everything gets where \u00a0",
            "it needs to be, when it \u00a0",
            "matters most.",
          ].map((line, i) => (
            <h1 key={i} className="text-[9.5vw] sm:text-[7vw] md:text-[4.7vw] font-[helvetica] font-semibold leading-[9vw] sm:leading-[6.5vw] md:leading-[4.2vw] tracking-tight overflow-hidden">
              <Text3DFlip
                className="bg-[#131313]"
                textClassName="bg-[#131313] text-white"
                flipTextClassName="bg-[#131313] text-white"
                rotateDirection="top"
              >
                {line}
              </Text3DFlip>
            </h1>
          ))}
        </div>

        <div className="w-full flex flex-col md:flex-row items-start mt-8 md:mt-12 md:pr-10 justify-between gap-6 md:gap-4">
          <div className="w-full md:w-55">
            <h1 className="text-base md:text-xs font-[helvetica] leading-5 md:leading-4">
              We don't just deliver your show equipment. We make sure everything
              arrives at its destination on time, professionally and accurately.
            </h1>
          </div>
          <div className="w-full md:w-55">
            <h1 className="text-base md:text-xs font-[helvetica] leading-5 md:leading-4">
              Our team understands the realities of tours, festivals and film
              sets. We plan every route carefully, stay in close contact with
              your technical crews and adapt to the unexpected so the show never
              runs late.
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatDo;
