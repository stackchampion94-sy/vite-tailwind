import React from "react";
import OrderProtectionSection from "../components/OrderProtectionSection";
import OrderProtectionCTA from "../components/OrderProtectionCTA";
import Footer from "../components/Footer";
import Header from "../components/Header";

const Upsell = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main>
        <div className="flex flex-col items-center mt-10">
          <button className="cursor-pointer bg-red-700 py-2 px-5 flex items-center justify-center text-white font-semibold gap-2 rounded-xl w-fit">
            <img src="https://assets.checkoutchamp.com/54d93380-79ef-11ef-9c05-257ba7c9dc6c/1728547703359_Group.svg" alt="" />
            IMPORTANT LEGAL NOTICE
          </button>
        </div>
        <OrderProtectionSection />
        <OrderProtectionCTA />
      </main>

      <Footer />
    </div>
  );
};

export default Upsell;