import React from "react";
import { motion } from "framer-motion";

const content = [
  {
    heading: "3,00,000+",
    subheading: "restaurants",
    url: "https://b.zmtcdn.com/data/o2_assets/d19ec60986487a77bcb026e5efc3325f1742908200.png",
  },
  {
    heading: "800+",
    subheading: "cities",
    url: "https://b.zmtcdn.com/data/o2_assets/e7533c4081d6140da37b9f430cb7b8051743006192.png",
  },
  {
    heading: "3 billion+",
    subheading: "orders delivered",
    url: "https://b.zmtcdn.com/data/o2_assets/713443cc5944ce4284d7e49e75e2aacf1742466222.png",
  },
];

const Stats = () => {
  return (
    <div className="w-full min-h-[135vh] bg-white relative overflow-hidden -top-3 rounded-t-2xl z-40 ">
      {/* left image */}
      <img
        src="https://b.zmtcdn.com/data/o2_assets/901001826baf04838b1bf505176ff0b11742453501.png"
        alt="design"
        className="w-2/3 absolute -left-[45%] top-10"
      />

      {/* right image */}
      <img
        src="https://b.zmtcdn.com/data/o2_assets/901001826baf04838b1bf505176ff0b11742453501.png"
        alt="design"
        className="w-2/3 absolute -right-[45%] -top-24"
      />

      {/* leaf image */}
      <img
        src="https://b.zmtcdn.com/data/o2_assets/70b50e1a48a82437bfa2bed925b862701742892555.png"
        alt="design"
        className="w-14 absolute top-16 left-1/3"
      />

      {/* burger image */}
      <motion.img
        src="https://b.zmtcdn.com/data/o2_assets/110a09a9d81f0e5305041c1b507d0f391743058910.png"
        alt="design"
        className="w-60 absolute top-1/3 left-1/7 right-0"
        initial={{ x: -200, opacity: 0 }} // bottom se
        whileInView={{ x: 0, opacity: 1 }} // upar
        transition={{ duration: 1.2, ease: "easeInout" }}
        viewport={{ once: true }}
      />

      {/* tomato image */}
      <img
        src="https://b.zmtcdn.com/data/o2_assets/9ef1cc6ecf1d92798507ffad71e9492d1742892584.png"
        alt="design"
        className="w-12 absolute bottom-50 left-[10%]"
      />

      {/* second tomato image */}
      <img
        src="https://b.zmtcdn.com/data/o2_assets/9ef1cc6ecf1d92798507ffad71e9492d1742892584.png"
        alt="design"
        className="w-12 absolute top-1/3 right-[5%] rotate-45"
      />

      {/* momos image */}
      <motion.img
        src="https://b.zmtcdn.com/data/o2_assets/b4f62434088b0ddfa9b370991f58ca601743060218.png"
        alt="design"
        className="w-44 absolute top-16 right-50"
        initial={{ x: 200, opacity: 0 }} // bottom se
        whileInView={{ x: 0, opacity: 1 }} // upar
        transition={{ duration: 1.2, ease: "easeInout" }}
        viewport={{ once: true }}
      />

      {/* pizza image */}
      <motion.img
        src="https://b.zmtcdn.com/data/o2_assets/316495f4ba2a9c9d9aa97fed9fe61cf71743059024.png"
        alt="design"
        className="w-44 absolute bottom-60 right-24"
        initial={{ x: 200, opacity: 0 }} // neeche se start
        whileInView={{ x: 0, opacity: 1 }} // scroll pe upar aaye
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
      />

      {/* 🔥 CENTER TEXT */}
      <div className="relative flex flex-col items-center justify-center text-center top-45">
        <h1 className="text-6xl font-bold text-red-500 leading-widest">
          Better food for <br /> more people
        </h1>

        <p className="mt-6 text-lg font-semibold text-gray-400 max-w-xl">
          For over a decade, we’ve enabled our <br />
          customers to discover new tastes, <br />
          delivered right to their doorstep
        </p>
      </div>
      {/* stats */}
      <div className="absolute bottom-2 flex items-center justify-center w-full mx-auto top-120">
        <div className="w-2/3 mx-auto rounded-2xl shadow-md p-3 border border-gray-100 flex items-center justify-around">
          {content.map((item, index) => {
            return (
              <div
                key={index}
                className="flex gap-4 items-center justify-center w-full border-r border-gray-200 p-4 last:border-0"
              >
                {/* text Content */}
                <div className="">
                  <p className="text-4xl text-gray-600 font-bold">
                    {item.heading}
                  </p>
                  <p className="text-gray-500">{item.subheading}</p>
                </div>

                {/* image */}
                <img
                  src={item.url}
                  alt="iamge"
                  className={`${index === 1 ? "w-10" : "w-12"}`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Stats;
