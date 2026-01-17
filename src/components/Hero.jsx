import React from "react";
import { Link } from "react-router-dom";
import {ChevronDoubleDownIcon} from "@heroicons/react/20/solid";


const Hero = () => {
  return (
    <div className="relative w-full bg-black min-h-[110vh] flex">
      <video
        autoPlay
        playsInline
        loop
        muted
        className="absolute w-full h-full object-cover z-10"
      >
        <source src="/zomato.mp4" type="video/mp4" />
      </video>

      <div className="absolute mt-26 top-1/2 right-1/2 translate-x-[50%] -translate-y-[50%]
       z-20 text-white text-center flex items-center justify-center flex-col gap-5">
        <img
          src="https://b.zmtcdn.com/web_assets/8313a97515fcb0447d2d77c276532a511583262271.png"
          alt="logo"
          className="w-55"
        />
        <h1 className="text-5xl font-bold">
          India’s #1 <br /> food delivery app
        </h1>
        <h2 className="text-2xl font-semibold w-2/3">
          Experience fast & easy online ordering on the Zomato app
        </h2>
        <div className="flex gap-5 mb-10">
          <Link
            className="w-55 h-17"
            to="https://play.google.com/store/apps/dev?id=7812834815367511165&hl=en_IN&pli=1&source_caller=ui&shortlink=iwz6g6kg&c=zomato_web_hp_android&pid=zomato_web_hp_android&deep_link_value=zomato%3A%2F%2Fhome&af_xp=social&af_force_deeplink=true"
            target="_blank"
          >
            <img
              src="https://b.zmtcdn.com/data/o2_assets/aad864bd17860b27634fe621001c32db1739350431.png"
              alt=""
              className="w-full h-full hover:scale-110 transition-all ease-in-out duration-400"
            />
          </Link>
          <Link
            className="w-55 h-17"
            to="https://play.google.com/store/apps/dev?id=7812834815367511165&hl=en_IN&pli=1&source_caller=ui&shortlink=iwz6g6kg&c=zomato_web_hp_android&pid=zomato_web_hp_android&deep_link_value=zomato%3A%2F%2Fhome&af_xp=social&af_force_deeplink=true"
            target="_blank"
          >
            <img
              src="https://b.zmtcdn.com/data/o2_assets/df6464de32f4a09262cee301f65aaa661739351256.png"
              alt=""
              className="hover:scale-110 h-full w-full transition-all ease-in-out duration-400"
            />
          </Link>
        </div>

        {/* Scroll Down  */}

        <span className="font-semibold text-2xl animate-bounce flex items-end gap-1 justify-center -mt-8"> Scroll Down  <ChevronDoubleDownIcon className="w-5 h-5"/></span>
      </div>
    </div>
  );
};

export default Hero;