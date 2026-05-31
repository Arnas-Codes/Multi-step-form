import React, { useState } from "react";
import Step1 from "./Components/Step1";
import Step2 from "./Components/Step2";
import Step3 from "./Components/Step3";
import Step4 from "./Components/Step4";
import MobileSidebar from "./Components/MobileSidebar";
import DeskTopSidebar from "./Components/DeskTopSidebar";
import Confirm from "./Components/Confirm";
import logo1 from "./assets/icon-advanced.svg";

const App = () => {
  const [step, setStep] = useState(1);
  const [error, setError] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",

    selectedPlan: {
      id: 1,
      logo: logo1,
      planType: "Arcade",
      monthly: 9,
      yearly: 90,
    },
    billing: "monthly",

    selectedAddons: [
      {
        id: 1,
        serviceName: "Online service",
        services: "Access to multiplayer games",
        priceM: 1,
        priceY: 10,
      },
      {
        id: 2,
        serviceName: "Larger storage",
        services: "Extra 1TB of cloud save",
        priceM: 2,
        billing: "monthly",
        priceY: 20,
      },
    ],
  });
  const nextStep = () => {
    if (step === 1) {
      const errors = {};

      if (!formData.name) {
        errors.name = "This field is required";
      }

      if (!formData.email || !formData.email.includes("@")) {
        errors.email = "Please enter a valid email";
      }

      if (!formData.phone || !/\d/.test(formData.phone)) {
        errors.phone = "Please enter a valid phone number";
      }

      if (Object.keys(errors).length > 0) {
        setError(errors);
        return;
      }

      setError({});
    }

    setStep((prev) => prev + 1);
  };
  const prevStep = () => {
    setStep((prev) => prev - 1);
  };
  return (
    <div className="h-screen lg:bg-slate-200 lg:flex lg:items-center lg:justify-center">
      <div
        className="
      bg-[url(./assets/bg-sidebar-mobile.svg)]
      bg-cover
      bg-no-repeat
      h-44

      lg:bg-white
      lg:bg-none
      lg:h-[60vw]
      lg:max-h-180
      lg:w-[80vw]
      lg:max-w-7xl
      lg:flex
      lg:rounded-2xl
      lg:p-4
      lg:shadow-lg
    "
      >
        <div className="lg:hidden">
          <MobileSidebar step={step} />
        </div>

        <div className="hidden lg:block">
          <DeskTopSidebar step={step} />
        </div>

        <div className="lg:flex-1 lg:px-10 ">
          {step === 1 && (
            <Step1
              formData={formData}
              setFormData={setFormData}
              nextStep={nextStep}
              setError={setError}
              error={error}
            />
          )}

          {step === 2 && (
            <Step2
              formData={formData}
              setFormData={setFormData}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {step === 3 && (
            <Step3
              formData={formData}
              setFormData={setFormData}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {step === 4 && (
            <Step4 formData={formData} prevStep={prevStep} setStep={setStep} />
          )}

          {step === 5 && <Confirm />}
        </div>
      </div>
    </div>
  );
};

export default App;
