export default function Intro() {
  return (

    <>
    <section className="bg-[url('src/assets/introimage.avif')] bg-cover bg-no-repeat bg-center h-[500px] rounded-md bg-black/20">

      <div className="pt-12">
        <div className="flex flex-col items-center justify-center text-center bg-black/40 backdrop-blur-md w-[1000px] h-[400px] rounded-lg mx-auto">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-wide">
        THE FOOD<span className="text-yellow-600">THEORY</span>
      </h1>

      {/* Subtitle */}
      <p className="text-lg md:text-xl text-yellow-600 mt-2 font-medium tracking-wide">
        Gourmet Dining Experience
      </p>

      {/* Divider */}
      <div className="w-24 border-t-4 border-yellow-600 my-4 rounded-full"></div>

      {/* Description */}
      <p className="text-white max-w-2xl text-base md:text-lg leading-relaxed">
        Welcome to <span className="font-semibold text-yellow-600">THE FOOD THEORY</span> — your cozy destination 
        for gourmet dining. Discover handcrafted meals and timeless flavors 
        made fresh with love and care.
      </p>
    </div>
      </div>
    </section>
    </>
  );
}
