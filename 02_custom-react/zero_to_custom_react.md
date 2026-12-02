# Zero to Custom React

> **Interview quick guide** — based on [Create your own react library and JSX](https://www.youtube.com/watch?v=kAOuj6o7Kxs&t=12s)

## The idea

React's basic job in this example is to turn a **UI description** into **DOM nodes**:

```text
element description  ->  custom renderer  ->  browser DOM
```

An element description is plain JavaScript data. It is not a DOM node:

```js
const element = {
  type: "a",
  props: {
    href: "https://example.com",
    target: "_blank",
  },
  children: "Open example",
};
```

## Build the smallest renderer

1. Read the element's `type` and create a matching DOM node.
2. Apply each prop as an attribute; do not treat `children` as an attribute.
3. Add the child content to the new node.
4. Append the new node to the supplied container.

```js
function customRender(element, container) {
  const domElement = document.createElement(element.type);

  for (const [key, value] of Object.entries(element.props ?? {})) {
    if (key !== "children") {
      domElement.setAttribute(key, value);
    }
  }

  if (typeof element.children === "string") {
    domElement.textContent = element.children;
  }

  container.appendChild(domElement);
}

customRender(element, document.querySelector("#root"));
```

The demo's first version hard-codes attributes such as `href` and `target`.
Iterating over `props` makes it reusable for different attributes, but this
small renderer still handles only simple text children.

## Where JSX fits

JSX is syntax for describing elements, not a feature the browser understands
directly. A build step transforms JSX into JavaScript calls that create the
element description; the renderer then turns that description into DOM.

```jsx
<a href="https://example.com">Open example</a>
```

With the classic JSX transform, the equivalent is approximately:

```js
React.createElement(
  "a",
  { href: "https://example.com" },
  "Open example"
);
```

The important connection: JSX output is an element tree that a renderer can
consume. Modern React projects may use the automatic JSX runtime instead of
emitting `React.createElement` calls.

## Interview takeaways

- **Element vs. DOM node:** an element is a description; the renderer creates
  and inserts actual browser nodes.
- **Renderer inputs:** element type, props, children, and a target container.
- **Why loop over props?** It avoids hard-coding every possible attribute.
- **Why skip `children`?** Children are content to render, not DOM attributes.
- **What does JSX do?** A compiler transforms it into JavaScript element
  descriptions; the browser does not parse JSX by itself.
- **What does this mini-renderer not implement?** Nested elements, arrays of
  children, component functions, updates/reconciliation, event prop handling,
  and React's full property and attribute rules.

## Safety and scope note

For plain text, use `textContent` rather than `innerHTML`; the latter parses
markup and can create injection risks. Real React also handles attributes,
events, updates, and child trees with substantially more logic. This example
explains the core idea, not a production replacement for React.

## Keep the demo files nearby

The companion examples are in [`02_custom-react`](../02_custom-react/):

- `custom-react-demo1.js` — first renderer, with hard-coded attributes.
- `custom-react-demo2.js` — loops through props instead.
- `index.html` — mounts the demo in `#root`.

---

## Final part: define the app in `main.jsx`

The renderer and app description can live together in the entry file. `App`
returns the same plain element object used earlier; pass that result to
`customRender`:

```js
function App() {
  return {
    type: "h1",
    props: {},
    children: "Hello from my app",
  };
}

customRender(App(), document.querySelector("#root"));
```

You can also skip the function and pass the object directly:

```js
const appElement = {
  type: "h1",
  props: {},
  children: "Hello from my app",
};

customRender(appElement, document.querySelector("#root"));
```

In this mini-library, `App()` is called directly to get an element description;
this is not the same as rendering a component with React.
