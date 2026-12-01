import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


// MAIN.JSX - REACT ENTRY POINT

// 1. StrictMode: Helps identify potential problems during development.

// 2. createRoot: Creates a React root and connects React to the DOM.

// 3. getElementById('root'): Finds the root div in index.html.

// 4. render(): Tells React which component to display inside the root.

// 5. <App />: Main component of the React application.
//             - Imports the App component from App.jsx.

// React needs a place in your HTML document where it can display your application. 
// createRoot helps establish that connection.

// main.jsx starts your React application, whereas App.jsx defines the main UI of your application.


// FLOW:
// index.html → main.jsx → createRoot() → render() → App.jsx → UI