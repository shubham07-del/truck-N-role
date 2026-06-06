import React from "react";

const Home = () => {
  return (
    <div className="w-full p-3 py-4 flex flex-col md:flex-row pb-[15vh] md:pb-[25vh]">
      <div className="left w-full md:w-1/2 pt-10 md:pt-0">
        <h1 className="font-[helvetica] text-[8vw] sm:text-[6vw] md:text-[2.2vw] leading-[8vw] sm:leading-[6vw] md:leading-[2.2vw] font-semibold tracking-tight">
          Truck'N Roll<sup>®</sup> <br />
          Entertainment <br />
          Logistic. 
        </h1>
      </div>

      <div className="right w-full md:w-1/2 flex justify-between mt-16 md:mt-0">
        <div className="w-fit hover:-rotate-13 hover:scale-[1.02] transition-all ease-in -rotate-15 leading-[14vw] md:leading-[7vw] mt-4 md:mt-8 tracking-tighter">
          <h1 className="text-[18vw] md:text-[9vw] font-semibold font-[national]">TRUCK</h1>
          <h1 className="text-[16vw] md:text-[8vw] p-1 font-semibold font-[national] bg-white text-black">'N ROLL</h1>
        </div>
        <h1 className="font-[helvetica] text-sm hidden md:block">Fr</h1>
      </div>
    </div>
  );
};

export default Home;
