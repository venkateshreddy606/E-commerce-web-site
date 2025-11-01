import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { Navbar } from './components/Navbar/Navbar';
import Shop from './pages/Shop';
import ShopCategory from './pages/ShopCategory';
import Product from './pages/Product';       
import Cart from './pages/Cart';             
import LoginSignup from './pages/LoginSignup'; 
import Footer from './components/Footer/Footer'
import banner_men from './components/assets/Assets/banner_mens.png'
import banner_women from './components/assets/Assets/banner_women.png'
import banner_kids from './components/assets/Assets/banner_kids.png'
import ShopContextProvider from './context/ShopContext';




function App() {
  
    
  return (
    <div>
      <ShopContextProvider>
        
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop />} />
          <Route path='/mens' element={<ShopCategory banner={banner_men} category="men" />} />
          <Route path='/womens' element={<ShopCategory banner={banner_women} category="women" />} />
          <Route path='/kids' element={<ShopCategory banner={banner_kids} category="kid" />} />
          
        
          <Route path='/product' element={<Product />}>
            <Route path=':productId' element={<Product />} />
          </Route>
          

          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<LoginSignup />} />
        </Routes>
        <Footer/>
      </BrowserRouter>
      </ShopContextProvider>
    </div>
          
  );
}

export default App;
