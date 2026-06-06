import React from "react";
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/ui/scroll-based-velocity";
import logo from "../assets/Screenshot_2026-06-06_215445-removebg-preview.png";

const InfiniteText = () => {
  return (

      <ScrollVelocityContainer className="text-4xl relative font-bold md:text-7xl">
        <ScrollVelocityRow
          className="flex gap-6 bg-[#4E37FF] pb-20"
          baseVelocity={5}
          direction={1}
        >
          <h1 className="text-[12vw] text-[#D8D3D3] font-[national]">IT'S A</h1>
          <img className="w-40 md:w-80 object-cover h-20 md:h-40" src={logo} alt="" />
          <h1 className="mr-10 text-[12vw] text-[#D8D3D3] font-[national]">TOUR</h1>
        </ScrollVelocityRow>
        <ScrollVelocityRow className="border-t-2 border-b-2 absolute -bottom-6 py-2 rotate-3 bg-[#4E37FF]" baseVelocity={5} direction={-1}>
          <h1 className="text-[12vw] text-[#D8D3D3] font-[national]">IT'S A</h1>
          <img className="w-40 md:w-80 object-cover h-20 md:h-40" src={logo} alt="" />
          <h1 className="mr-10 text-[12vw] text-[#D8D3D3] font-[national]">TOUR</h1>
        </ScrollVelocityRow>
      </ScrollVelocityContainer>

  );
};

export default InfiniteText;
