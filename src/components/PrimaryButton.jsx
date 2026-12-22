function PrimaryButton({
	children,
	onClick,
	variant = "primary",
	disabled = false,
}) {
	const styles =
		variant === "outline"
			? "border border-[#0b4c3b] bg-white text-[#0b4c3b]"
			: "bg-[#084c3b] text-white";

	return (
		<button
			disabled={disabled}
			onClick={onClick}
			className={`h-11 w-full rounded-full text-sm transition ${styles} ${
				disabled ? "cursor-not-allowed opacity-50" : "hover:opacity-90"
			}`}>
			{children}
		</button>
	);
}

export default PrimaryButton;
