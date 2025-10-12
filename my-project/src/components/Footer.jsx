import React from 'react'
import { ChefHat } from 'lucide-react'

const Footer = () => {
  return (
    <>
      {/* Footer */}
      <footer className="bg-slate-800 text-white py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
          {/* Footer Content Grid */}
          <div className="grid md:grid-cols-3 gap-8 w-full">
            
            {/* Brand Section */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <ChefHat className="w-6 h-6 text-emerald-400" />
                <span className="text-xl font-bold">FreshMarket</span>
              </div>
              <p className="text-slate-400">
                Fresh, organic food delivered to your door with care and quality.
              </p>
            </div>

            {/* Categories Section */}
            <div>
              <h3 className="font-bold mb-4">Categories</h3>
              <ul className="space-y-2 text-slate-400">
                <li>Fresh Produce</li>
                <li>Beverages</li>
                <li>Bakery</li>
                <li>Pantry</li>
              </ul>
            </div>

            {/* Contact Info Section */}
            <div>
              <h3 className="font-bold mb-4">Contact Info</h3>
              <ul className="space-y-2 text-slate-400">
                <li>Email: ememichael2020@gmail.com</li>
                <li>Phone: 08163440860</li>
                <li>Address: 123 Market St, City</li>
              </ul>
            </div>
          </div>

          
        </div>
        {/* Bottom Line */}
          <div className="border-t border-slate-700 pt-2 text-center text-slate-400 w-full">
            <p>&copy; 2025 FreshMarket. All rights reserved.</p>
          </div>
      </footer>
    </>
  )
}

export default Footer
