// import {useState} from 'react';
// import React from 'react'

// function App() {
//     const[count,setCount]=useState(0);
//   return (
//     <div>
//         <h1>Counter App</h1>
//         <h2>{count}</h2>
//         <button onClick={()=>setCount(count+1)}>Increment</button>
//         <button onClick={()=>setCount(count-1)}>Decrement</button>
//         <button onClick={()=>setCount(0)}>Reset</button>
//     </div>
//   )
// }

// export default App

// import {useRef, useState} from 'react';


// function App() {
//     const [count,setCount]=useState(0);
//     const intervalRef=useRef(null)


//     const startTimer=()=>{
//       intervalRef.current=setInterval(()=>{
//         setCount((prev)=>prev +1)
//       },1000)

//     }

//     const stopTimer=()=>{
//       clearInterval(intervalRef.current)

//     }
//     const resetTimer=()=>{
//       clearInterval(intervalRef.current)
//       setCount(0)
//     }



//   return (
//     <div>
//         <h1>stopWatch</h1>
//         <h1>{count}</h1>
//         <button onClick={startTimer}>start</button>
//          <button onClick={stopTimer}>stop</button>
//           <button onClick={resetTimer}>reset</button>

//     </div>
//   )
// }

// export default App



import { useState } from "react"

function App() {
  const [color,setColor]=useState('')

  const chngeColor=(newcolor)=>{
    setColor(color===newcolor?"":newcolor)
  }

  return (
    
    <div>
    

      <button onClick={()=>chngeColor("red")}>red</button>
      <button onClick={()=>chngeColor("yellow")}>yellow</button>
      <button onClick={()=>chngeColor("blue")}>blue</button>
      <button onClick={()=>chngeColor("green")}>green</button>

    <div style={{width:"200px",height:"200px",backgroundColor:color?color:"gray"}}>
    </div>
    </div>
  )
}

export default App