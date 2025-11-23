import React from "react";

export default function Banner() {
  return (
    <>
      <section className="bg-[url('src/assets/IMGf.jpeg')] bg-cover bg-no-repeat bg-center bg-black/60 bg-blend-overlay">
        <div className="flex gap-5 justify-between px-20">
          <div>
            <div className="pt-32 space-y-12">
              <h1 className="text-white font-bold text-5xl">Delicious Food</h1>
              <h1 className="text-yellow-600 font-bold text-4xl">
                Extraordinary Taste
              </h1>

              <p className="text-white text-2xl">
                Experience culinary excellence with our handcrafted dishes,{" "}
                <br /> made from the finest ingredients by our expert chefs.
              </p>
            </div>
            <div className="space-x-10 pt-10">
              <button
                className="border bg-yellow-600 text-white text-1xl rounded-md px-5 py-2 rounded-xl text-white border border-white/30  backdrop-blur-md 
               transition-all duration-300
               hover:bg-white/20 hover:brightness-110 hover:opacity-90 hover:scale-105"
              >
                Explore Menu
              </button>
              <button
                className="border border-yellow-500 text-white text-1xl px-5 py-2 rounded-lg font-semibold 
               transition-all duration-300
               hover:opacity-90 hover:scale-105"
              >
                Book A Table
              </button>
            </div>
          </div>

          <div className="pt-28">
            <img
              src="src/assets/Feasting.webp"
              alt=""
              className="h-[400px] w-[400px] border-2 border-amber-100  rounded-full "
            />
          </div>
        </div>

        <div className="flex justify-center space-x-20 pt-10">
          <div className="bg-black/40 backdrop-blur-md text-white h-30 w-52 rounded-md text-sm p-5">
            <div className="flex justify-center">
              <img src="src/assets/schedule.png" alt="" />
            </div>
            <h1 className="text-lg">Opening Hours</h1>
            <h1>Mon - Sun: 10AM - 11PM</h1>
          </div>

          <div className="bg-black/40 backdrop-blur-md text-white h-30 w-52 rounded-md text-sm p-5">
            <div className="flex justify-center">
              <img src="src/assets/location.png" alt="" />
            </div>
            <h1 className="text-lg">Location</h1>
            <h1>Notun Bazar, Bhola-Sadar</h1>
          </div>

          <div className="bg-black/40 backdrop-blur-md text-white h-30 w-52 rounded-md text-sm p-5">
            <div className="flex justify-center">
              <img src="src/assets/meal.png" alt="" />
            </div>
            <h1 className="text-lg">Cuisine</h1>
            <h1>International & Local</h1>
          </div>
        </div>
      </section>
    </>
  );
}
