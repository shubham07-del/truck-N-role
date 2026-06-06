import { useGSAP } from '@gsap/react'
import React, { useRef } from 'react'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ThreeKey = () => {
    const ref1 = useRef()
    const ref2 = useRef()
    const ref3 = useRef()
    const ref4 = useRef()
    const ref5 = useRef()

    useGSAP(() => {
        [ref1, ref2, ref3, ref4, ref5].forEach((ref) => {
            gsap.from(ref.current, {
                y: "130%",
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ref.current,
                    start: "top bottom",
                    end: "top 60%",
                    scrub: true
                },
            });
        });
    });

  return (
    <div className='w-full min-h-screen px-2 mt-[6vw] md:mt-[-6vw] leading-[20vw]'>
        <div className='h-[25vh] md:h-[42vh] overflow-hidden'>
            <h1 ref={ref1} className='text-[28vw] font-[national] font-semibold tracking-tight'>WE</h1>
        </div>
        <div className='h-[25vh] md:h-[42vh] overflow-hidden flex justify-between pr-4 gap-4 items-center'>
            <h1 ref={ref2} className='text-[28vw] font-[national] font-extrabold tracking-tight'>MOVE</h1>
            <div ref={ref3} className='w-[30vw] md:w-160 h-[80%] md:h-[95%] bg-top rounded rounded-br-[38px] overflow-hidden'>
                <img className='w-full h-full scale-[1.5]' src="https://trucknroll.com/uploads/uploads/_wide/2361/SHOT06_0089-Edit.webp" alt="" />
            </div>
        </div>
        <div className='h-[25vh] md:h-[42vh] overflow-hidden flex justify-between'>
            <h1 ref={ref4} className='text-[28vw] font-[national] font-semibold tracking-tight'>SHOWS</h1>
            <div className='w-full h-full flex items-center justify-center text-center font-[helvetica]'>
                <h1 className='leading-normal text-sm md:text-md opacity-80 md:opacity-100'>ESTD.1994 <br />QC (CANADA) <br />©TNR</h1>
            </div>
        </div>
        <div className='h-[25vh] md:h-[42vh] overflow-hidden'>
            <h1 ref={ref5} className='text-[28vw] font-[national] font-semibold tracking-tight'>FORWARD</h1>
        </div>
    </div>
  )
}

export default ThreeKey