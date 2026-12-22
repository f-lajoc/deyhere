import { useEffect, useState } from "react";

import welcome1 from "../assets/images/welcome1.png";
import welcome2 from "../assets/images/welcome2.png";

function Welcome({ onSelect }) {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update the time
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = currentTime.toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className="min-h-screen bg-[#d7d7d7] md:flex md:items-center md:justify-center">
      {/* Mobile App Frame */}
      <div
        className="
          relative
          h-dvh
          w-full
          overflow-hidden
          bg-white
          md:h-[844px]
          md:max-w-[390px]
          md:rounded-[8px]
          md:shadow-xl
        "
      >
        {/* ================= STATUS BAR ================= */}
        <div className="absolute left-0 right-0 top-0 z-20 flex items-center justify-between px-4 pt-2">
          <span className="text-[10px] font-medium text-black">
            {formattedTime}
          </span>

          <div className="flex items-center gap-1 text-[9px] text-black">
            <span>▮▮▮</span>
            <span>◉</span>
            <span>▰</span>
          </div>
        </div>

        {/* ================= WELCOME SECTION ================= */}
        <div
          className="
            absolute
            bottom-0
            left-0
            right-0
            top-[27%]
            rounded-t-[22px]
            border
            border-b-0
            border-gray-200
            bg-white
            px-4
            pt-4
          "
        >
          {/* Heading */}
          <div className="text-center">
            <h1 className="text-[14px] font-bold leading-tight text-[#07172f]">
              Welcome To Deyhere
            </h1>

            <p className="mt-1 text-[7px] leading-tight text-gray-400">
              How Would You Like To Use Deyhere?
            </p>
          </div>

          {/* ================= OPTIONS ================= */}
          <div className="mx-auto mt-5 grid max-w-[350px] grid-cols-2 gap-2">
            {/* Find Services */}
            <button
              onClick={() => onSelect("customer")}
              className="
                flex
                h-[72px]
                flex-col
                items-center
                justify-center
                rounded-[5px]
                border
                border-gray-200
                bg-white
                px-2
                transition
                hover:border-[#0b4c3b]
                active:scale-[0.98]
              "
            >
              <img
                src={welcome1}
                alt="Find services"
                className="h-[20px] w-[20px] object-contain"
              />

              <h2 className="mt-2 text-[7px] font-bold leading-tight text-[#07172f]">
                Find Services Near You
              </h2>

              <p className="mt-1 max-w-[100px] text-center text-[5.5px] leading-[1.15] text-gray-400">
                For Residents Looking For Services Near Them
              </p>
            </button>

            {/* List My Business */}
            <button
              onClick={() => onSelect("business")}
              className="
                flex
                h-[72px]
                flex-col
                items-center
                justify-center
                rounded-[5px]
                border
                border-gray-200
                bg-white
                px-2
                transition
                hover:border-[#0b4c3b]
                active:scale-[0.98]
              "
            >
              <img
                src={welcome2}
                alt="List my business"
                className="h-[20px] w-[20px] object-contain"
              />

              <h2 className="mt-2 text-[7px] font-bold leading-tight text-[#07172f]">
                List My Business
              </h2>

              <p className="mt-1 max-w-[100px] text-center text-[5.5px] leading-[1.15] text-gray-400">
                For Vendor Offering Services To Community
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome;