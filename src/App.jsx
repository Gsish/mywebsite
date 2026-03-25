import React from 'react'
import './App.css'
import Navbar from './components/navbar'
import Hero from './components/herosection'
import ProjectCard from './components/display'
import Experience from './components/experience'
import Projects from './components/projects'

function App() {


  return (
    <>
      <Navbar />
      <Hero />
      <ProjectCard />
      <Experience />
      <Projects />

    </>
  )
}

export default App
