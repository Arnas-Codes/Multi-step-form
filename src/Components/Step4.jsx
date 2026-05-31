import React from "react";

const Step4 = (props) => {
  const planPrice =
    props.formData.billing === "monthly"
      ? props.formData.selectedPlan?.monthly
      : props.formData.selectedPlan?.yearly;

  const addonsTotal = props.formData.selectedAddons.reduce((total, addon) => {
    return props.formData.billing === "monthly"
      ? total + addon.priceM
      : total + addon.priceY;
  }, 0);

  const total = planPrice + addonsTotal;

  return (
    <div className="p-5">
      <div className="flex flex-col mt-10 lg:shadow-none lg:m-0 rounded-xl bg-white shadow-md p-6 gap-5">
        {/* Header */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            Finishing up
          </h2>

          <p className="text-gray-500 mt-1">
            Double-check everything looks OK before confirming.
          </p>
        </div>

        {/* Summary Card */}
        <div className="bg-gray-50 rounded-xl p-5">
          {/* Selected Plan */}
          <div className="flex justify-between items-center border-b pb-4">
            <div>
              <p className="font-semibold text-gray-800">
                {props.formData.selectedPlan?.planType} (
                {props.formData.billing})
              </p>

              <button
                onClick={() => props.setStep(2)}
                className="text-sm text-gray-500 underline hover:text-indigo-600 transition"
              >
                Change
              </button>
            </div>

            <p className="font-bold text-gray-800">
              $
              {props.formData.billing === "monthly"
                ? props.formData.selectedPlan?.monthly
                : props.formData.selectedPlan?.yearly}
              {props.formData.billing === "monthly" ? "/mo" : "/yr"}
            </p>
          </div>

          {/* Addons */}
          <div className="flex flex-col gap-3 mt-4">
            {props.formData.selectedAddons.map((addon) => (
              <div
                key={addon.id}
                className="flex justify-between items-center"
              >
                <p className="text-gray-500 text-sm">
                  {addon.serviceName}
                </p>

                <p className="text-gray-700 text-sm">
                  {props.formData.billing === "monthly"
                    ? `+$${addon.priceM}/mo`
                    : `+$${addon.priceY}/yr`}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Total */}
        <div className="flex justify-between items-center px-2">
          <p className="text-gray-500">
            Total (per{" "}
            {props.formData.billing === "monthly"
              ? "month"
              : "year"}
            )
          </p>

          <p className="text-xl font-bold text-indigo-600">
            +${total}
            {props.formData.billing === "monthly"
              ? "/mo"
              : "/yr"}
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-4">
          <button
            onClick={props.prevStep}
            className="
              px-6 py-3
              rounded-lg
              border border-gray-300
              text-gray-700
              font-medium
              transition-all duration-200
              hover:bg-gray-100
            "
          >
            Go Back
          </button>

          <button
            onClick={() => props.setStep(5)}
            className="
              px-6 py-3
              rounded-lg
              bg-indigo-600
              text-white
              font-medium
              transition-all duration-200
              hover:bg-indigo-700
              hover:shadow-md
            "
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step4;