import './App.css'
import React from 'react'
import Home from './component/Home.jsx'
import About from'./component/About.jsx'
import Contact from'./component/Contact.jsx'
import Service from'./component/Service.jsx'
import{Routes,Route,Link} from "react-router-dom"

function App(){
  return (
    <>
    <nav style={{display:"flex",justifyContent:"space-around",backgroundColor:"lightgrey",color:"red"}}>
      <Link to={"/"}>Home</Link>|{" "}
      <Link to={"/About"}>About</Link>|{" "}
      <Link to={"/Contact"}>Contact</Link>|{" "}
      <Link to={"/Service"}>Service</Link>|{" "}
    </nav>
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/About" element={<About />}/>
      <Route path="/Contact" element={<Contact/>}/>  
      <Route path="/Service" element={<Service />}/>
    </Routes>
  
</>
  );
}
export default App