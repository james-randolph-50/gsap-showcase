import './App.css'
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

function App() {


useGSAP(() => {
  
  gsap.to(".title", {rotation: 180, duration: 2,repeat: -1, yoyo: true});

}, { }) 

  return (
    <>

      <h1>GSAP Animation Showcase</h1>
      <p>A collection of GSAP animations</p>
      <div className='container'>
        <h2 className="title">This should flip</h2>
      </div>
     
    </>
  )
}

export default App
