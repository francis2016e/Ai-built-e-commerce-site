import React from 'react'

const About = () => {
  return (
   <>
   {/* About Section */}
      <section id="about" className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-800 mb-6">About FreshMarket</h2>
              <p className="text-lg text-slate-600 mb-4 leading-relaxed">
                We're passionate about bringing you the freshest, highest-quality food and beverages. Our mission is to connect you with local farmers and artisans who share our commitment to sustainability and excellence.
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                Every product is carefully selected to ensure you get the best taste and nutritional value. From farm to table, we guarantee freshness and quality in every delivery.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Fresh vegetables"
                className="rounded-lg shadow-md w-full h-48 object-cover"
              />
              <img
                src="https://images.pexels.com/photos/264537/pexels-photo-264537.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Market scene"
                className="rounded-lg shadow-md w-full h-48 object-cover mt-8"
              />
            </div>
          </div>
        </div>
      </section>

   </>
  )
}

export default About