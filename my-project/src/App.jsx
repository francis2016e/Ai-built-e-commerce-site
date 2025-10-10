import "./App.css";
import { useState } from 'react';
import { ShoppingCart, Plus, Minus, X, Search, Menu, ChefHat } from 'lucide-react';
import Navbar from './components/Navbar';

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const products = [
    {
      id: 1,
      name: 'Organic Avocados',
      category: 'Fresh Produce',
      price: 4.99,
      image: 'https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Fresh, ripe avocados perfect for toast or salads'
    },
    {
      id: 2,
      name: 'Artisan Sourdough',
      category: 'Bakery',
      price: 6.50,
      image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Handcrafted sourdough with crispy crust'
    },
    {
      id: 3,
      name: 'Cold Brew Coffee',
      category: 'Beverages',
      price: 5.99,
      image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Smooth and rich cold brew concentrate'
    },
    {
      id: 4,
      name: 'Premium Olive Oil',
      category: 'Pantry',
      price: 12.99,
      image: 'https://images.pexels.com/photos/33783/olive-oil-salad-dressing-cooking-olive.jpg?auto=compress&cs=tinysrgb&w=400',
      description: 'Extra virgin olive oil from Mediterranean groves'
    },
    {
      id: 5,
      name: 'Fresh Orange Juice',
      category: 'Beverages',
      price: 4.50,
      image: 'https://images.pexels.com/photos/1437318/pexels-photo-1437318.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Freshly squeezed orange juice, no added sugar'
    },
    {
      id: 6,
      name: 'Gourmet Cheese Box',
      category: 'Dairy',
      price: 18.99,
      image: 'https://images.pexels.com/photos/821365/pexels-photo-821365.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Selection of fine artisan cheeses'
    },
    {
      id: 7,
      name: 'Wild Honey',
      category: 'Pantry',
      price: 9.99,
      image: 'https://images.pexels.com/photos/220777/pexels-photo-220777.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Pure raw honey from wildflower meadows'
    },
    {
      id: 8,
      name: 'Kombucha Pack',
      category: 'Beverages',
      price: 14.99,
      image: 'https://images.pexels.com/photos/1638280/pexels-photo-1638280.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Variety pack of probiotic kombucha'
    },
    {
      id: 9,
      name: 'Fresh Salmon Fillet',
      category: 'Seafood',
      price: 22.99,
      image: 'https://images.pexels.com/photos/1683545/pexels-photo-1683545.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Wild-caught fresh salmon, perfect for grilling'
    },
    {
      id: 10,
      name: 'Heirloom Tomatoes',
      category: 'Fresh Produce',
      price: 5.99,
      image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Colorful heirloom tomatoes bursting with flavor'
    },
    {
      id: 11,
      name: 'Matcha Green Tea',
      category: 'Beverages',
      price: 16.99,
      image: 'https://images.pexels.com/photos/4021982/pexels-photo-4021982.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Premium ceremonial grade matcha powder'
    },
    {
      id: 12,
      name: 'Dark Chocolate Bar',
      category: 'Snacks',
      price: 7.50,
      image: 'https://images.pexels.com/photos/918327/pexels-photo-918327.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: '85% cacao dark chocolate, ethically sourced'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Fresh & Organic Food Delivered to Your Door
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-emerald-50 leading-relaxed">
              Discover premium quality foods and beverages from local farms and artisans. Fresh, sustainable, and delicious.
            </p>
            <button
              onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
            >
              Shop Now
            </button>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-800 mb-4">Our Products</h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Carefully curated selection of the finest foods and beverages
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map(product => (
              <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-emerald-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{product.name}</h3>
                  <p className="text-slate-600 text-sm mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-emerald-600">${product.price.toFixed(2)}</span>
                    <button
                      onClick={() => addToCart(product)}
                      className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition-colors flex items-center space-x-2 shadow hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-800 mb-6">Get in Touch</h2>
          <p className="text-lg text-slate-600 mb-8">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent"
              />
            </div>
            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent mb-6"
            />
            <button className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200">
              Send Message
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-800 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <ChefHat className="w-6 h-6 text-emerald-400" />
                <span className="text-xl font-bold">FreshMarket</span>
              </div>
              <p className="text-slate-400">
                Fresh, organic food delivered to your door with care and quality.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <a href="#home" className="block text-slate-400 hover:text-emerald-400 transition-colors">Home</a>
                <a href="#products" className="block text-slate-400 hover:text-emerald-400 transition-colors">Products</a>
                <a href="#about" className="block text-slate-400 hover:text-emerald-400 transition-colors">About</a>
                <a href="#contact" className="block text-slate-400 hover:text-emerald-400 transition-colors">Contact</a>
              </div>
            </div>
            <div>
              <h3 className="font-bold mb-4">Categories</h3>
              <div className="space-y-2">
                <p className="text-slate-400">Fresh Produce</p>
                <p className="text-slate-400">Beverages</p>
                <p className="text-slate-400">Bakery</p>
                <p className="text-slate-400">Pantry</p>
              </div>
            </div>
            <div>
              <h3 className="font-bold mb-4">Contact Info</h3>
              <div className="space-y-2 text-slate-400">
                <p>Email: hello@freshmarket.com</p>
                <p>Phone: (555) 123-4567</p>
                <p>Address: 123 Market St, City</p>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
            <p>&copy; 2025 FreshMarket. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
