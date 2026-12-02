
// Version 2 : Better version of customRender function that can handle multiple attributes and children.

function customRender(reactElement, container) 
{
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children
    
    for (const key in reactElement.props) {
        if (key === "children") 
            continue; // Skip children prop

        domElement.setAttribute(key, reactElement.props[key])
    }

    container.appendChild(domElement)
}

const reactElement = {
    type: "a",
    props: {
        href: "https://www.google.com",
        target: "_blank"
    },
    children: "Click Here"
}

const mainContainer = document.querySelector("#root")

customRender(reactElement, mainContainer) 