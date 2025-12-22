import React from 'react'
import Header from "./Components/Header";
import Footer from './Components/Footer';
import Navbar from './Components/Navbar';
import { Route,Routes } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Services from "./Pages/Services";
 const App = () => {
  return (
    <>
    
     {/* <Header/>
     <Footer/> */}
     <Navbar/>
     <Routes>
      <Route path="/" element={<Home/>}/>
       <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
         <Route path="/service" element={<Services/>}/>
         <Route path="/usestate" element={<usestate/>}/>
  

    </Routes>
    </>
    
  );
};

export default App