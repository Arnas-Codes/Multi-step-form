import React from "react";
import checkMark from "../assets/icon-checkmark.svg";

const addOns = [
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
    priceY: 20,
  },
  {
    id: 3,
    serviceName: "Customizable profile",
    services: "Custom theme on your profile",
    priceM: 2,
    priceY: 20,
  },
];

const Step3 = (props) => {
  const handleServiceSelected = (add) => {
    props.setFormData((prev) => {
      const alreadySelected = prev.selectedAddons.some(
        (item) => item.id === add.id
      );

      if (alreadySelected) {
        return {
          ...prev,
          selectedAddons: prev.selectedAddons.filter(
            (item) => item.id !== add.id
          ),
        };
      }

      return {
        ...prev,
        selectedAddons: [...prev.selectedAddons, add],
      };
    });
  };

  return (
    <div className="p-5">
      <div className="flex flex-col mt-10 lg:shadow-none  lg:m-0 rounded-xl bg-white shadow-md p-6 gap-4 ">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Pick add-ons
          </h2>

          <p className="text-gray-500 mt-1">
            Add-ons help enhance your gaming experience.
          </p>
        </div>

        {/* Add-ons */}
        <div className="flex flex-col gap-3">
          {addOns.map((add) => {
            const isSelected = props.formData.selectedAddons.some(
              (item) => item.id === add.id
            );

            return (
              <div
                key={add.id}
                onClick={() => handleServiceSelected(add)}
                className={`
                  flex items-center justify-between
                  border rounded-lg p-4 cursor-pointer
                  transition-all duration-200
                  hover:border-indigo-500 hover:bg-indigo-50

                  ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50"
                      : "border-gray-300"
                  }
                `}
              >
                <div className="flex items-center gap-4">
                  {/* Checkbox */}
                  <div
                    className={`
                      w-5 h-5 rounded
                      flex items-center justify-center
                      border

                      ${
                        isSelected
                          ? "bg-indigo-600 border-indigo-600"
                          : "bg-white border-gray-400"
                      }
                    `}
                  >
                    {isSelected && (
                      <img
                        src={checkMark}
                        alt="checked"
                        className="w-3 h-3"
                      />
                    )}
                  </div>

                  {/* Text */}
                  <div>
                    <p className="font-semibold text-gray-800">
                      {add.serviceName}
                    </p>

                    <p className="text-sm text-gray-500">
                      {add.services}
                    </p>
                  </div>
                </div>

                {/* Price */}
                <p className="text-indigo-600 font-medium text-sm">
                  {props.formData.billing === "monthly"
                    ? `+$${add.priceM}/mo`
                    : `+$${add.priceY}/yr`}
                </p>
              </div>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-6 lg:mt-30">
          <button
            onClick={props.prevStep}
            className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
          >
            Go Back
          </button>

          <button
            onClick={props.nextStep}
            className="px-6 py-2 rounded-lg bg-indigo-900 text-white hover:bg-indigo-800 transition"
          >
            Next Step
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step3;