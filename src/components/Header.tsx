import React from "react";
import ProgressBar from "./ProgressBar";

const Header: React.FC = () => {
  return (
    <header className="border-b-2 border-gray-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-center gap-4">
        
        <div>
          <a
            href="https://mytinythinker.com/"
            className="hover:opacity-70 transition-opacity duration-200"
          >
            <img
              src="../assets/images/logo.png"
              alt="Package theft prevention"
              className="rounded-xl w-40 sm:w-48 md:w-56 lg:w-64 h-auto object-contain"
            />
          </a>
        </div>

        <div className="w-full md:w-auto flex justify-center md:justify-start mt-4 md:mt-0">
          <ProgressBar
            currentStep={2}
            barWidth="md:w-40 lg:w-60"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;