import { useState } from 'react'
import {RouterProvider, createBrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Footer from './components/Footer'
import PropertyDetails from './components/PropertyDetails'
import About from './components/About'
import Services from './components/Services'
import Contact from './components/Contact'

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: 
        <div>
          <Navbar/>
          <Home/>
          <Footer/>
        </div>
    },
    {
      path: '/properties',
      element: 
        <div>
          <Navbar/>
          <PropertyDetails/>
          <Footer/>
        </div>
    },
    {
      path: '/about',
      element: 
        <div>
          <Navbar/>
          <About/>
          <Footer/>
        </div>
    },
    {
      path: '/services',
      element: 
        <div>
          <Navbar/>
          <Services/>
          <Footer/>
        </div>
    },
    {
      path: '/contact',
      element: 
        <div>
          <Navbar/>
          <Contact/>
          <Footer/>
        </div>
    },
  ])

  return (
   <div>
    <RouterProvider router={router}/>

   </div>
  )
}

export default App
