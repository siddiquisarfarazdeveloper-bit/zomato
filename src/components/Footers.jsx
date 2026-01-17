import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 pt-16 px-6 relative min-h-[110vh]">
      {/* TOP SECTION */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-1">

        {/* LOGO + ETERNAL */}
        <div className="relative top-30">
          <h1 className="text-white text-3xl font-bold absolute bottom-65">zomato</h1>
          <ul className="space-y-3">
            <li className="text-white font-semibold">Eternal</li>
            <li>Zomato</li>
            <li>Blinkit</li>
            <li>District</li>
            <li>Hyperpure</li>
            <li>Feeding India</li>
            <li>Investor Relations</li>
          </ul>
        </div>

        {/* FOR RESTAURANTS */}
        <div className="relative top-30">
          <h2 className="text-white font-semibold mb-6">For Restaurants</h2>
          <ul className="space-y-3">
            <li>Partner With Us</li>
            <li>Apps For You</li>
            <li>Restaurant Consulting</li>
          </ul>
        </div>

        {/* FOR DELIVERY */}
        <div className="relative top-30">
          <h2 className="text-white font-semibold mb-6">For Delivery Partners</h2>
          <ul className="space-y-3">
            <li>Partner With Us</li>
            <li>Apps For You</li>
          </ul>
        </div>

        {/* LEARN MORE */}
        <div className="relative top-30">
          <h2 className="text-white font-semibold mb-6">Learn More</h2>
          <ul className="space-y-3">
            <li>Privacy</li>
            <li>Security</li>
            <li>Terms of Service</li>
            <li>Help & Support</li>
            <li>Report a Fraud</li>
            <li>Blog</li>
          </ul>
        </div>

        {/* SOCIAL + APPS */}
        <div className="relative top-30"> 
          <h2 className="text-white font-semibold mb-6">Social Links</h2>

          {/* SOCIAL ICONS */}
          <div className="flex gap-3 mb-6">
            {["in", "ig", "yt", "fb", "x"].map((i, index) => (
              <div
                key={index}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-white text-black font-bold cursor-pointer hover:scale-110 transition"
              >
                {i}
              </div>
            ))}
          </div>

          {/* APP BUTTONS */}
          <div className="space-y-4 ">
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
              className="w-36 cursor-pointer"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Play Store"
              className="w-36 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="relative top-30">
      <div className="border-t border-gray-700 my-10 top-30"></div>

      {/* BOTTOM TEXT */}
        
      <div className="max-w-7xl mx-auto text-sm text-gray-500 pb-10">
        <p>
          By continuing past this page, you agree to our Terms of Service, Cookie
          Policy, Privacy Policy and Content Policies. All trademarks are
          properties of their respective owners.
        </p>
        <p className="mt-2">
          2008–2026 © Zomato™ Ltd. All rights reserved.
        </p>
      </div>
      </div>
    </footer>
  );
};

export default Footer;
