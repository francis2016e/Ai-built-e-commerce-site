import React from 'react'
import fruit from '../assets/fruit.jfif'


const Hero = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        id="home"
        className="relative bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-20 px-4 bg-cover bg-center"
        style={{ backgroundImage: `url(${fruit})` }} // ✅ fixed syntax here
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Fresh & Organic Food Delivered to Your Door
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-emerald-50 leading-relaxed">
              Discover premium quality foods and beverages from local farms and artisans. Fresh, sustainable, and delicious.
            </p>
            <button
              onClick={() =>
                document
                  .getElementById('products')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
              className="bg-green-600 hover:bg-green-800 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
            >
              Shop Now
            </button>
          </div>
        </div>
      </section>
    </>
  )
}

export default Hero
