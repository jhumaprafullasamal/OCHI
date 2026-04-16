import { useEffect } from "react";
import 'remixicon/fonts/remixicon.css'
import Navbar from './component/Navbar';
import LandingPage from './component/LandingPage'
import Marquee from './component/Marquee'
import About from './component/About';
import Eyes from './component/Eyes';
import Featured from './component/Featured';
import Cards from './component/Cards';
import Footer from './component/Footer';
// import Cursor from "./component/Cursor"
import LocomotiveScroll from 'locomotive-scroll';

function App() {

  useEffect(() => {

    const locomotiveScroll = new LocomotiveScroll({
      el: document.querySelector("#main"),
      smooth: true
    });

  }, []);

  return (
    <div id="main" className='w-full min-h-screen text-white bg-zinc-900'>
      <Navbar />
      <LandingPage />
      <Marquee />
      <About />
      <Eyes />
      <Featured />
      <Cards />
      <Footer />
    </div>
  )
}

export default App