import React from "react";

const Step1 = (props) => {
  const handleChange = (e) => {
    const { id, value } = e.target;

    const fieldMap = {
      userName: "name",
      userEmail: "email",
      userPhone: "phone",
    };

    props.setFormData((prev) => ({
      ...prev,
      [fieldMap[id]]: value,
    }));
  };

  return (
    <div className="p-5 ">
      <div className="flex flex-col justify-center mt-10 lg:m-0 rounded-xl bg-white lg:shadow-none shadow-md p-6">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800">
            Personal Info
          </h2>

          <p className="text-slate-500 text-sm mt-1">
            Please provide your name, email address, and phone number.
          </p>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-5 ">
          {/* Name */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="userName"
              className="text-sm font-medium text-slate-800"
            >
              Name
            </label>

            <input
              id="userName"
              type="text"
              value={props.formData.name}
              onChange={handleChange}
              placeholder="e.g. Stephen King"
              className="
                border border-slate-300
                rounded-lg
                px-4 py-3
                text-sm
                transition-all duration-200
                hover:border-indigo-400
                focus:outline-none
                focus:border-indigo-500
                focus:ring-2
                focus:ring-indigo-100
              "
            />

            {props.error.name && (
              <p className="text-red-500 text-xs font-medium">
                {props.error.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="userEmail"
              className="text-sm font-medium text-slate-800"
            >
              Email Address
            </label>

            <input
              id="userEmail"
              type="email"
              value={props.formData.email}
              onChange={handleChange}
              placeholder="e.g. stephenking@lorem.com"
              className="
                border border-slate-300
                rounded-lg
                px-4 py-3
                text-sm
                transition-all duration-200
                hover:border-indigo-400
                focus:outline-none
                focus:border-indigo-500
                focus:ring-2
                focus:ring-indigo-100
              "
            />

            {props.error.email && (
              <p className="text-red-500 text-xs font-medium">
                {props.error.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="userPhone"
              className="text-sm font-medium text-slate-800"
            >
              Phone Number
            </label>

            <input
              id="userPhone"
              type="tel"
              value={props.formData.phone}
              onChange={handleChange}
              placeholder="e.g. +1 234 567 890"
              className="
                border border-slate-300
                rounded-lg
                px-4 py-3
                text-sm
                transition-all duration-200
                hover:border-indigo-400
                focus:outline-none
                focus:border-indigo-500
                focus:ring-2
                focus:ring-indigo-100
              "
            />

            {props.error.phone && (
              <p className="text-red-500 text-xs font-medium">
                {props.error.phone}
              </p>
            )}
          </div>
        </div>

        {/* Button */}
        <div className="flex justify-end lg:mt-20 mt-5">
          <button
            onClick={props.nextStep}
            className="
              bg-indigo-900
              text-white
              font-medium
              py-3
              px-6
              rounded-lg
              transition-all
              duration-200
              hover:bg-indigo-800
              hover:shadow-md
            "
          >
            Next Step
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step1;