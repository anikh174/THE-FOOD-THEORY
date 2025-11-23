
export default function Contact() {
  return (
    <>
      <div className="bg-yellow-500 p-5">

        <div className="flex flex-col items-center justify-center py-5 ">

        {/* Main Heading */}
        <h2 className="text-3xl font-bold text-gray-900 tracking-wide">
          CONTACT US
        </h2>

        {/* Bottom Divider */}
        <div className="w-40 border-t border-yellow-500 mt-5"></div>
      </div>

    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* LEFT FORM */}
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold text-[#d35400] mb-6">
            Send Us a Message
          </h2>

          <div className="flex flex-col gap-4">

            <div>
              <label className="text-gray-700">Name</label>
              <input 
                type="text"
                placeholder="type your name"
                className="w-full mt-1 px-4 py-3 border rounded-xl focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="text-gray-700">Email</label>
              <input 
                type="email"
                placeholder="your@email.com"
                className="w-full mt-1 px-4 py-3 border rounded-xl focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="text-gray-700">Phone</label>
              <input 
                type="text"
                placeholder="+880 XXXX-XXXXXXX"
                className="w-full mt-1 px-4 py-3 border rounded-xl focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="text-gray-700">Message</label>
              <textarea 
                placeholder="type something..."
                rows="4"
                className="w-full mt-1 px-4 py-3 border rounded-xl focus:outline-none focus:border-orange-500 resize"
              />
            </div>

            <button className="mt-3 bg-orange-500 text-white py-3 rounded-xl hover:bg-orange-600 transition flex items-center justify-center gap-2 ">
              <span>Send Message</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10l9-6 9 6-9 6-9-6z" />
              </svg>
            </button>

          </div>
        </div>

        {/* RIGHT INFO CARDS */}
        <div className="flex flex-col gap-6">

          {/* LOCATION */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              📍 Our Location
            </h3>
            <p className="text-gray-600 mt-2">
              Notun Bazar <br />
              Bhola, Barisal <br />
              Bangladesh
            </p>
          </div>

          {/* PHONE */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              📞 Phone
            </h3>
            <p className="text-gray-600 mt-2">
              +880 1XXX-XXXXXX <br />
              +880 1XXX-XXXXXX
            </p>
          </div>

          {/* EMAIL */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              ✉ Email
            </h3>
            <p className="text-gray-600 mt-2">
              info@amberbistronest.com <br />
              support@amberbistronest.com
            </p>
          </div>

          {/* HOURS */}
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
              🕒 Opening Hours
            </h3>
            <p className="text-gray-600 mt-2">
              Sun - Thu: 10:00 AM - 11:00 PM <br />
              Fri - Sat: 10:00 AM - 12:00 AM
            </p>
          </div>

        </div>

      </div>
      </div>
      
    </>
  )
}



      