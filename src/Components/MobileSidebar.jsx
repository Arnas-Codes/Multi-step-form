import React from "react";

const Sidebar = ({ step }) => {
  const steps = [1, 2, 3, 4];

  return (
    <div className="flex justify-center lg:hidden w-full">
      <div className="flex gap-4 mt-10">
        {steps.map((n) => (
          <span
            key={n}
            className={`flex items-center justify-center w-8 h-8 rounded-full border text-sm font-medium transition-colors duration-200
              ${step === n 
                ? "bg-amber-50 text-black border-amber-50" 
                : "text-white border-white/50"
              }`}
          >
            {n}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;