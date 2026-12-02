
// Version 1

function customRender(reactElement, container) 
{
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children

    domElement.setAttribute("href", reactElement.props.href)
    domElement.setAttribute("target", reactElement.props.target)

    container.appendChild(domElement)
}

const reactElement = {
    type: "a",
    props: {
        href: "https://www.google.com",
        target: "_blank"
    },
    children: "Hello World"
}

const mainContainer = document.querySelector("#root")

customRender(reactElement, mainContainer) 



// Problem with this code:
// 1. It only works for a single element and does not support nested elements or multiple children.
// 2. It does not handle updates or re-rendering of the component when props or state change.
// 

/*
    Hardcoded attributes : 
    If you want to add more attributes, you have to manually add them in the customRender function.

    Cannot handle multiple children

    Cannot render nested elements
*/