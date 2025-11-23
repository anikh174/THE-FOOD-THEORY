export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-24 px-6">
      <div className="max-w-7xl mx-auto space-y-36">

        {/* HERO SECTION */}
        <section className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <h1 className="text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
              THE FOOD<span className="text-orange-600">THEORY</span>
            </h1>
            <p className="text-gray-700 text-xl leading-relaxed">
              FoodCart was created with one purpose — to redefine food accessibility. We believe
              great meals should reach people with speed, freshness, and reliability. What started as
              a simple vision now empowers thousands every day with seamless digital food ordering.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              With carefully curated restaurants, intelligent delivery mapping, and a user-centered
              platform, FoodCart blends technology with taste in the most effortless way possible.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-orange-300 rounded-3xl blur-3xl opacity-25"></div>
            <img
              src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2070&auto=format&fit=crop"
              className="relative rounded-3xl shadow-2xl w-full object-cover h-[380px]"
            />
          </div>
        </section>

        {/* STATS */}
        <section className="grid md:grid-cols-4 gap-10 text-center max-w-6xl mx-auto">
          {[{
            number: "10K+",
            label: "Active Users"
          },{
            number: "150+",
            label: "Restaurant Partners"
          },{
            number: "3M+",
            label: "Orders Delivered"
          },{
            number: "4.9★",
            label: "User Rating"
          }].map((s) => (
            <div className="bg-white p-10 rounded-3xl shadow-md hover:shadow-xl transition-all">
              <h3 className="text-4xl font-bold text-orange-600">{s.number}</h3>
              <p className="text-gray-600 font-medium mt-2">{s.label}</p>
            </div>
          ))}
        </section>

        {/* WHY CHOOSE US */}
        <section className="space-y-12">
          <h2 className="text-5xl font-bold text-gray-900 text-center tracking-tight">
            Why Customers Trust THE FOOD <span className="text-orange-600">THEORY</span>
          </h2>
          <p className="text-gray-700 text-xl text-center max-w-4xl mx-auto">
            Every feature we build follows a single philosophy — *comfort, clarity, and care*.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 max-w-7xl mx-auto">
            {[{
              title: "Precise Live Tracking",
              text: "Our optimized tracking ensures accuracy down to seconds."
            },{
              title: "Verified Restaurants",
              text: "We collaborate with quality-driven, hygiene-certified partners."
            },{
              title: "Smart Recommendations",
              text: "AI tailors your food suggestions based on taste and history."
            },{
              title: "Ultra-Secure Payments",
              text: "End-to-end encrypted transactions for complete peace of mind."
            }].map((item) => (
              <div className="p-8 bg-white rounded-3xl shadow-md hover:shadow-xl transition-all">
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* VISION SECTION */}
        <section className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute inset-0 bg-orange-300 rounded-3xl blur-3xl opacity-25"></div>
            <img
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=2070&auto=format&fit=crop"
              className="relative rounded-3xl shadow-2xl w-full"
            />
          </div>

          <div className="space-y-8 order-1 lg:order-2">
            <h2 className="text-5xl font-bold text-gray-900 tracking-tight">Our Long-Term Vision</h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              FoodCart aims to become a next-generation smart food ecosystem — connecting kitchens,
              delivery partners, and customers with intuitive technology and human-centered
              experience.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our vision extends beyond delivery. We strive to build sustainability, empower local
              businesses, and create a reliable digital food infrastructure.
            </p>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="max-w-6xl mx-auto space-y-16">
          <h2 className="text-5xl font-bold text-gray-900 text-center">Loved by Our Customers</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[1,2,3].map((t)=>(
              <div className="bg-white p-10 rounded-3xl shadow-md hover:shadow-xl transition-all text-center">
                <p className="text-gray-700 italic mb-6 leading-relaxed">
                  “THE FOOD <span className="text-orange-600">THEORY</span> gives a premium feel every time I order. Fast delivery and amazing service!”
                </p>
                <h4 className="text-lg font-semibold text-gray-900">User {t}</h4>
                <p className="text-sm text-gray-500">Verified Customer</p>
              </div>
            ))}
          </div>
        </section>

        {/* TIMELINE */}
        <section className="max-w-6xl mx-auto space-y-14">
          <h2 className="text-5xl font-bold text-gray-900 text-center">Our Journey</h2>
          <div className="space-y-10">
            {[{
              year:"2021",
              text:"FoodCart was conceptualized to simplify food accessibility."
            },{
              year:"2022",
              text:"Launched officially with 20+ curated restaurants."
            },{
              year:"2023",
              text:"Crossed 1M+ successful orders and introduced premium delivery."
            },{
              year:"2024",
              text:"Integrated AI and smart tracking to enhance user comfort."
            }].map((i)=>(
              <div className="bg-white p-10 rounded-3xl shadow-md hover:shadow-xl transition-all border-l-4 border-orange-500">
                <h3 className="text-3xl font-bold text-gray-900">{i.year}</h3>
                <p className="text-gray-700 mt-2 text-lg">{i.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CEO MESSAGE */}
        <section className="max-w-5xl mx-auto text-center space-y-10">
          <h2 className="text-5xl font-bold text-gray-900">A Message From Our CEO</h2>
          <p className="text-gray-700 text-xl leading-relaxed max-w-3xl mx-auto">
            “THE FOOD <span className="text-orange-600">THEORY</span> is built on passion, trust, and innovation. We are committed to delivering not
            just food — but a refined experience that brings joy, convenience, and connection into
            every home.”
          </p>
          <h3 className="text-2xl font-semibold text-gray-900">— CEO, FoodCart</h3>
        </section>

        {/* APP CTA */}
        <section className="max-w-6xl mx-auto text-center bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-3xl py-24 px-10 shadow-xl">
          <h2 className="text-4xl font-extrabold mb-4 tracking-tight">Experience THE FOOD <span className="text-yellow-500">THEORY</span> on Mobile</h2>
          <p className="text-lg opacity-90 mb-10 leading-relaxed">Faster ordering. Smarter tracking. Exclusive offers — all in the app.</p>
          <div className="flex justify-center gap-6">
            <button className="bg-black px-10 py-4 rounded-2xl text-white font-semibold hover:bg-gray-900 transition-all">Android</button>
            <button className="bg-black px-10 py-4 rounded-2xl text-white font-semibold hover:bg-gray-900 transition-all">iOS</button>
          </div>
        </section>

      </div>
    </div>
  );
}
