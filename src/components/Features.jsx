import { useGSAP } from "@gsap/react";
import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import myImage from "../assets/Screenshot 2026-06-06 215412.png";
gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const borderRef1 = useRef();
  const borderRef2 = useRef();
  const borderRef3 = useRef();
  const imgRef1 = useRef(null);
  const imgRef2 = useRef(null);
  const imgRef3 = useRef(null);
  const photoRef1 = useRef();
  const photoRef2 = useRef();
  const photoRef3 = useRef();

  useGSAP(() => {
    [borderRef1, borderRef2, borderRef3].forEach((ref) => {
      gsap.to(ref.current, {
        width: "100%",
        duration: 3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          scrub: true,
          start: "top 80%",
          end: "top 20%",
        },
      });
    });

    [imgRef1, imgRef2, imgRef3].forEach((ref) => {
      gsap.to(ref.current, {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
  });

  useGSAP(() => {
    const pairs = [
      { ref: photoRef1, trigger: borderRef1.current, prev: null },
      { ref: photoRef2, trigger: borderRef2.current, prev: photoRef1 },
      { ref: photoRef3, trigger: borderRef3.current, prev: photoRef2 },
    ];

    pairs.forEach(({ ref, trigger, prev }) => {
      const st = {
        trigger: trigger,
        start: "top 80%",
        end: "top 20%",
        scrub: true,
      };
      gsap.from(ref.current, { scale: 0, ease: "power2.out", scrollTrigger: st });
      if (prev) {
        gsap.to(prev.current, { opacity: 0, ease: "power2.out", scrollTrigger: st });
      }
    });
  });

  return (
    <div className="w-full min-h-screen flex">
      {/* LEFT — sticky cards (full width on mobile, half on desktop) */}
      <div className="w-full md:w-1/2 p-2 h-[250vh]">
        {/* Card 1 */}
        <div className="w-full h-[70vh] sticky top-2 z-10 bg-[#131313]">
          <div ref={borderRef1} className="absolute top-0 md:top-11.8 h-px bg-white"></div>
          <h1 className="text-[10vw] md:text-[3.5vw] font-[helvetica] flex gap-4 md:gap-16 tracking-tighter pt-4 md:pt-0">
            ( 1 ) <span>Flawless <br className="block md:hidden"/> Execution</span>
          </h1>
          <h1 className="w-full md:w-88 leading-6 md:leading-[1.6vw] text-lg mt-6 md:mt-4 font-[helvetica] font-semibold tracking-normal pr-4 md:pr-0">
            Every detail is handled. Every deadline met. No stress. No
            scrambling. Just a team that makes sure everything rolls exactly as
            planned. Every time.
          </h1>
          <div className="w-full md:w-[49%] h-[60vw] md:h-[17vw] border-r-[0.5px] border-b-[0.5px] absolute bottom-2 rounded rounded-br-[48px] overflow-hidden">
            <img ref={imgRef1} className="w-full h-full object-cover object-center"
              src="https://trucknroll.com/uploads/uploads/_thumbnail/2352/SHOT03_251111_Truck_n_Roll_0197-Edit.webp" alt="" />
          </div>
        </div>

        {/* Card 2 */}
        <div className="w-full h-[70vh] sticky top-[130px] md:top-[100px] z-20 bg-[#131313]">
          <div ref={borderRef2} className="absolute top-0 md:top-11.8 h-px bg-white"></div>
          <h1 className="text-[10vw] md:text-[3.5vw] font-[helvetica] flex gap-4 md:gap-16 tracking-tighter pt-4 md:pt-0">
            ( 2 ) <span>Safety-first <br className="block md:hidden"/> standards</span>
          </h1>
          <h1 className="w-full md:w-95 leading-6 md:leading-[1.6vw] text-lg mt-6 md:mt-4 font-[helvetica] font-semibold tracking-normal pr-4 md:pr-0">
            From the road to the stage, safety is at the heart of everything we
            do. Inspected vehicles, strict protocols, experienced crew, we don't
            gamble with the show, we plan, we execute and we deliver.
          </h1>
          <div className="w-full md:w-[49%] h-[60vw] md:h-[17vw] border-r-[0.5px] border-b-[0.5px] absolute bottom-2 rounded rounded-br-[48px] overflow-hidden">
            <img ref={imgRef2} className="w-full h-full object-cover object-center"
              src="https://trucknroll.com/uploads/uploads/_thumbnail/2357/SHOT03_251111_Truck_n_Roll_0231-Edit.webp" alt="" />
          </div>
        </div>

        {/* Card 3 */}
        <div className="w-full h-[70vh] sticky top-[260px] md:top-[200px] z-30 bg-[#131313]">
          <div ref={borderRef3} className="absolute top-0 md:top-11.8 h-px bg-white"></div>
          <h1 className="text-[10vw] md:text-[3.5vw] font-[helvetica] flex gap-4 md:gap-16 tracking-tighter pt-4 md:pt-0">
            ( 3 ) <span>Solution <br className="block md:hidden"/> oriented</span>
          </h1>
          <h1 className="w-full md:w-90 leading-6 md:leading-[1.6vw] text-lg mt-6 md:mt-4 font-[helvetica] font-semibold tracking-normal pr-4 md:pr-0">
            We sync with your timeline, your challenges, and your priorities. We
            don't just react, we anticipate. We are your trucking crew.
          </h1>
          <div className="w-full md:w-[49%] h-[60vw] md:h-[17vw] border-r-[0.5px] border-b-[0.5px] absolute bottom-2 rounded rounded-br-[48px] overflow-hidden">
            <img ref={imgRef3} className="w-full h-full object-cover object-center"
              src="https://trucknroll.com/uploads/uploads/_thumbnail/2594/TNR-_-Zoom-service-02a.webp" alt="" />
          </div>
        </div>
      </div>

      {/* RIGHT — sticky photo stack (desktop only) */}
      <div className="hidden md:block w-1/2 h-[250vh]">
        <div className="sticky top-0 w-full h-screen flex items-center justify-center">
          <div ref={photoRef1} className="absolute inset-0 z-10 flex items-center justify-center">
            <div className="w-full h-[70vh] border-r-[0.5px] border-b-[0.5px] rounded rounded-br-[48px] overflow-hidden">
              <img className="w-full h-full object-cover object-center"
                src="https://imgs.search.brave.com/FVofo5NvYrUSQUllDm-nbY6CzJP8CJrvXkLWYeO1b9g/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9vcHN3/ZWIudmVyY2VsLmFw/cC9fbmV4dC9pbWFn/ZT91cmw9L2ltYWdl/cy9zZXJ2aWNlcy9z/Y2hlZHVsaW5nX2Rp/c3BhdGNoLnBuZyZ3/PTM4NDAmcT03NQ"
                alt="Flawless Execution" />
            </div>
          </div>
          <div ref={photoRef2} className="absolute inset-0 z-20 flex items-center justify-center">
            <div className="w-full h-[70vh] border-r-[0.5px] border-b-[0.5px] rounded rounded-br-[48px] overflow-hidden">
              <img className="w-full h-full object-cover object-center"
                src="https://imgs.search.brave.com/QAjPajUB9rs3H_6TknDV0KsOX7DnL7-1u0rhTXYeQlM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9zZW1p/LXRydWNrLXNhZmV0/eS1jaGVja3VwLWNh/dWNhc2lhbi10cnVj/a2VyLXByZXBhcmlu/Zy1oaXMtdHJhaWxl/cnMtcm9hZC10cmFu/c3BvcnRhdGlvbi1p/bmR1c3RyeS0xNzY5/MjYyOTcuanBn"
                alt="Safety-first Standards" />
            </div>
          </div>
          <div ref={photoRef3} className="absolute border-none inset-0 z-30 flex items-center justify-center">
            <div className="w-full h-[70vh] border-r-[0.5px] border-b-[0.5px] rounded rounded-br-[48px] overflow-hidden">
              <img className="w-full h-full object-cover object-center" src={myImage} alt="Solution Oriented" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
