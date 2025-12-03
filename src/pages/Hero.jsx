import React from 'react'

function Hero() {
  return (
   <>
    {/* HERO SECTION */}
      <section className="bg-gradient from-blue-50 to-indigo-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Transform Your Business with Innovation
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl">
                We help businesses grow and scale with cutting-edge solutions tailored to your unique needs. Start your journey to success today.
              </p>
              <a href="#" className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition shadow-lg">
                Get Started
              </a>
            </div>
            
            <div className="flex-1">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop" alt="Team collaboration" className="rounded-lg shadow-2xl w-full" />
            </div>
          </div>
        </div>
      </section>
   </>
  )
}

export default Hero
