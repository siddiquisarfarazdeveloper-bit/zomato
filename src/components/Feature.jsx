import React from "react";
import { motion } from "framer-motion";

function Feature() {
  return (
    <div className="w-full min-h-[135vh] bg-pink-100 relative overflow-hidden -top-3">
      <div className="relative flex flex-col items-center justify-center text-center top-35 gap-7">
        <h1 className="text-6xl font-bold text-red-500 tracking-tight">
          What’s waiting for you <br />
          on the app?
        </h1>

        <p className="text-gray-600 font-semibold tracking-widest">
          Our app is packed with features that <br />
          enable you to experience food <br />
          delivery like never before
        </p>
      </div>

      <div className="">
        <div className="">
          <div className="relative flex flex-col items-center justify-center">
            <div className="absolute bg-white w-28 h-32 rounded-2xl left-36 top-55 text-center pt-22 shadow-2xl border-r border-gray-200">
              Healthy
            </div>
            {/* firts img */}
            <img
              src="https://b.zmtcdn.com/data/o2_assets/82f145180cd6f920a8a8617dda366a0a1742455963.png"
              alt="first img"
              className="w-30 absolute top-43 left-69 z-1 pt-5"
            />
            <div className="absolute bg-white w-28 h-32 rounded-2xl text-center top-48 left-70 pt-22 shadow-2xl border-r border-gray-200 ">
              Veg Mode
            </div>
            {/* second img */}
            <img
              src="https://b.zmtcdn.com/data/o2_assets/d0f1639403f80f8f2c19e0d538222e661742455804.png"
              alt=" second img"
              className="w-30 absolute top-56 left-35"
            />
            <div className="bg-white absolute w-28 h-32 rounded-2xl text-center pt-22 left-45 top-91 shadow-2xl border-r border-gray-200">
              {" "}
              Plan a Party
            </div>
            {/* third img */}
            <img
              src="https://b.zmtcdn.com/data/o2_assets/5e7aab0f183b36fc12c29279f0cb55181742462245.png"
              alt="third img"
              className="w-30 absolute top-92 left-44"
            />
            <div className="bg-white absolute w-28 h-32 rounded-2xl text-center pt-22 left-79 top-84 shadow-2xl border-r border-gray-200">
              Gift Cards
            </div>
            {/* fourth img */}
            <img
              src="https://b.zmtcdn.com/data/o2_assets/867f86a10503998e437963bb37c451591742455764.png"
              alt="fourth img"
              className="w-30 absolute top-85 left-80"
            />

            <motion.img
              src="https://b.zmtcdn.com/data/o2_assets/3f7e2757e62fd22592b879bd56b666011742294630.png"
              alt="phone logo"
              className="w-80 absolute shadow-2xl bottom-0 top-45"
              initial={{ y: 200, opacity: 0 }} // neeche se start
              whileInView={{ y: 0, opacity: 1 }} // scroll pe upar aaye
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: true }}
            />
            <div className="bg-white w-28 h-32 rounded-2xl text-center pt-22 absolute right-83 top-55 shadow-2xl">
              Gourmet
            </div>
            {/* right img */}
            <img
              src="https://b.zmtcdn.com/data/o2_assets/6e27c9acde6045c272a28e6eb275727e1742455789.png"
              alt="right img"
              className="w-30 absolute top-55 right-82 "
            />
            <div className="bg-white w-28 h-32 rounded-2xl text-center pt-22 absolute right-48 top-45 shadow-2xl">
              Offers
            </div>
            {/* right img */}
            <img
              src="https://b.zmtcdn.com/data/o2_assets/813952c961fd13588cb71867d84ea7dc1742455815.png"
              alt="right img"
              className="w-30 absolute top-45 right-47"
            />
            <div className="bg-white w-28 h-32 rounded-2xl text-center pt-22 absolute right-75 top-91 shadow-2xl">
              Food on Train
            </div>
            {/* right img */}
            <img
              src="https://b.zmtcdn.com/data/o2_assets/06d090307e02772693ac06123b53459b1742455939.png"
              alt="right img"
              className="w-28 absolute top-90 right-75"
            />
            <div className="bg-white w-28 h-32 rounded-2xl text-center pt-22 absolute right-40 top-81 shadow-2xl">
              Collections
            </div>
            <img
              src="https://b.zmtcdn.com/data/o2_assets/5e973dd10c387878009c66d625ae541a1746550690.png"
              alt="right img"
              className="w-30 absolute top-82 right-38"
            />
            <div className="bg-white w-35 h-40 rounded-2xl text-center pt-25 absolute top-80 shadow-2xl border-r border-gray-100">
              Schedule your order
            </div>
            <img
              src="https://b.zmtcdn.com/data/o2_assets/cc1caf220c91be38dd94cce12b416fcd1746550226.png"
              alt="phone logo img"
              className="w-30 absolute top-85"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Feature;
