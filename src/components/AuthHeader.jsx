import logo from "../assets/images/deyhere_logo.jpg";

function AuthHeader({ title = "Sign Up" }) {
	return (
		<div className="flex flex-col items-center pt-8">
			<img
				src={logo}
				alt="DeyHere"
				className="h-8 w-8 rounded-md object-contain"
			/>

			<h2 className="mt-1 text-[14px] font-bold leading-none text-[#07172f]">
				{title}
			</h2>
		</div>
	);
}

export default AuthHeader;
