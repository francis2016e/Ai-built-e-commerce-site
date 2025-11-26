import "./App.css";
import {createBrowserRouter, RouterProvider, Route, createRoutesFromElements} from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import ProductsPage from './pages/ProductsPage';
import AboutPage from "./pages/AboutPage";
import AdminDashBoardPage from "./pages/AdminPage";
import ClientDashBoardPage from "./pages/ClientDashBoardPage";
import AddProducts from "./components/AddProducts";
import SellerPage from "./pages/SellerPage"




function App() {
 
  const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<MainLayout/>}>
      <Route index element={<HomePage/>}/>
      <Route path="contact" element={<ContactPage/>}/>
      <Route path="products" element={<ProductsPage/>}/>
      <Route path="about" element={<AboutPage/>}/>
      <Route path="admin-dashboard" element={<AdminDashBoardPage/>}/>
      <Route path="client-dashboard" element={<ClientDashBoardPage/>}/>
      <Route path="admin/addproducts" element={<AddProducts/>}/>
      
      <Route path="seller" element={<SellerPage />} />  
   
    </Route>
  )
)


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <RouterProvider router={router}/>
    </div>
  );
}

export default App;
