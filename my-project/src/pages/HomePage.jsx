import React from 'react'
import Hero from '../components/Hero'
import Products from '../components/Products'
import About from '../components/About'
import Footer from '../components/Footer'

const HomePage = () => {
  return (
    <div>
      <Hero/>
      <Products/>
      <About/>
    </div>
  )
}

export default HomePage