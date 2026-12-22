import { useState } from "react";

import Splash from "./pages/Splash";
import Onboarding from "./pages/Onboarding";
import Welcome from "./pages/Welcome";
import SignUp from "./pages/SignUp";
import Verification from "./pages/Verification";
import ProfileSetup from "./pages/ProfileSetup";
import EnableLocation from "./pages/EnableLocation";
import SelectLocation from "./pages/SelectLocation";
import Dashboard from "./pages/Dashboard";

function App() {
  const [page, setPage] = useState("splash");
  const [signupMethod, setSignupMethod] = useState("email");
  const [userType, setUserType] = useState("customer");

  const renderPage = () => {
    switch (page) {
      case "splash":
        return (
          <Splash
            onFinish={() => {
              setPage("onboarding");
            }}
          />
        );

      case "onboarding":
        return (
          <Onboarding
            onFinish={() => {
              setPage("welcome");
            }}
          />
        );

      case "welcome":
        return (
          <Welcome
            onSelect={(type) => {
              setUserType(type);
              setPage("signup");
            }}
          />
        );

      case "signup":
        return (
          <SignUp
            onVerify={(method) => {
              setSignupMethod(method);
              setPage("verification");
            }}
          />
        );

      case "verification":
        return (
          <Verification
            method={signupMethod}
            onVerified={() => setPage("profile")}
          />
        );

      case "profile":
        return (
          <ProfileSetup
            onNext={() => setPage("location")}
          />
        );

      case "location":
        return (
          <EnableLocation
            onNext={() => setPage("select-location")}
          />
        );

      case "select-location":
        return (
          <SelectLocation
            onFinish={() => setPage("dashboard")}
          />
        );

      case "dashboard":
        return <Dashboard userType={userType} />;

      default:
        return <Splash onFinish={() => setPage("onboarding")} />;
    }
  };

  return renderPage();
}

export default App;