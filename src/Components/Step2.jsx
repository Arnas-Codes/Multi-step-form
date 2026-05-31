import React from "react";
import logo1 from "../assets/icon-advanced.svg";
import logo2 from "../assets/icon-arcade.svg";
import logo3 from "../assets/icon-pro.svg";

const plans = [
  {
    id: 1,
    logo: logo1,
    planType: "Arcade",
    monthly: 9,
    yearly: 90,
  },
  {
    id: 2,
    logo: logo2,
    planType: "Advanced",
    monthly: 12,
    yearly: 120,
  },
  {
    id: 3,
    logo: logo3,
    planType: "Pro",
    monthly: 15,
    yearly: 150,
  },
];

const Step2 = (props) => {
  const handlePlanSelect = (plan) => {
    props.setFormData((prev) => ({
      ...prev,
      selectedPlan: plan,
    }));
  };

  const toggleBilling = () => {
    props.setFormData((prev) => ({
      ...prev,
      billing: prev.billing === "monthly" ? "yearly" : "monthly",
    }));
  };

  return (
    <div className="p-5">
      <div className="flex flex-col justify-center  mt-10  lg:m-0  rounded-xl  lg:shadow-none bg-white shadow-md p-6 gap-5">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            Select your plan
          </h2>
          <p className="text-gray-500 mt-1">
            You have the option of monthly or yearly billing.
          </p>
        </div>

        {/* Plans */}
        <div className="flex flex-col gap-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              onClick={() => handlePlanSelect(plan)}
              className={`
                flex gap-4 border rounded-lg p-4 cursor-pointer
                transition-all duration-200
                hover:border-indigo-500 hover:bg-indigo-50 hover:shadow-sm hover:scale-[1.02]

                ${
                  props.formData.selectedPlan?.planType === plan.planType
                    ? "border-indigo-600 bg-indigo-50 shadow-sm"
                    : "border-gray-300"
                }
              `}
            >
              <img
                src={plan.logo}
                alt={plan.planType}
                className="w-10 h-10"
              />

              <div className="flex flex-col">
                <p className="font-semibold text-gray-800">
                  {plan.planType}
                </p>

                <p className="text-gray-500 text-sm">
                  {props.formData.billing === "monthly"
                    ? `+$${plan.monthly}/mo`
                    : `+$${plan.yearly}/yr`}
                </p>

                {props.formData.billing === "yearly" && (
                  <p className="text-xs text-indigo-700 font-medium mt-1">
                    2 months free
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 bg-gray-100 py-4 rounded-lg">
          <p
            className={`font-medium transition-colors duration-200 ${
              props.formData.billing === "monthly"
                ? "text-gray-900"
                : "text-gray-400"
            }`}
          >
            Monthly
          </p>

          <button
            onClick={toggleBilling}
            className="relative w-12 h-6 bg-indigo-900 rounded-full transition-colors duration-200"
          >
            <span
              className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-200 ${
                props.formData.billing === "monthly"
                  ? "left-1"
                  : "left-7"
              }`}
            />
          </button>

          <p
            className={`font-medium transition-colors duration-200 ${
              props.formData.billing === "yearly"
                ? "text-gray-900"
                : "text-gray-400"
            }`}
          >
            Yearly
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-6 lg:mt-5">
          <button
            onClick={props.prevStep}
            className="px-6 py-2 rounded-md border border-gray-300 text-gray-700 font-medium transition-colors duration-200 hover:bg-gray-100"
          >
            Go Back
          </button>

          <button
            onClick={props.nextStep}
            className="px-6 py-2 rounded-md bg-indigo-900 text-white font-medium transition-colors duration-200 hover:bg-indigo-800"
          >
            Next Step
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step2;