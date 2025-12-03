import React from 'react'
import Hero from './pages/Hero'
import Features from './pages/Features'

import Contact from './pages/Contact'
import Footer from './pages/Footer'
import Navbar from './components/Navbar'
function App() {
  return (
   <>
  <div className='h-full w-full '>
    <Navbar/>
     <Hero/>
   <Features/>
   <Contact/>
   <Footer/>
  </div>
   </>
  )
}

export default App
