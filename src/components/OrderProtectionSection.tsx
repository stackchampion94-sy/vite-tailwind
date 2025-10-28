import React from "react";

const OrderProtectionSection = () => {
  return (
    <section className="w-full flex flex-col items-center bg-white text-gray-900 px-6 py-10">
      <div className="mx-auto w-full max-w-7xl flex flex-col gap-5 md:gap-20">

        <div className="flex flex-col lg:flex-row items-center gap-4">
          <div className="lg:w-1/2 w-full">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-snug">
              A Third of <span className="text-red-600">Americans</span> Are Targeted by Porch Pirates!
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-700">
              Your Favorite TinyThinkers Learning Tools Deserve Premium Protection! Enjoy guaranteed coverage for lost or stolen packages.
              Don’t risk missing a day of your child’s learning adventure—get your screen-free, skill-boosting workbooks delivered safely, or we’ll make it right!
            </p>
          </div>
          <div className="lg:w-1/2 w-full">
            <img
              src="../assets/images/theft-1.png"
              alt="Delivery theft prevention"
              className="rounded-xl w-full object-cover shadow-md"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-4">
          <div className="lg:w-1/2 w-full order-2 lg:order-1">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-snug">
              Don’t fall prey to theft. <span className="text-red-600">Secure your order today!</span>
            </h2>
            <p className="mb-4 text-sm sm:text-base md:text-lg text-gray-700">
              Your satisfaction matters most to us, and we want you to feel confident with every purchase.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-700">
              Add Replacement Protection to your order today, and
              <span className="font-semibold text-black">rest easy knowing we’ve got your back</span>,
              even after your package is on its way!
            </p>
          </div>
          <div className="lg:w-1/2 w-full order-1 lg:order-2">
            <img
              src="../assets/images/theft-2.png"
              alt="Delivery theft prevention"
              className="rounded-xl w-full object-cover shadow-md"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-4">
          <div className="lg:w-1/2 w-full">
            <img
              src="../assets/images/theft-3.png"
              alt="Package theft prevention"
              className="rounded-xl w-full object-cover shadow-md"
            />
          </div>
          <div className="lg:w-1/2 w-full">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-red-700 leading-snug">
              This is not our first time...
            </h2>
            <p className="mb-4 text-sm sm:text-base md:text-lg text-gray-700">
              At TinyThinkers, we take pride in going above and beyond to support your child’s journey toward smarter, screen-free learning.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-gray-700">
              That’s why we offer complete peace of mind with every TinyThinkers order. Add Order Protection to your purchase, and
              <span className="font-semibold text-black">
                if anything goes wrong—from porch pirates to shipping mishaps—we’ll rush you a fresh pack immediately.
              </span>
              Your power to captivate and command attention should never be compromised.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderProtectionSection;
