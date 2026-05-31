import React from "react";
import image from "../assets/icon-thank-you.svg";

const Confirm = () => {
  return (
    <div className="py-15 px-5">
      <div
        className="
          flex flex-col items-center justify-center
          text-center
          bg-white
          rounded-xl
          shadow-md
          p-8
          gap-5
           lg:shadow-none
            lg:m-0
            lg:mt-15
        "
      >
        <img src={image} alt="Thank you" className="w-20 h-20" />

        <h2 className="text-2xl  lg:shadow-none font-bold text-gray-800">
          Thank you!
        </h2>

        <p className="text-gray-500 leading-relaxed max-w-md">
          Thanks for confirming your subscription! We hope you have fun using
          our platform. If you ever need support, please feel free to email us
          at support@loremgaming.com.
        </p>
      </div>
    </div>
  );
};

export default Confirm;
