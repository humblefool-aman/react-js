## REACT FLOW & STRUCTURE

### create-react-app

01_basic-react/
│
├── node_modules/
│
├── public/
|   ├── index.html
│   ├── favicon.ico
|   ├── manifest.json
|   └── robot.text
│
├── src/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   ├── index.css
│   ├── reportWebVitals.js
│   └── App.test.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md


|      File	        |         Purpose                   |
|-------------------|-----------------------------------|
|public/index.html	| Main HTML page                    |
|src/index.js	    | Entry point of React              |
|src/App.js	        | Main/root component               |
|src/App.css	    | App component styling             |
|src/index.css	    | Global styling                    |
|package.json	    | Dependencies and scripts          |
|node_modules	    | Installed packages                |



#### Flow using create-react-app

            1. public/index.html
        Browser loads the HTML file

            2. root DOM element
             div with id="root"

            3. src/index.js
            React entry point

                4. App.js
              Root component

            5. Child Components
    Navbar, Header, Footer, Cards, etc.

               6. Browser UI
              Rendered webpage


--------------------------------------------------------------

1. html file is loaded by the browser. (public/index.html)
    - This is empty HTML element.
    - React uses this element as the mounting point.
    - React inject the rendered application inside this element.
    - Think of root as a container where your entire React application lives.

2. Entry point of the React applictaion (src/index.js)
    - Imports React into the file.
    - Import ReactDOM to connects React with the browser's DOM.
    - Imports the main App component from App.js.
    - Finds the HTML element with id="root" in index.html.
    - Creates a React root connected to the HTML root element.
    - Render the App.
            -- <App /> renders your main application component.
            -- StrictMode helps identify potential problems during development.
            -- .render() tells React to display the component tree.

3. This is your main/root component. (src/App.js)

4. App component combines all the other smaller components. 


#### How React actually works internally

1. CRA starts the development server.
2. The browser loads public/index.html.
3. The browser finds the root DOM element.
4. index.js executes.
5. React creates a root using createRoot().
6. React renders the App component.
7. App renders its child components.
8. React updates the browser DOM with the resulting UI.

** We dont see any connection of html page with javascript. thenhow is connection made. It is done using the react-scripts which does all the connection behind the scene.

** You can see that connection by inspecting / viewing source code of page

//----------------------------------------------------------------------------------------
//----------------------------------------------------------------------------------------

### vite

01_basic-react/
│
├── node_modules/
│
├── public/
|   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets
│   |     └── react.svg
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md

 
|   File	        | Purpose                     |
|-------------------|-----------------------------|
| index.html        | Main HTML entry point       |
| src/main.jsx	    | React entry point           |
| src/App.jsx	    | Root component              |
| src/App.css	    | App component styling       |
| src/index.css	    | Global CSS                  |
| vite.config.js    | Vite configuration          |
| package.json	    | Dependencies and scripts    |
| node_modules/	    | Installed packages          |
| src/assets/	    | Imported images and assets  |


                        1. index.html
                Browser loads the main HTML file

                        2. Root DOM Element
                        div with id="root"

                        3. main.jsx
                React entry point – initializes React

                        4. App.jsx
                Root component of the application

                        5. Child Components
                Navbar, Header, Footer, Cards, etc.

                        6. Browser UI
                    Final rendered webpage


1. Understand index.html
    - root element
    - srcipt module (tells browser to load main.jsx )

2. Understand main.jsx
    - entry point of react application 
    - Imports strictMode
    - Import createRoot : creates a React root connected to the browser DOM.
    - Imports main App component from App.js.
    - Finds the HTML element with id="root" in index.html.
    - Render the App.
            -- <App /> renders your main application component.
            -- StrictMode helps identify potential problems during development.
            -- .render() tells React to display the component tree.

3. Understand App.jsx  (main/root component).

4. Create App components & import all of them into App.js . 