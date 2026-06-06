import React from "react";
import Component from "@/components/comp-337";

const Dialog = () => {
  return (
    <div className="w-full p-2 relative">
      {/* Hero image section */}
      <div className="w-full relative h-[70vh] md:h-[128vh] bg-red-200 rounded overflow-hidden rounded-br-[48px] rounded-bl-[48px]">
        <img
          className="w-full h-full object-cover object-center"
          src="https://imgs.search.brave.com/0AolGQSSuAFMLBQq3vd_Q-jKLolsSoMRSVhPCntFEKs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90cnVj/a25yb2xsLmNvbS91/cGxvYWRzL3VwbG9h/ZHMvX2Z1bGwvMjM2/OS9TSE9UMDVfMjUx/MTExX1RydWNrX25f/Um9sbF8wNTU4LUVk/aXQud2VicA"
          alt=""
        />
        <h1 className="absolute left-4 z-30 top-[20%] md:top-[30%] font-[national] font-bold text-[16vw] md:text-[10vw] leading-[14vw] md:leading-[7vw] uppercase">
          Every tour <br />
          is different.
        </h1>
        <h1 className="absolute right-4 md:right-35 z-30 bottom-[5%] md:bottom-[2%] font-[national] font-bold text-[16vw] md:text-[10vw] leading-[14vw] md:leading-[7vw] uppercase text-right md:text-left">
          We always <br />
          stay in <br />
          tune.
        </h1>
      </div>

      {/* Use Cases label */}
      <div className="w-full h-fit flex justify-end mt-4 md:mt-0">
        <div className="w-full md:w-1/2 right-2 flex flex-col md:flex-row items-start md:items-center pl-4 justify-between md:pr-20 gap-4 md:gap-0 h-auto md:h-10">
          <h1 className="font-semibold font-[helvetica] text-xl md:text-base leading-4">( Use Cases )</h1>
          <h1 className="font-semibold font-[helvetica] text-xl md:text-base leading-6 md:leading-4">
            Trust our team of experts and enjoy <br className="hidden md:block" />
            peace of mind!
          </h1>
        </div>
      </div>

      {/* Bottom section — description + accordion */}
      <div className="w-full min-h-[20vh] md:h-140 flex flex-col md:flex-row mt-8 md:mt-0 px-2 md:px-0">
        <div className="left w-full md:w-1/2">
          <div className="relative md:absolute w-full md:w-70 md:bottom-4 md:left-2 pt-4 md:pt-0">
            <h1 className="font-[helvetica] font-semibold tracking-wide leading-6 md:leading-5 text-lg md:text-md">
              We don't just show up. We arrive prepared, committed, and thinking
              several steps ahead. That's what makes the difference when the
              show is on the line.
            </h1>
          </div>
        </div>

        <div className="right w-full md:w-1/2 flex items-end mt-6 md:mt-0">
          <div className="w-full">
            <Component />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dialog;
