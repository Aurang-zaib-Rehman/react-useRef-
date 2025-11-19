import React from 'react'
import './App.css'
import Counter from './Components/counter'

import { useRef, useState } from 'react'

function App() {
  const [name, setName] = useState("zaib")
  const elementRef = useRef("");

  function reset(){
    setName("");
    elementRef.current.focus();
  }

  function change(){
    if (elementRef.current) {
      const currentColor = elementRef.current.style.color;
      elementRef.current.style.color = currentColor === "red" ? "initial" : "red";
    }
  }
  return (
    <>
     <input type="text" placeholder='Enter Name......' value={name} ref={elementRef} onChange={(e)=>{setName(e.target.value)}}/>
     <button onClick={reset}>Reset</button>
     <button onClick={change}>change color</button>
    
    </>
  )
}

export default App
