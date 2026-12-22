import BackButton from "../components/BackButton";
import PrimaryButton from "../components/PrimaryButton";
import logo from "../assets/images/deyhere_logo.jpg";

function EnableLocation({ onNext }) {
  return (
		<div className="flex min-h-screen justify-center bg-[#d7d7d7]">
			<div className="min-h-screen w-full max-w-[390px] bg-white">
				<div className="pt-16">
					<h2 className="text-center text-lg font-bold text-[#07172f]">
						Set Your Location
					</h2>
				</div>

				<div className="mt-20 rounded-t-3xl border border-b-0 border-gray-200 px-6 py-5">
					<BackButton />

					<div className="mt-6 text-center">
							<img
								src={logo}
								alt="DeyHere"
								className="h-16 w-12 mx-auto flex h-28 w-28 items-center justify-center "
							/>
						

						<h2 className="mt-5 text-base font-bold text-[#07172f]">
							Enable Location
						</h2>

						<p className="mt-1 text-[9px] text-gray-400">
							Allow DeyHere To Access Your Location To
							<br />
							Show Nearby Service Providers.
						</p>
					</div>

					<div className="mt-48 flex gap-2">
						<PrimaryButton variant="outline">Skip</PrimaryButton>

						<PrimaryButton onClick={onNext}>Next</PrimaryButton>
					</div>
				</div>
			</div>
		</div>
	);
}

export default EnableLocation;