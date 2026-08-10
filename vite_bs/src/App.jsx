import { useState } from 'react' 
import {BrowserRouter,Routes,Route} from "react-router-dom"
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'aos/dist/aos.css'
import './App.css'

import Navbar from './components/Navbar'
import Carousel from './components/Carousel'
import Section1 from './components/Section1'
import Content from './components/Content'
import Section2 from './components/Section2'
import Footer from './components/Footer'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'

function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar/> 
      <Routes>
        <Route path='/home' element={<Home/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
      </Routes>
      <Carousel/>
      <Section1/>
      <Content/>
      <Section2/>
      <Footer/>
      </BrowserRouter>
    </div>
  )
}

export default App
