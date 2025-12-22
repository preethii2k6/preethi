import React, { useState, Usestate } from 'react'
import Usestate from './Usestate'

const UseEffect = () => {
   const [count,setCount]=Usestate(0);
   const [value,SetValue]=useState("");
    UseEffect(()=>{
        console.log("UseEffect Mounted")
    },[])
  return (
    <>
    <div>UseEffect</div>
    <h1>count</h1>
    <button onClick={()=>setCount(count+1)}>Increment</button>
    </>
  )
}

export default UseEffect