import { useEffect, useState, useRef } from "react";

const OrderProtectionCTA = () => {
  const [showFixedButtons, setShowFixedButtons] = useState(false);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ctaRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowFixedButtons(!entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.1,
      }
    );

    observer.observe(ctaRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-white text-center py-16 px-6 sm:px-8 md:px-12 lg:px-24 relative">
      <p className="text-gray-700 max-w-3xl mx-auto mb-8 text-sm sm:text-base md:text-lg leading-relaxed">
        With <span className="font-semibold text-red-600">TINYTHINKER’S Order Protection</span>, 
        you’re fully covered. We guarantee your TinyThinkers essentials will arrive safely and securely sealed — or we’ll rush you a replacement, no questions asked!
      </p>

      <div className="bg-gray-50 rounded-3xl shadow-lg p-6 sm:p-8 md:p-10 max-w-xl sm:max-w-2xl mx-auto">
        <img
          src="/assets/images/theft-warning.png"
          alt="Package theft prevention"
          className="rounded-xl w-full object-cover mb-6"
        />

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-red-700 mb-2">
          TIME IS RUNNING OUT...
        </h2>

        <p className="text-xs sm:text-sm md:text-base text-gray-600 mb-6 flex items-center justify-center gap-2">
          <span className="text-red-600 text-lg">🛡</span> 30-DAY MONEY BACK GUARANTEE
        </p>

        <div
          ref={ctaRef}
          className="flex flex-col gap-4 max-w-sm sm:max-w-md mx-auto"
        >
          <a
            href=""
            className="cursor-pointer bg-purple-700 hover:bg-purple-800 text-white font-semibold py-3 px-4 rounded-lg shadow-md transition-all duration-200 text-sm sm:text-base"
          >
            ⚡ YES, PROTECT MY ORDER
          </a>
          <a
            href="https://funnels-build.thisisatestsiteonly.com/33d18e10-7ece-4c53-9b72-b2b9418830b8/thank_you"
            className="cursor-pointer border border-gray-400 hover:bg-gray-200 text-gray-800 font-medium py-3 px-4 rounded-lg transition-all duration-200 text-sm sm:text-base"
          >
            NO THANKS, I DO NOT WANT ORDER PROTECTION
          </a>
        </div>
      </div>

      {showFixedButtons && (
        <div className="fixed bottom-0 left-0 right-0 bg-white p-4 shadow-t md:hidden flex flex-col gap-2 z-50 transition-transform duration-300">
          <a
            href=""
            className="bg-black opacity-90 text-white font-semibold py-3 px-4 rounded-lg shadow-md transition-all duration-200 text-xs text-center"
          >
            ⚡ YES, PROTECT MY ORDER FROM THEFT
          </a>
          <a
            href="https://funnels-build.thisisatestsiteonly.com/33d18e10-7ece-4c53-9b72-b2b9418830b8/thank_you"
            className="border border-gray-400 hover:bg-gray-200 text-gray-800 font-medium py-3 px-4 rounded-lg transition-all duration-200 text-xs text-center"
          >
            NO THANKS, I DO NOT WANT ORDER PROTECTION
          </a>
        </div>
      )}
    </section>
  );
};

export default OrderProtectionCTA;