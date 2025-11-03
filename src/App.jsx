import React from 'react'
import Navbar from './Componants/Home page/Navbar'
import HeroSection from './Componants/Home page/HeroSection'
import CoursesSection from'./Componants/Home page/CoursesSection'
import AboutSection from './Componants/Home page/AboutSection'
import Skills from './Componants/Home page/Skill'
import ExpertiseSection from './Componants/ExpertiseSection'
import Testimonials from './Componants/testimonials'
import CommunitySection from './Componants/CommunitySection'
import Yourjourney from './Componants/Yourjounrey'
import Footer from './Componants/Footer'



function App() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <CoursesSection/>
      <Skills/>
      <AboutSection/>
      <ExpertiseSection/>
      <Testimonials/>
      <CommunitySection/>
      <Yourjourney/>
      <Footer/>
    </div>
  )
}
export default App
