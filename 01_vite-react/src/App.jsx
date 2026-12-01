
import Greet from './Say_hello.jsx'

function App() {
// an export only 1 element from a file. So, we use fragment to return multiple elements from a file.
  return (
    <>
      <Greet />   
      <h2>This is another one..</h2>     
    </>
  )
}

export default App



// APP.JSX - MAIN COMPONENT

// 1. Import Greet: Imports the Greet component from say_hello.jsx.

// 3. Return statement: Returns JSX that renders the Greet component inside the App component.
// <Greet/>renders the Greet component from say_hello.jsx inside App component


// 4. Export default App: Exports the App component as the default export for use in other files.


// FLOW:
// main.jsx → App.jsx → Greet component → Browser UI