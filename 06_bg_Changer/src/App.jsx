import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState('olive')

  return (
    <>
      <div className='w-full h-screen duration-100' style={{backgroundColor: color}}>
        <div className='fixed flex flex-wrap items-center justify-center button-12 inset-x-0 px-2 py-3'>
          <div className="flex flex-wrap justify-center gap-3 shadow-lg px-3 py-2 rounded-2xl bg-white">
            <button onClick={()=>{setColor("red")}}
            className="outline-none px-4 py-1 rounded-full text-white shadow-large" 
            style={{backgroundColor: 'red'}}> Red </button>
            <button onClick={()=>{setColor("green")}}
            className="outline-none px-4 py-1 rounded-full text-white shadow-large" 
            style={{backgroundColor: 'green'}}> Green </button>
            <button onClick={()=>{setColor("blue")}}
            className="outline-none px-4 py-1 rounded-full text-white shadow-large" 
            style={{backgroundColor: 'blue'}}> Blue </button>
            <button onClick={()=>{setColor("yellow")}}
            className="outline-none px-4 py-1 rounded-full text-white shadow-large" 
            style={{backgroundColor: 'yellow'}}> Yellow </button>
            <button onClick={()=>{setColor("purple")}}
            className="outline-none px-4 py-1 rounded-full text-white shadow-large" 
            style={{backgroundColor: 'purple'}}> Purple </button>
            <button onClick={()=>{setColor("orange")}}
            className="outline-none px-4 py-1 rounded-full text-white shadow-large" 
            style={{backgroundColor: 'orange'}}> Orange </button>
            <button onClick={()=>{setColor("pink")}}
            className="outline-none px-4 py-1 rounded-full text-white shadow-large" 
            style={{backgroundColor: 'pink'}}> Pink </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
