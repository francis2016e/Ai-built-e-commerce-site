import { createContext, useContext, useState, useEffect } from "react";
export const AppContext = createContext();
import { toast } from "react-toastify";




export const AppContextProvider = ({children}) => {
  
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
    }]

  
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [isseller, setIsSeller] = useState(false);
  const [admin, setIsAdmin] = useState(false);

  

  const addToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
         toast.success(`${product.name} added to cart`, {
      theme: "colored",
    });
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
       
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, change) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId
          ? { ...item, quantity: Math.max(0, item.quantity + change) }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  //setting user login state

useEffect(() => {
  const storedUser = localStorage.getItem("user");
  if (storedUser) {
    setUser(JSON.parse(storedUser));
  }
}, []);

  


  // On successful login
const login = (userData) => {
  setUser(userData);
  localStorage.setItem("user", JSON.stringify(userData));
  
};

  


// const logout = () => {
//   setUser(null);
//   localStorage.removeItem("user");
//   navigate('/')
// };

    const value= {cartTotal, cartItemCount, removeFromCart,updateQuantity, isCartOpen, isMobileMenuOpen, products, setIsCartOpen, setCart,  setIsMobileMenuOpen, addToCart, user, login,  showUserLogin, setShowUserLogin, cart, setUser, searchTerm, setSearchTerm, isseller, setIsSeller, admin, setIsAdmin};
  return (
   
    <AppContext.Provider value = {value}>
          {children}
  </AppContext.Provider>
  )
}

 export const useAppContext = ()=>{
  return useContext(AppContext)
}