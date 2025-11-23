import React from "react";

export default function Menu() {
  return (
    <>
      <section className="bg-[url('src/assets/istockphoto.jpg')] bg-cover bg-no-repeat bg-center bg-black/60 bg-blend-overlay h-[500px]">
        <div className="w-full flex justify-center items-center py-28 bg-[url('/hero.jpg')] bg-cover bg-center">
          <div
            className="
        relative
        px-12 py-16
        rounded-3xl
        backdrop-blur-xl
        bg-black/50
        border-[3px] border-yellow-500/70
        shadow-[0_0_60px_rgba(255,200,0,0.35)]
        animate-goldPulse
      "
          >
            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
            </div>

            {/* Golden top-left accent */}
            <span className="absolute -top-1 left-10 w-32 h-[3px] bg-yellow-400 shadow-[0_0_15px_gold]"></span>
            <span className="absolute -bottom-1 right-10 w-32 h-[3px] bg-yellow-400 shadow-[0_0_15px_gold]"></span>

            <h1 className="text-center text-white text-5xl font-extrabold tracking-wider drop-shadow-lg">
              OUR MENU
            </h1>

            <div className="flex justify-center mt-3">
              <div className="w-24 h-[3px] bg-yellow-400 shadow-[0_0_10px_gold]"></div>
            </div>

            <p className="text-gray-300 text-center text-lg mt-4 tracking-wide">
              Would you like to try a dish?
            </p>
          </div>
        </div>
      </section>

      <section className="p-8">
        <div className="flex flex-col items-center justify-center py-10 bg-white">
          {/* Time Text */}
          <div className="text-center text-yellow-600 italic font-medium text-lg flex items-center">
            <span className="h-[1px] w-10 bg-yellow-500 mr-2"></span>
            Don't miss
            <span className="h-[1px] w-10 bg-yellow-500 ml-2"></span>
          </div>

          {/* Divider */}
          <div className="w-40 border-t border-yellow-500 mt-3 mb-5"></div>

          {/* Main Heading */}
          <h2 className="text-3xl font-bold text-gray-900 tracking-wide">
            TODAYS OFFER
          </h2>

          {/* Bottom Divider */}
          <div className="w-40 border-t border-yellow-500 mt-5"></div>
        </div>

        {/*popular items*/}
        <div className=" space-y-10 px-10">
          <div className="flex gap-30">
          <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/burger/chiken.jpg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Chicken Burger....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Crispy fried chicken, mayo, pickles & onion....</p>
            </div>
          </div>

        
        <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/pizza/p.jpg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">BBQ Pizza....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Grilled chicken, BBQ sauce, onion, and mozzarella....</p>
            </div>
          </div>
        </div>

        <div className="flex gap-30">
          <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/ccake.jpg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Chocolate Cake....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Rich Belgian chocolate....</p>
            </div>
          </div>


        <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/chowmein/thai.jpeg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Thai Chowmein....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Pan roasted haddock fillet wrapped in smoked <br/>French bacon with pea purée and tomato and chive vinaigrette....</p>
            </div>
          </div>
        </div>
        </div>

        <div className="text-center pt-5">
          <button className="font-bold border-b-3 border-yellow-500 rounded-full px-4 py-2 hover:bg-amber-500 hover:cursor-pointer transition hover:scale-105 duration-300">Order Your Favourite Food</button>
        </div>
      </section>

      {/*burger items*/}
      <section className="bg-[url('src/assets/bburger.jpeg')] bg-cover bg-no-repeat bg-center bg-black/60 bg-blend-overlay h-[500px]">
        <div className="w-full flex justify-center items-center py-28 bg-[url('/hero.jpg')] bg-cover bg-center">
          <div
            className="
        relative
        px-12 py-16
        rounded-3xl
        backdrop-blur-xl
        bg-black/50
        border-[3px] border-yellow-500/70
        shadow-[0_0_60px_rgba(255,200,0,0.35)]
        animate-goldPulse
      "
          >
            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
            </div>

            {/* Golden top-left accent */}
            <span className="absolute -top-1 left-10 w-32 h-[3px] bg-yellow-400 shadow-[0_0_15px_gold]"></span>
            <span className="absolute -bottom-1 right-10 w-32 h-[3px] bg-yellow-400 shadow-[0_0_15px_gold]"></span>

            <h1 className="text-center text-white text-5xl font-extrabold tracking-wider drop-shadow-lg">
              Burger
            </h1>

            <div className="flex justify-center mt-3">
              <div className="w-24 h-[3px] bg-yellow-400 shadow-[0_0_10px_gold]"></div>
            </div>

            <p className="text-gray-300 text-center text-lg mt-4 tracking-wide">
              Would you like to try a dish?
            </p>
          </div>
        </div>
      </section>

      <div className=" space-y-10 pt-10">
          <div className="flex gap-30">
          <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/burger/chiken.jpg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Cheese Burger....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Fresh beef patty, cheddar cheese, lettuce, tomato & special sauce....</p>
            </div>
          </div>


        <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/burger/fish.jpg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Chicken Burger....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Crispy fried chicken, mayo, pickles & onion....</p>
            </div>
          </div>
        </div>

        <div className="flex gap-30 ">
          <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/burger/double.jpg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Veggie Burger....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Potato & veggie patty, lettuce, tomato & yogurt sauce....</p>
            </div>
          </div>


        <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/burger/beef.jpeg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Cheese Burger....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Fresh beef patty, cheddar cheese, lettuce, tomato & special sauce....</p>
            </div>
          </div>
        </div>
        </div>

        <div className="text-center pt-5">
          <button className="font-bold border-b-3 border-yellow-500 rounded-full px-4 py-2 hover:bg-amber-500 hover:cursor-pointer transition hover:scale-105 duration-300">Order Your Favourite Food</button>
        </div>

        {/*Pizza items*/}
      <section className="bg-[url('src/assets/bbqpizza.jpg')] bg-cover bg-no-repeat bg-center bg-black/60 bg-blend-overlay h-[500px] mt-8">
        <div className="w-full flex justify-center items-center py-28 bg-[url('/hero.jpg')] bg-cover bg-center">
          <div
            className="
        relative
        px-12 py-16
        rounded-3xl
        backdrop-blur-xl
        bg-black/50
        border-[3px] border-yellow-500/70
        shadow-[0_0_60px_rgba(255,200,0,0.35)]
        animate-goldPulse
      "
          >
            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
            </div>

            {/* Golden top-left accent */}
            <span className="absolute -top-1 left-10 w-32 h-[3px] bg-yellow-400 shadow-[0_0_15px_gold]"></span>
            <span className="absolute -bottom-1 right-10 w-32 h-[3px] bg-yellow-400 shadow-[0_0_15px_gold]"></span>

            <h1 className="text-center text-white text-5xl font-extrabold tracking-wider drop-shadow-lg">
              Pizza
            </h1>

            <div className="flex justify-center mt-3">
              <div className="w-24 h-[3px] bg-yellow-400 shadow-[0_0_10px_gold]"></div>
            </div>

            <p className="text-gray-300 text-center text-lg mt-4 tracking-wide">
              Would you like to try a dish?
            </p>
          </div>
        </div>
      </section>

      <div className=" space-y-10 pt-8 px-10">
          <div className="flex gap-30">
          <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/pizza/veggie.jpg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Margherita Pizza....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Classic tomato sauce, mozzarella cheese, and fresh basil leaves....</p>
            </div>
          </div>


        <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/pizza/p.jpg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">BBQ Pizza....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Grilled chicken, BBQ sauce, onion, and mozzarella....</p>
            </div>
          </div>
        </div>

        <div className="flex gap-30">
          <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/pizza/hawa.jpg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Veggie Delight....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Capsicum, tomato, onion, olives, and mushrooms....</p>
            </div>
          </div>


        <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/pizza/pepperoni.jpeg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Margherita Pizza....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Classic tomato sauce, mozzarella cheese, and fresh basil leaves....</p>
            </div>
          </div>
        </div>
        </div>

        <div className="text-center pt-5">
          <button className="font-bold border-b-3 border-yellow-500 rounded-full px-4 py-2 hover:bg-amber-500 hover:cursor-pointer transition hover:scale-105 duration-300">Order Your Favourite Food</button>
        </div>

      {/*French items*/}
      <section className="bg-[url('src/assets/sfrench.webp')] bg-cover bg-no-repeat bg-center bg-black/60 bg-blend-overlay h-[500px] mt-8">
        <div className="w-full flex justify-center items-center py-28 bg-[url('/hero.jpg')] bg-cover bg-center">
          <div
            className="
        relative
        px-12 py-16
        rounded-3xl
        backdrop-blur-xl
        bg-black/50
        border-[3px] border-yellow-500/70
        shadow-[0_0_60px_rgba(255,200,0,0.35)]
        animate-goldPulse
      "
          >
            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
            </div>

            {/* Golden top-left accent */}
            <span className="absolute -top-1 left-10 w-32 h-[3px] bg-yellow-400 shadow-[0_0_15px_gold]"></span>
            <span className="absolute -bottom-1 right-10 w-32 h-[3px] bg-yellow-400 shadow-[0_0_15px_gold]"></span>

            <h1 className="text-center text-white text-5xl font-extrabold tracking-wider drop-shadow-lg">
              French
            </h1>

            <div className="flex justify-center mt-3">
              <div className="w-24 h-[3px] bg-yellow-400 shadow-[0_0_10px_gold]"></div>
            </div>

            <p className="text-gray-300 text-center text-lg mt-4 tracking-wide">
              Would you like to try a dish?
            </p>
          </div>
        </div>
      </section>

      <div className=" space-y-10 pt-8 px-10">
          <div className="flex gap-30">
          <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/sfrench.webp" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Classic Fries....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Golden fries seasoned with traditional salt....</p>
            </div>
          </div>


        <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/french/a.webp" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Spicy Fries....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Made with hot spices and chili powder....</p>
            </div>
          </div>
        </div>

        <div className="flex gap-30">
          <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/french/spicy.webp" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Sweet Potato Fries....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Healthy and delicious sweet potato fries....</p>
            </div>
          </div>


        <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/french/sweet.jpeg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Classic Fries....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Pan roasted haddock fillet wrapped in smoked French bacon with....</p>
            </div>
          </div>
        </div>
        </div>

        <div className="text-center pt-5">
          <button className="font-bold border-b-3 border-yellow-500 rounded-full px-4 py-2 hover:bg-amber-500 hover:cursor-pointer transition hover:scale-105 duration-300">Order Your Favourite Food</button>
        </div>

      {/*chowmein items*/}
      <section className="bg-[url('src/assets/chowmein.jpeg')] bg-cover bg-no-repeat bg-center bg-black/60 bg-blend-overlay h-[500px] mt-8">
        <div className="w-full flex justify-center items-center py-28 bg-[url('/hero.jpg')] bg-cover bg-center">
          <div
            className="
        relative
        px-12 py-16
        rounded-3xl
        backdrop-blur-xl
        bg-black/50
        border-[3px] border-yellow-500/70
        shadow-[0_0_60px_rgba(255,200,0,0.35)]
        animate-goldPulse
      "
          >
            {/* Floating particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="particle"></div>
              <div className="particle"></div>
              <div className="particle"></div>
            </div>

            {/* Golden top-left accent */}
            <span className="absolute -top-1 left-10 w-32 h-[3px] bg-yellow-400 shadow-[0_0_15px_gold]"></span>
            <span className="absolute -bottom-1 right-10 w-32 h-[3px] bg-yellow-400 shadow-[0_0_15px_gold]"></span>

            <h1 className="text-center text-white text-5xl font-extrabold tracking-wider drop-shadow-lg">
              Chowmein
            </h1>

            <div className="flex justify-center mt-3">
              <div className="w-24 h-[3px] bg-yellow-400 shadow-[0_0_10px_gold]"></div>
            </div>

            <p className="text-gray-300 text-center text-lg mt-4 tracking-wide">
              Would you like to try a dish?
            </p>
          </div>
        </div>
      </section>

      <div className=" space-y-10 pt-8 px-10">
          <div className="flex gap-30">
          <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/chowmein/egg.jpg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Veg Chow Mein....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Healthy chow mein made with fresh vegetables....</p>
            </div>
          </div>


        <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/chowmein/chicken.jpeg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Prawn Chow Mein....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Special chow mein with tasty prawns....</p>
            </div>
          </div>
        </div>

        <div className="flex gap-30">
          <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/chowmein/prawn.jpeg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Thai Chow Mein....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Super spicy chow mein in Thai style....</p>
            </div>
          </div>


        <div className="flex items-center gap-5 border border-yellow-200 shadow-1xl shadow-yellow-200 w-[700px] h-[200px] p-5 rounded-md hover:scale-105 duration-300 hover:bg-yellow-50 hover:shadow-1xl hover:shadow-gray-100 ">
            <div>
              <img src="src/assets/chowmein/thai.jpeg" alt="" className="h-40 w-40 rounded-r-full rounded-b-full border border-2xl border-yellow-200 p-1 bg-yellow-100"/>
            </div>

            <div>
              <div className="flex gap-55 space-y-5">
                <h1 className="text-2xl">Veg Chow Mein....</h1>
                <p className="text-2xl">$2</p>
              </div>
              <p>Healthy chow mein made with fresh vegetables....</p>
            </div>
          </div>
        </div>
        </div>

        <div className="text-center pt-5 mb-8">
          <button className="font-bold border-b-3 border-yellow-500 rounded-full px-4 py-2 hover:bg-amber-500 hover:cursor-pointer transition hover:scale-105 duration-300">Order Your Favourite Food</button>
        </div>
    </>
  );
}
