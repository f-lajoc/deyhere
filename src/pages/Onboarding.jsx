import { useEffect, useRef, useState } from "react";

import onboarding1 from "../assets/images/onboard1.jpg";
import onboarding2 from "../assets/images/onboard2.jpg";
import onboarding3 from "../assets/images/onboard3.jpg";

const slides = [
  {
    image: onboarding1,
    title: "Find Trusted Service Providers Nearby",
    text: "Browse hundreds of verified artisans right in your neighborhood.",
  },
  {
    image: onboarding2,
    title: "Verified Professionals In Your Area",
    text: "Every Vendor Is Checked And Reviewed By Real Customers Like You.",
  },
  {
    image: onboarding3,
    title: "Contact Instantly Via Call Or WhatsApp",
    text: "One Tap To Reach Any Artisan. No Middlemen, No Delays.",
    overlay: true,
  },
];

function Onboarding({ onFinish }) {
	const [current, setCurrent] = useState(0);
	const [currentTime, setCurrentTime] = useState(new Date());

	const touchStart = useRef(0);
	const touchEnd = useRef(0);

	// Time of the day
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

	/*
	 * Automatically move to the next slide every 4 seconds.
	 */
	useEffect(() => {
		const timer = setInterval(() => {
			setCurrent((prev) => {
				if (prev === slides.length - 1) {
					return 0;
				}

				return prev + 1;
			});
		}, 5000);

		return () => clearInterval(timer);
	}, []);

	/*
	 * Go to next slide.
	 */
	const nextSlide = () => {
		if (current === slides.length - 1) {
			onFinish();
			return;
		}

		setCurrent((prev) => prev + 1);
	};

	/*
	 * Go to previous slide.
	 */
	const previousSlide = () => {
		if (current === 0) return;

		setCurrent((prev) => prev - 1);
	};

	/*
	 * Touch / swipe handling.
	 */
	const handleTouchStart = (e) => {
		touchStart.current = e.touches[0].clientX;
	};

	const handleTouchMove = (e) => {
		touchEnd.current = e.touches[0].clientX;
	};

	const handleTouchEnd = () => {
		const distance = touchStart.current - touchEnd.current;

		// Swipe left
		if (distance > 50) {
			nextSlide();
		}

		// Swipe right
		if (distance < -50) {
			previousSlide();
		}
	};

	return (
		<div className="min-h-screen bg-[#d7d7d7] md:flex md:items-center md:justify-center">
			{/* Mobile app frame */}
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
				onTouchStart={handleTouchStart}
				onTouchMove={handleTouchMove}
				onTouchEnd={handleTouchEnd}>
				{/* Slides */}
				<div
					className="flex h-full transition-transform duration-700 ease-in-out"
					style={{
						transform: `translateX(-${current * 100}%)`,
					}}>
					{slides.map((slide, index) => (
						<div key={index} className="relative h-full min-w-full bg-white">
							{/* ================= IMAGE ================= */}
							<div
								className="
                  relative
                  h-[80%]
                  w-full
                  overflow-hidden
                  rounded-b-[50%]
                "
								style={{
									borderBottomLeftRadius: "60% 55%",
									borderBottomRightRadius: "60% 55%",
								}}>
								<img
									src={slide.image}
									alt=""
									className="h-full w-full object-cover"
								/>

								{/* Dark overlay for third screen */}
								{slide.overlay && (
									<div className="absolute inset-0 bg-black/45" />
								)}

								{/* Fake iPhone status bar */}
								<div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between px-4 pt-2 text-[10px] font-medium text-white">
									<span>{formattedTime}</span>

									<div className="flex items-center gap-1">
										<span>●●●</span>
										<span className="text-[9px]">▮▮</span>
										<span className="text-[10px]">▰</span>
									</div>
								</div>
							</div>

							{/* ================= CONTENT ================= */}
							<div
								className="
                  absolute
                  left-5
                  right-5
                  bottom-[10%]
                  flex
                  flex-col
                  items-center
                  text-center
                ">
								<h2
									className="
                    max-w-[270px]
                    text-[15px]
                    font-bold
                    leading-[1.05]
                    text-[#1a172c]
                  ">
									{slide.title}
								</h2>

								<p
									className="
                    mt-2
                    max-w-[270px]
                    text-[7px]
                    leading-[1.25]
                    text-gray-400
                  ">
									{slide.text}
								</p>
							</div>

							{/* ================= DOTS ================= */}
							<div className="absolute bottom-[72px] left-0 right-0 flex justify-center">
								<div
									className={`h-[2px] rounded-full transition-all duration-300 ${
										current === index ? "w-5 bg-[#0b4c3b]" : "w-2 bg-gray-300"
									}`}
								/>
							</div>

							{/* ================= BUTTONS ================= */}
							<div className="absolute bottom-4 left-3 right-3 flex gap-1.5">
								<button
									onClick={onFinish}
									className="
                    h-[25px]
                    flex-1
                    rounded-full
                    border
                    border-[#0b4c3b]
                    bg-white
                    text-[8px]
                    font-medium
                    text-[#0b4c3b]
                  ">
									Login
								</button>

								<button
									onClick={nextSlide}
									className="
                    h-[25px]
                    flex-1
                    rounded-full
                    bg-[#084c3b]
                    text-[8px]
                    font-medium
                    text-white
                  ">
									Sign Up
								</button>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export default Onboarding;