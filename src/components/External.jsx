import React from "react";
import { motion } from "framer-motion";

function External() {
  return (
    <div className="w-full min-h-[280vh] bg-white relative ">
      <div className="flex flex-col items-center justify-center relative">
        <p className="font-bold text-5xl absolute top-25 text-center">
          Eternal
        </p>
      </div>
      <div className="flex flex-col items-center">
        <p className=" text-4xl font-semibold text-gray-400 absolute top-45 text-center">
          POWERING INDIA’S <br />
          CHANGING LIFESTYLES
        </p>
      </div>
        {/* first zomato */}
      <div className="flex flex-col items-center justify-center relative">
        <div
          className="bg-gradient-to-b from-red-200 to-pink-100 w-60 h-92 top-85 absolute pt-60 text-gray-400
         hover:scale-110 transition- ease-in-out duration-500 rounded-2xl text-center left-15"
        >
          Get the app now to start <br />
          odering your favorite <br /> dishes!
          <p className="absolute font-bold text-2xl top-50 left-20 text-black">
            Zomato
          </p>
          <div className="pt-4 text-black"> Check it out </div>
          <img
            src="https://b.zmtcdn.com/data/o2_assets/d1eee2be61cf47e2332cb7c49475c0981739777714.png"
            alt="zomato logo"
            className="w-35 absolute top-8 left-13 rounded-2xl"
          />
        </div>
      </div>
       
       {/* second blinkit */}
      <div className="flex flex-col items-center justify-center relative">
        <div
          className="bg-gradient-to-b from-yellow-200 to-yellow-100 w-60 h-92 top-85 absolute pt-60 text-gray-400
         hover:scale-110 transition- ease-in-out duration-500 rounded-2xl text-center left-91"
        >
          choose from 10,000+ <br />
          products & get them <br /> deliverd in minutes 
          <p className="absolute font-bold text-2xl top-50 left-20 text-black">
            blinkit
          </p>
          <div className="pt-4 text-black"> Check it out </div>
          <img
            src="https://b.zmtcdn.com/data/o2_assets/071cb96db84f20eea3a39804e113bdee1739777655.png"
            alt="blinkit logo"
            className="w-35 absolute top-8 left-13 rounded-2xl"
          />
        </div>
      </div>
       
       {/* third district */}
       <div className="flex flex-col items-center justify-center relative">
        <div
          className="bg-gradient-to-b from-purple-200 to-purple-100 w-60 h-92 top-85 absolute pt-60 text-gray-400
         hover:scale-110 transition- ease-in-out duration-500 rounded-2xl text-center left-168"
        >
          the best of events, <br />
          movies, dining, and <br /> everythig you love!
          <p className="absolute font-bold text-2xl top-50 left-20 text-black">
              district
          </p>
          <div className="pt-4 text-black"> Check it out </div>
          <img
            src="https://b.zmtcdn.com/data/o2_assets/38bf2d77d9391b8b1866e3ae2b5fe19a1739777683.png"
            alt="district logo"
            className="w-35 absolute top-8 left-13 rounded-2xl"
          />
        </div>
      </div>
        
        {/* fourth hyperpure */}
      <div className="flex flex-col items-center justify-center relative">
        <div
          className="bg-gradient-to-b from-red-200 to-pink-100 w-60 h-92 top-85 absolute pt-60 text-gray-400
         hover:scale-110 transition- ease-in-out duration-500 rounded-2xl text-center left-245"
        >
          offering complete supply <br />
          chain solution for your <br /> restaurant
          <p className="absolute font-bold text-2xl top-50 left-15 text-black">
            hypurpure
          </p>
          <div className="pt-4 text-black"> Check it out </div>
          <img
            src="https://b.zmtcdn.com/data/o2_assets/9207cd0fc68c4ac55cfd3bfa00c02a351739777699.png"
            alt="hyperpure logo"
            className="w-35 absolute top-8 left-13 rounded-2xl"
          />
        </div>
      </div>

      <div className="flex flex-col relative bg-gradient-to-t from-pink-200 to-pink-100 w-285 h-140 top-235  rounded-4xl left-17 border-2 border-pink-300">
        <p className="text-4xl font-extrabold absolute top-45 left-20">Download the app now!</p>
        <p className="font-semibold text-gray-500 text-2xl top-59 left-20 absolute">Experience seamless online ordering <br />  only on the Zomato app</p>
        <img src="https://b.zmtcdn.com/data/o2_assets/aad864bd17860b27634fe621001c32db1739350431.png" alt="play store logo"  
        className="w-45 absolute bottom-31 left-20"/>
        <img src="https://b.zmtcdn.com/data/o2_assets/df6464de32f4a09262cee301f65aaa661739351256.png" alt="app store logo" 
        className="w-42 absolute bottom-31 left-69"/>
          
        <div className="">
        <p className="font-semibold text-gray-500 right-47 text-2xl text-center top-48 z-1 absolute">Scan the QR code to <br />download the app</p>

        <motion.img src="https://b.zmtcdn.com/data/o2_assets/3f7e2757e62fd22592b879bd56b666011742294630.png" alt="phone logo" 
        className="w-110 absolute right-20 bottom-0 " />
        

        <img src="https://b.zmtcdn.com/data/o2_assets/98cc4eba0a6f59e728e5223a70fd39551742471514.png" alt="Scan logo" 
        className="w-55 absolute bottom-12 right-47"/>
        </div>
      </div>
    </div>
  );
}

export default External;
