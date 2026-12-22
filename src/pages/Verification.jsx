import { useState } from "react";
import AuthHeader from "../components/AuthHeader";
import BackButton from "../components/BackButton";
import PrimaryButton from "../components/PrimaryButton";

function Verification({ method, onVerified }) {
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [error, setError] = useState(false);
  const [expired, setExpired] = useState(false);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const next = [...otp];
    next[index] = value;
    setOtp(next);

    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const verify = () => {
    const code = otp.join("");

    if (code !== "31610") {
      setError(true);
      return;
    }

    setError(false);
    setExpired(false);
    onVerified();
  };

  return (
    <div className="flex min-h-screen justify-center bg-[#d7d7d7]">
      <div className="min-h-screen w-full max-w-[390px] bg-white">
        <AuthHeader />

        <div className="mt-16 rounded-t-3xl border border-b-0 border-gray-200 px-6 py-5">
          <BackButton />

          <div className="mt-5 text-center">
            <h2 className="text-base font-bold text-[#07172f]">
              {method === "phone"
                ? "Verify Your Number"
                : "Email Verification"}
            </h2>

            <p className="mt-1 text-[9px] text-gray-400">
              A 6-Code Digit Has Been Sent To Your{" "}
              {method === "phone" ? "Phone Number" : "Email Address"}.
              <br />
              Please Input Here.
            </p>
          </div>

          <div className="mt-8 flex justify-between gap-2">
            {otp.map((value, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                maxLength={1}
                value={value}
                onChange={(e) => handleChange(e.target.value, index)}
                className={`h-12 w-12 rounded-lg border text-center text-sm outline-none ${
                  error ? "border-red-300 text-red-500" : "border-gray-200"
                }`}
              />
            ))}
          </div>

          {expired ? (
            <p className="mt-3 text-center text-[9px] text-red-400">
              The Code Has Expired.
            </p>
          ) : error ? (
            <p className="mt-3 text-center text-[9px] text-red-400">
              Incorrect Code
            </p>
          ) : (
            <p className="mt-3 text-center text-[9px] text-gray-500">
              Didn't Get Code? &nbsp;
              <span className="font-bold">Click Resend Code</span>
            </p>
          )}

          <button
            onClick={() => {
              setExpired(false);
              setError(false);
            }}
            className="mt-1 block w-full text-center text-[9px] font-bold text-[#07172f]"
          >
            Resend Code
          </button>

          <div className="mt-28">
            <PrimaryButton onClick={verify}>Verify</PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Verification;