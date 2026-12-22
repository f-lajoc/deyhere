import { useEffect } from "react";

function Splash({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2200);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#004f3d]">
      <div className="relative h-64 w-full max-w-md overflow-hidden bg-[#004f3d]">
        {/* Decorative map lines */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-20 top-10 h-40 w-px rotate-45 bg-white" />
          <div className="absolute left-32 top-20 h-48 w-px -rotate-45 bg-white" />
          <div className="absolute right-20 top-0 h-52 w-px rotate-[65deg] bg-white" />
        </div>

        <div className="relative z-10 flex h-full flex-col items-center justify-center">
          <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-[#003e30]">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white">
              <div className="h-9 w-7 rounded-b-full rounded-t-[50%] bg-[#0ca63c]" />
            </div>
          </div>

          <h1 className="text-4xl font-bold text-white">
            Dey<span className="text-[#ffd500]">Here</span>
          </h1>

          <p className="mt-1 text-xs text-white">We Dey Here</p>
        </div>
      </div>
    </div>
  );
}

export default Splash;