import React from "react";

const DeskTopSidebar = ({ step }) => {
  const steps = [
    {
      number: 1,
      title: "YOUR INFO",
    },
    {
      number: 2,
      title: "SELECT PLAN",
    },
    {
      number: 3,
      title: "ADD-ONS",
    },
    {
      number: 4,
      title: "SUMMARY",
    },
  ];

  return (
    <div
      className="
        lg:w-68.75
        lg:h-full
        lg:rounded-xl
        lg:p-8
        lg:bg-[url('./assets/bg-sidebar-desktop.svg')]
        lg:bg-cover
        lg:bg-center
        shrink-0
      "
    >
      <div className="flex flex-col gap-8">
        {steps.map((item) => (
          <div key={item.number} className="flex items-center gap-4">
            <div
              className={`
                w-9 h-9
                rounded-full
                flex items-center justify-center
                text-sm font-bold
                border

                ${
                  step === item.number
                    ? "bg-sky-200 border-sky-200 text-slate-900"
                    : "border-white text-white"
                }
              `}
            >
              {item.number}
            </div>

            <div>
              <p className="text-xs text-blue-200 uppercase">
                Step {item.number}
              </p>

              <p className="text-sm font-bold text-white tracking-wider">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeskTopSidebar;
