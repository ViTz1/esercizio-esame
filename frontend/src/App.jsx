import { useState } from 'react'
import { Routes, Route } from 'react-router'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap'
import './App.css'
import MainLayout from '../layout/MainLayout'
import Home from '../pages/Home'
import Prodotti from '../pages/Prodotti'
import Carrello from '../pages/Carrello'

function App() {

  const [cart, setCart] = useState([]);

  function addToCart(product) {
  setCart([...cart, product]);
  }

  return (
  <>  
    <Routes >
      <Route element={<MainLayout />}> 
        <Route index element={<Home />} />
        <Route path='Prodotti' element={<Prodotti addToCart={addToCart} />} />
        <Route path='Carrello' element={<Carrello cart={cart} />} />
      </Route>
    </Routes>
  </> 
  )
}
export default App
