import { useState } from "react";
import BackButton from "../components/BackButton";
import PrimaryButton from "../components/PrimaryButton";
import AuthHeader from "../components/AuthHeader";

const locations = [
  "Yaba",
  "Ikeja",
  "Shomolu",
  "Bodija",
  "Agege",
  "Surulere",
  "Ibadan",
  "Abule Egba",
  "Ojota",
];

function SelectLocation({ onFinish }) {
  const [selected, setSelected] = useState("Yaba");

  return (
		<div className="flex min-h-screen justify-center bg-[#d7d7d7]">
			<div className="min-h-screen w-full max-w-[390px] bg-white">
				<div >
					<AuthHeader title="Select Preferences Location" />
				</div>

				<div className="mt-16 rounded-t-3xl border border-b-0 border-gray-200 px-5 py-5">
					<BackButton />

					<div className="text-center">
						<h2 className="text-base font-bold text-[#07172f]">
							Set Your Location
						</h2>

						<p className="text-[9px] text-gray-400">
							We've detected your current location.
						</p>
					</div>

					<button className="mt-5 flex w-full items-center justify-between rounded-lg border border-green-200 bg-green-50 p-3 text-left">
						<div>
							<p className="text-[9px] text-green-600">Current Location</p>
							<p className="text-xs font-bold">Yaba, Lagos</p>
						</div>

						<span className="text-green-500">✓</span>
					</button>

					<div className="mt-4 flex flex-wrap gap-2">
						{locations.map((location) => (
							<button
								key={location}
								onClick={() => setSelected(location)}
								className={`rounded-md border px-3 py-2 text-[8px] ${
									selected === location
										? "border-[#0b4c3b] bg-[#edf7f3] text-[#0b4c3b]"
										: "border-gray-200 text-gray-500"
								}`}>
								{location}
							</button>
						))}
					</div>

					<div className="mt-40">
						<PrimaryButton onClick={onFinish}>Continue</PrimaryButton>
					</div>
				</div>
			</div>
		</div>
	);
}

export default SelectLocation;