import { ArrowLeft } from "lucide-react";

function BackButton({ onClick }) {
	return (
		<button
			onClick={onClick}
			className="flex h-8 w-8 items-center justify-center text-[#18334a]">
			<ArrowLeft size={17} strokeWidth={1.5} />
		</button>
	);
}

export default BackButton;
