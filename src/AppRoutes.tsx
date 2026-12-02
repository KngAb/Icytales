import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Team from './pages/Team';
import Blog from './pages/Blog';
import Faq from './pages/Faq';
import Review from './pages/Review';
import ShopLayout from './pages/ShopLayout';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import React from 'react'
import NotFound from './pages/NotFound';
import Checkout from './pages/Checkout';
import SingleBlog from './pages/SingleBlog';
import Login from "./pages/Login";
import Signup from "./pages/Signup";
const AppRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/team' element={<Team />} />
      <Route path='/blog' element={<Blog />} />
      <Route path='/faq' element={<Faq />} />
      <Route path='/review' element={<Review />} />
      <Route path='/layout' element={<ShopLayout />} />
      <Route path='/shop/:productId' element={<ProductDetails />} />
      <Route path='/cart' element={<Cart />} />
      <Route path='/policy' element={<PrivacyPolicy />} />
      <Route path='/conditions' element={<Terms />} />
      <Route path='/cart/checkout' element={<Checkout />} />
      <Route path='*' element={<NotFound />} />
      <Route path="/blog/:id" element={<SingleBlog />} />
      <Route path="/login" element={<Login />} />
<Route path="/signup" element={<Signup />} />
    </Routes>
  )
}

export default AppRoutes