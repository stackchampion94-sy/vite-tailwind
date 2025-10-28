import React from "react";

// Centralized config for maintainability
const paymentMethods = [
  { src: "/assets/images/mastercard.png", alt: "Mastercard" },
  { src: "/assets/images/visa.png", alt: "Visa" },
  { src: "/assets/images/amex.png", alt: "American Express" },
  { src: "/assets/images/discover.png", alt: "Discover" },
];

const policyLinks = [
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Shipping Policy", href: "/shipping-policy" },
];

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 text-center py-8 px-4">
      <div className="mb-4">
        <a href="https://mytinythinker.com">
          <img
            src="/assets/images/logo.png"
            alt="TinyThinkers Logo"
            className="mx-auto w-40"
            loading="lazy"
          />
        </a>
      </div>

      <div className="flex justify-center items-center gap-2 mb-6 flex-wrap">
        {paymentMethods.map(({ src, alt }) => (
          <img
            key={alt}
            src={src}
            alt={alt}
            className="w-10 h-5 rounded-sm opacity-80 hover:opacity-100 transition-opacity duration-200"
            loading="lazy"
          />
        ))}
      </div>

      <div className="text-sm text-gray-800 flex flex-wrap justify-center gap-4">
        <span>© {currentYear} TinyThinkers</span>
        {policyLinks.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="hover:underline hover:text-gray-900 font-medium transition-colors duration-200"
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
