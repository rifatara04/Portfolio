import React, { useEffect } from "react";
import Navbar from "./component/Navbar";
import Home from "./component/Home";
import Experience from "./component/Experience";
import Projects from "./component/Projects";
import Education from "./component/Education";
import Certificate from "./component/Certificate";
import Review from "./component/Review";
import Contact from "./component/Contact";
import Aos from "aos";
import "aos/dist/aos.css"

const App = () => {
  useEffect(() => {
    Aos.init();
    
  }, [])
  return (
    <>
      <Navbar />
      <div className='container'>
        <Home />
        <Experience />
        <Projects />
        <Education />
        <Certificate />
        <Review />
        <Contact />

      </div>
    </>
  )
}

export default App
