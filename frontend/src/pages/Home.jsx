import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/Herosection'
import WhyUs from '../components/whyus'
import About from '../components/About'
import ContactUsPage from '../components/Contact'

const Home = () => {
  return (
    <div>
      <div className="flex flex-col gap-6">
<Navbar/>
      <HeroSection/>
      </div>
      
      <WhyUs/>
      <About/>
      <ContactUsPage/>
      
    </div>
  )
}

export default Home
