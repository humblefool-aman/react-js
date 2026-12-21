import { use, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const [counter, setCounter] = useState(5);

  const addValue = () => {
    if (counter < 20) {
      // setCounter(counter + 1);
      setCounter((prevCounter) => prevCounter + 1)
      setCounter((prevCounter) => prevCounter + 1)
    }
    console.log("After increment : ", counter);
  };

  const subtractValue = () => {
    if (counter > 0) {
      setCounter((prevCounter) => prevCounter - 1);
    }
    console.log("After decrement : ", counter);
  };

  return (
    <>
      <h1>Hooks & Why need them.. </h1>
      <h2>Hooks are functions that let you “hook into” React state and lifecycle features from function components. Hooks don’t work inside classes — they let you use React without classes.</h2>

      <h4>Counter value : {counter}</h4>
      <button onClick={addValue}>Increment</button>
      <br/>
      <button onClick={subtractValue}>Decrement</button>
    </>
  )
}

export default App




/*

You might expect the following execution:
  1. setCounter(counter + 1) changes counter from 5 to 6.
  2. console.log() prints 6.
But that's not how React state works.

React state updates are asynchronous in the sense that they are scheduled for a subsequent render.

When you call setCounter(), React schedules a state update. 
It does not immediately change the value of the counter variable in the currently executing function.


The console always displays the previous state value.
This happens because every render creates a new snapshot of state. The event handler belonging to that render sees that render's state value.
This concept is called a state snapshot in React.

SOLUTION TO THIS PROBLEM: 
You can use the useEffect hook to log the updated counter value after the state has been updated and the component has re-rendered.

      import { useState, useEffect } from 'react'

        useEffect(() => {
          console.log("Updated counter:", counter);
        }, [counter]);

*/