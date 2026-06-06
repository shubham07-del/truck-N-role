import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Sometext = () => {
    const imgRef = useRef()

    useGSAP(() => {
        gsap.to(imgRef.current, {
            y: -150,
            ease: "none",
            scrollTrigger: {
                trigger: imgRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            }
        })
    })

  return (
    <div className='w-full relative flex flex-col md:block py-4 md:py-0 md:h-[60vh] justify-between items-start'>
        {/* Parallax image — relative on mobile, absolute on desktop */}
        <div ref={imgRef} className='relative md:absolute w-full md:w-150 md:-top-10 md:left-35 rounded overflow-hidden mb-4 md:mb-0'>
            <img className='w-full' src="https://trucknroll.com/uploads/uploads/_w1200/2326/SHOT06_251111_Truck_n_Roll_0646-Edit.webp" alt="" />
        </div>

        {/* Text block */}
        <div className='w-full md:w-[45%] pt-1 relative md:absolute md:right-20 flex flex-col md:flex-row justify-between gap-4 md:gap-0 px-4 md:px-0 mt-4 md:mt-0'>
            <h1 className='font-[helvetica] text-xl md:text-sm'>(Three key steps)</h1>
            <h1 className='w-full md:w-[24vw] text-lg md:text-sm leading-6 md:leading-[1.2vw] font-[helvetica] md:pr-4'>
                We anticipate the challenges associated with our industry in advance. That's what makes the difference for a successful show!
            </h1>
        </div>
    </div>
  )
}

export default Sometext
