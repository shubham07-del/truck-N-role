import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const About = () => {
  const imgRef = useRef(null);
  useEffect(() => {
    const lenis = new Lenis();
    lenis.on("scroll", ({ scroll }) => {
      if (imgRef.current) {
        imgRef.current.style.transform = `translateY(${scroll * 0.15}px)`;
      }
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const textRef1 = useRef();
  const textRef2 = useRef();
  const textRef3 = useRef();
  const textRef4 = useRef();

  useGSAP(() => {
    let tl = gsap.timeline();
    tl.from(
      [textRef1.current, textRef2.current, textRef3.current, textRef4.current],
      {
        yPercent: 100,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.1,
      }
    );
  });

  return (
    <div className="w-full flex flex-col md:flex-row gap-3 px-3">
      {/* LEFT — image + description */}
      <div className="left w-full md:w-1/2 md:h-screen rounded-sm mt-6 md:mt-0">
        <div className="img-div w-full h-[50vh] md:h-[61vh] bg-center bg-cover rounded-sm overflow-hidden">
          <img
            ref={imgRef}
            className="w-full h-full object-cover scale-[1.4]"
            src="https://trucknroll.com/uploads/uploads/_header/2320/SHOT01_251111_Truck_n_Roll_0090_shot01_v1.webp"
            alt=""
          />
        </div>
        <div className="w-full md:w-58 mt-4 md:mt-1.5">
          <h1 className="text-base md:text-xs leading-6 md:leading-[1.2vw] font-[helvetica] tracking-normal">
            Truck'N Roll® is a logistics company built for the fast, demanding
            world of live entertainment. For over three decades, we've been
            trusted to move the gear behind the biggest tours across North
            America.
          </h1>
        </div>
      </div>

      {/* RIGHT — nav + big headline */}
      <div className="right relative w-full md:w-1/2 md:h-screen mt-10 md:mt-0">
        <div className="top flex items-center justify-between border-b pb-2 md:pb-0">
          <div className="flex gap-4 md:gap-7">
            <h1 className="font-[helvetica] border-b-4 pb-2 font-semibold text-xl md:text-3xl">
              Services
            </h1>
            <h1 className="font-[helvetica] border-b-4 border-transparent transition-all ease-linear hover:border-white font-semibold text-xl md:text-3xl">
              Culture
            </h1>
          </div>
          <h1 className="font-[helvetica] border-b-4 border-transparent transition-all ease-linear hover:border-white font-semibold text-xl md:text-3xl">
            Contact
          </h1>
        </div>

        <div className="w-full font-[national] text-[18vw] md:text-[13vw] leading-[16vw] md:leading-[9vw] mt-6 md:mt-0">
          <h1 ref={textRef1}>FULL</h1>
          <h1 ref={textRef2}>TOURS,</h1>
          <div className="flex items-center pt-1.5">
            <h1 ref={textRef3}>NO</h1>
            <div className="w-[28vw] md:w-60 h-[18vw] md:h-[9vw] overflow-hidden bg-cover bg-center rounded ml-2 md:ml-0">
              <img
                className="w-full h-full object-cover"
                src="https://trucknroll.com/uploads/uploads/_titleImage/2318/SHOT06_251111_Truck_n_Roll_0869_shot03_v1-2.webp"
                alt=""
              />
            </div>
          </div>
          <h1 ref={textRef4}>EXCUSES.</h1>
        </div>
      </div>
    </div>
  );
};

export default About;
