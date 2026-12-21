import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './components/card'

function App() {
  const [count, setCount] = useState(0)
  let info = {
    username : "Aman",
    age : 22
  }

  let new_arr = [1, 2, 3, 4, 5]


  return (
    <>
    <h1 className='bg-green-500 text-black p-4 rounded-2xl'>Tailwind Test</h1>

    <Card username="Aman Negi" btnText="Click Me"/>
    <Card username="Raman Rawat" btnText="Read More"/>
    </>
  )
}

export default App
