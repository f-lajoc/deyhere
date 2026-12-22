import { useEffect, useState } from "react";
import AuthHeader from "../components/AuthHeader";
import BackButton from "../components/BackButton";
import PrimaryButton from "../components/PrimaryButton";

function SignUp({ onVerify, onLogin, onBack }) {
	const [method, setMethod] = useState("email");
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	const [currentTime, setCurrentTime] = useState(new Date());

	const [form, setForm] = useState({
		email: "",
		phone: "",
		password: "",
		confirmPassword: "",
	});

	const [error, setError] = useState("");

	// Current time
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

	// Update form
	const update = (e) => {
		setForm({
			...form,
			[e.target.name]: e.target.value,
		});

		setError("");
	};

	// Submit
	const submit = () => {
		const value = method === "email" ? form.email : form.phone;

		if (!value.trim()) {
			setError(
				`Please enter your ${
					method === "email" ? "email address" : "phone number"
				}.`,
			);
			return;
		}

		if (!form.password) {
			setError("Please enter a password.");
			return;
		}

		if (form.password !== form.confirmPassword) {
			setError("Passwords do not match.");
			return;
		}

		onVerify(method);
	};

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
        ">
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

				{/* ================= HEADER ================= */}
				<AuthHeader title="Sign Up" />

				{/* ================= FORM CONTAINER ================= */}
				<div
					className="
            absolute
            bottom-0
            left-0
            right-0
            top-[20%]
            overflow-y-auto
            rounded-t-[22px]
            border
            border-b-0
            border-gray-200
            bg-white
            px-5
            pb-5
            pt-5
          ">
					{/* Back */}
					<div className="mb-2">
						<BackButton onClick={onBack} />
					</div>

					{/* ================= TABS ================= */}
					<div className="flex h-[27px] rounded-md border border-gray-200 p-[2px]">
						<button
							type="button"
							onClick={() => setMethod("email")}
							className={`flex-1 rounded text-[8px] transition ${
								method === "email"
									? "border border-[#c8d6d1] bg-[#f8fbfa] text-[#0b4c3b]"
									: "text-gray-400"
							}`}>
							Email
						</button>

						<button
							type="button"
							onClick={() => setMethod("phone")}
							className={`flex-1 rounded text-[8px] transition ${
								method === "phone"
									? "border border-[#c8d6d1] bg-[#f8fbfa] text-[#0b4c3b]"
									: "text-gray-400"
							}`}>
							Phone No.
						</button>
					</div>

					{/* ================= TITLE ================= */}
					<div className="mt-6 text-center">
						<h2 className="text-[13px] font-bold text-[#07172f]">
							Enter Your {method === "email" ? "Email Address" : "Phone Number"}
						</h2>

						<p className="mt-1 text-[7px] text-gray-400">
							We'll Send You A Verification Code
						</p>
					</div>

					{/* ================= EMAIL / PHONE ================= */}
					<div className="mt-6">
						<label className="mb-1 block text-[7px] text-gray-500">
							{method === "email" ? "Email Address" : "Phone Number"}
						</label>

						<input
							name={method}
							value={method === "email" ? form.email : form.phone}
							onChange={update}
							type={method === "email" ? "email" : "tel"}
							placeholder={
								method === "email"
									? "Enter Email Address"
									: "Enter Phone Number"
							}
							className="
                h-[32px]
                w-full
                rounded-md
                border
                border-gray-200
                bg-white
                px-3
                text-[8px]
                text-gray-700
                outline-none
                placeholder:text-gray-300
                focus:border-[#0b4c3b]
              "
						/>
					</div>

					{/* ================= PASSWORD ================= */}
					<div className="mt-3">
						<label className="mb-1 block text-[7px] text-gray-500">
							Password
						</label>

						<div className="relative">
							<input
								name="password"
								value={form.password}
								onChange={update}
								type={showPassword ? "text" : "password"}
								placeholder="Enter Password"
								className="
                  h-[32px]
                  w-full
                  rounded-md
                  border
                  border-gray-200
                  px-3
                  pr-9
                  text-[8px]
                  outline-none
                  placeholder:text-gray-300
                  focus:border-[#0b4c3b]
                "
							/>

							<button
								type="button"
								onClick={() => setShowPassword(!showPassword)}
								className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-gray-400">
								{showPassword ? "Hide" : "Show"}
							</button>
						</div>
					</div>

					{/* ================= CONFIRM PASSWORD ================= */}
					<div className="mt-3">
						<label className="mb-1 block text-[7px] text-gray-500">
							Confirm Password
						</label>

						<div className="relative">
							<input
								name="confirmPassword"
								value={form.confirmPassword}
								onChange={update}
								type={showConfirmPassword ? "text" : "password"}
								placeholder="Confirm Password"
								className="
                  h-[32px]
                  w-full
                  rounded-md
                  border
                  border-gray-200
                  px-3
                  pr-9
                  text-[8px]
                  outline-none
                  placeholder:text-gray-300
                  focus:border-[#0b4c3b]
                "
							/>

							<button
								type="button"
								onClick={() => setShowConfirmPassword(!showConfirmPassword)}
								className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-gray-400">
								{showConfirmPassword ? "Hide" : "Show"}
							</button>
						</div>
					</div>

					{/* ================= ERROR ================= */}
					{error && (
						<p className="mt-2 text-center text-[7px] text-red-500">{error}</p>
					)}

					{/* ================= CONTINUE ================= */}
					<div className="mt-6">
						<PrimaryButton onClick={submit}>Continue</PrimaryButton>
					</div>

					{/* ================= DIVIDER ================= */}
					<div className="my-4 flex items-center gap-2 text-[7px] text-gray-400">
						<div className="h-px flex-1 bg-gray-300" />

						<span>or continue with</span>

						<div className="h-px flex-1 bg-gray-300" />
					</div>

					{/* ================= SOCIAL LOGIN ================= */}
					<div className="flex justify-center gap-3">
						<button
							type="button"
							className="
                flex
                h-[32px]
                w-[32px]
                items-center
                justify-center
                rounded-md
                border
                border-gray-200
                text-[13px]
                font-medium
              ">
							G
						</button>

						<button
							type="button"
							className="
                flex
                h-[32px]
                w-[32px]
                items-center
                justify-center
                rounded-md
                border
                border-gray-200
                text-[13px]
              ">
							
						</button>
					</div>

					{/* ================= LOGIN ================= */}
					<p className="mt-4 text-center text-[7px] text-gray-400">
						Already Have An Account?{" "}
						<button
							type="button"
							onClick={onLogin}
							className="font-bold text-[#0b4c3b]">
							Login
						</button>
					</p>
				</div>
			</div>
		</div>
	);
}

export default SignUp;
