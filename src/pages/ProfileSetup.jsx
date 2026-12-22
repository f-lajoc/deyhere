import { useState } from "react";
import BackButton from "../components/BackButton";
import PrimaryButton from "../components/PrimaryButton";
import AuthHeader from "../components/AuthHeader";

function ProfileSetup({ onNext }) {
  const [name, setName] = useState("");

  return (
    <div className="flex min-h-screen justify-center bg-[#d7d7d7]">
      <div className="min-h-screen w-full max-w-[390px] bg-white">
        <div className="pt-8">
          <AuthHeader title="Profile Set Up" />
        </div>

        <div className="mt-16 rounded-t-3xl border border-b-0 border-gray-200 px-6 py-6">
          <BackButton />

          <div className="flex justify-center">
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#0b4c3b] bg-gray-100">
              <span className="text-2xl text-gray-400">👤</span>

              <button className="absolute bottom-0 right-0 flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs shadow">
                📷
              </button>
            </div>
          </div>

          <label className="mt-8 block text-[9px] text-gray-500">
            Display Name
          </label>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter display name"
            className="mt-2 h-11 w-full rounded-lg border border-gray-200 px-4 text-xs outline-none focus:border-[#0b4c3b]"
          />

          <div className="mt-44 flex gap-2">
            <PrimaryButton variant="outline">Skip</PrimaryButton>

            <PrimaryButton onClick={onNext}>Next</PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfileSetup;