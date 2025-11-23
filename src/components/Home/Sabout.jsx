import React from "react";

export default function Sabout() {
  return (
    <>
      <section className="bg-[url('src/assets/pexels.webp')] bg-cover bg-no-repeat bg-center bg-black/60 bg-blend-overlay mt-16 text-white ">
        <div className="flex justify-between gap-10 py-20 px-24">
          <div>
            <div className="flex text-white gap-2 border rounded-full bg-black/30 py-2 px-3 w-52">
              <img src="src/assets/calendericon.png" alt="" />
              <h1>17-NOVEMBER-2025</h1>
            </div>

            <h1 className="text-4xl font-bold pt-5 pl-0">WHERE CAN I GET SOME?</h1>

            <p className="pt-5">
              Discover the story behind our featured dish — carefully crafted <br />
              with handpicked ingredients and timeless flavors. Taste the
              difference that <br /> passion makes in every bite.
            </p>

            <div className="flex justify-center pt-12">
              <button className="px-4 py-2 border border-yellow-500 text-yellow-500 rounded-lg hover:bg-yellow-500 hover:text-black transition">
                View More Menu{" "}
              </button>
            </div>
          </div>

          <div>
            <img
              src="src/assets/Feasting.webp"
              alt=""
              className="h-[400px] w-[600px] border-2 border-amber-100  rounded-full transition-all duration-200 hover:scale-105 hover:shadow-full active:scale-110 active:shadow-lg shadow-yellow-600"
            />
          </div>
        </div>
      </section>
    </>
  );
}
