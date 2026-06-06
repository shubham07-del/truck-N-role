import React from "react";

const Contact = () => {
  return (
    <div className="w-full min-h-screen bg-[#4E37FF]">

      {/* Address section */}
      <div className="w-full flex flex-col md:flex-row h-auto md:h-[60vh]">
        {/* Montreal */}
        <div className="w-full md:w-1/2 flex justify-start md:justify-end px-4 md:px-3 py-8 md:py-0 md:items-center">
          <div className="flex w-full md:w-70 justify-center text-left flex-col items-start">
            <h1 className="text-xl text-[#D8D3D3] font-[helvetica]">Montreal</h1>
            <a
              className="text-white/60 text-lg leading-5 mt-3 font-medium font-[helvetica]"
              href="#"
            >
              2195 Boul. Hymus,<br />
              Dorval, QC <br />
              H9P 1J8
            </a>
            <h1 className="text-white/60 text-lg leading-5 mt-3 font-medium font-[helvetica]">
              514-421-0045
            </h1>
          </div>
        </div>

        {/* Nashville */}
        <div className="w-full md:w-1/2 flex items-start md:items-end justify-start md:justify-center flex-col px-4 md:px-0 pb-8 md:pb-0">
          <div className="w-full md:w-100">
            <h1 className="text-xl text-[#D8D3D3] font-[helvetica]">Nashville</h1>
            <a
              className="text-white/60 text-lg leading-5 mt-3 font-medium font-[helvetica] block"
              href="#"
            >
              1554 JP Hennessy <br />
              La Vergne, TN <br />
              37086
            </a>
            <h1 className="text-white/60 text-lg leading-5 mt-3 font-medium font-[helvetica]">
              514-421-0045
            </h1>
          </div>
        </div>
      </div>

      {/* CTA grid */}
      <div className="px-4 w-full font-[helvetica]">
        <div className="w-full flex flex-col md:flex-row gap-0 py-2 items-stretch border-t border-b">

          {/* Move */}
          <div className="w-full md:w-[33%] relative border-b md:border-b-0 md:border-r py-6 md:py-0 md:h-50 px-4">
            <div className="w-full flex flex-col md:flex-row justify-between gap-2 md:gap-0">
              <h1 className="text-lg text-white/90">Move.</h1>
              <h1 className="w-full md:w-50 text-base md:text-xl text-white/50">
                Get your gear moving. Safe and on point.
              </h1>
            </div>
            <div className="mt-4 md:mt-0 md:absolute md:bottom-2.5 md:left-2">
              <button className="px-4 py-2 border border-[#D8D3D3] rounded-lg text-white text-sm">
                Start your logistic request
              </button>
            </div>
          </div>

          {/* Join */}
          <div className="w-full md:w-[33%] relative border-b md:border-b-0 md:border-r py-6 md:py-0 md:h-50 px-4">
            <div className="w-full flex flex-col md:flex-row justify-between gap-2 md:gap-0">
              <h1 className="text-lg text-white/90">Join.</h1>
              <h1 className="w-full md:w-60 text-base md:text-xl text-white/50">
                Work behind the scenes of the biggest shows.
              </h1>
            </div>
            <div className="flex gap-4 mt-4 md:mt-0 md:absolute md:bottom-2.5 md:left-2">
              <button className="px-4 py-2 border border-[#D8D3D3] rounded-lg text-white text-sm">
                Join the crew
              </button>
              <button className="px-4 py-2 border border-[#D8D3D3] rounded-lg text-white text-sm">
                USA openings
              </button>
            </div>
          </div>

          {/* Social */}
          <div className="w-full md:w-[33%] relative py-6 md:py-0 md:h-50 px-4">
            <div className="w-full flex flex-col md:flex-row justify-between gap-2 md:gap-0">
              <h1 className="text-lg text-white/90">Social.</h1>
              <h1 className="w-full md:w-50 text-base md:text-xl text-white/50">
                Follow the action. Live from the road.
              </h1>
            </div>
            <div className="flex gap-4 mt-4 md:mt-0 md:absolute md:bottom-2.5 md:left-2">
              <button className="px-4 py-2 border border-[#D8D3D3] rounded-lg text-white text-sm">Fb</button>
              <button className="px-4 py-2 border border-[#D8D3D3] rounded-lg text-white text-sm">In</button>
              <button className="px-4 py-2 border border-[#D8D3D3] rounded-lg text-white text-sm">Li</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
