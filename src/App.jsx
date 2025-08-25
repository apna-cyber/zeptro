import React, { useEffect, useState } from 'react'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import axios from 'axios'
import Footer from './components/Footer'
import SingleProduct from './pages/SingleProduct'
import CategoryProduct from './pages/CategoryProduct'

import ProtectedRoute from './components/ProtectedRoute'


const App = () => {
  const[location,setLocation] =useState()
  const [openDropdown, setOpenDropdown] = useState(false);
  

  const getLocation =async()=>{
    navigator.geolocation.getCurrentPosition(async pos=>{
      const{latitude, longitude} =pos.coords
      console.log(latitude ,longitude);

      const url=`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;
      try {
        const location =await axios.get(url);
        //console.log( location);
        const exactLocation =location.data.address 
        //console.log(exactLocation);
        setLocation(exactLocation);
        setOpenDropdown(false) ; //dropdown m exact location aane ke baad apne aap dropdown band hone ke liye

      } catch (error) {
        console.log(error)
      }
     
      
    })
  }

  useEffect(()=>{
    getLocation()
  },[])





  return (
    <>
    <Navbar location={location} getLocation={getLocation} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown}/>
    
      
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/products' element={<Products />}></Route>
        <Route path='/products/:id' element={<SingleProduct />}></Route>
        <Route path='/category/:category' element={<CategoryProduct />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
        <Route path='/cart' element={<ProtectedRoute><Cart location={location} getLocation={getLocation}/></ProtectedRoute>}></Route>
      </Routes>
      <Footer />
 
    </>
  )
}

export default App
