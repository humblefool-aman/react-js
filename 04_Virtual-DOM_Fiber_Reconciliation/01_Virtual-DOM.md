# Virtual DOM, Fiber, and Reconciliation

React uses Fiber reconciliation Algorithm as core algorithm to update the DOM using virtual DOM.

Key Feature of Fiber Algorithm :
    - ability to pasue, abort or reuse work as new updates come in.
    - ability to assign priority to differnet types of updates.

**Reconciliation** is React's process for determining how a newly rendered element tree corresponds to the previously rendered tree. React uses that result to decide which parts to preserve, update, insert, or remove.

**Primary goal of Fiber**
to enable React:
  - pause workandcome back to it later.
  - assign priority to differnet types of work.
  - reuse previously completed work.
  - abort work if it's no longer needed.


---
---


## The one-minute mental model

```text
                   when state / props change
                            |
                            v
        React calls components and creates a new element tree
                            |
                            v
        Reconciliation compares the new description with prior work
                            |
                            v
        Fiber tracks, schedules, and performs that render work
                            |
                            v
        React commits the necessary host changes (for the web: DOM updates)
                            |
                            v
                    The browser paints
```

---
---


### One line Definition

- **React element / “virtual DOM”:** 
a lightweight description of what the UI should look like.

- **Reconciliation:** 
it is a differentiation algorithm to diff virtual DOM tree and browser DOM tree..
and it determines which part of the browser DOM tree need to be changed.

the process of figuring out how the previous rendered tree relates to the next one.

- **Fiber:** 
React Fiber is React’s internal engine that breaks UI rendering work into small, prioritized chunks instead of doing everything in one blocking pass..

This lets React pause, resume, or drop low-priority updates so high-priority interactions like typing and animations stay smooth.

React's internal architecture and data structure for representing work on the tree.

- **Commit:** 
applying the selected changes to the host environment, such as the browser DOM.
no interruption pass

These terms are related, but they are **not synonyms**.


---
---


## 1. What is the Virtual DOM?

“Virtual DOM” is a common name for React's in-memory description of UI. 
A JSX expression creates React elements; it does **not** immediately create or update browser DOM nodes.

```jsx
function Greeting({ name }) {
  return <h1 className="greeting">Hello, {name}</h1>;
}
```

Conceptually, React receives a description similar to:

```js
{
  type: "h1",
  props: {
    className: "greeting",
    children: `Hello, ${name}`,
  },
}
```

This is only an illustration: React's actual element objects have additional fields and should be treated as React-owned data.

### Why have an in-memory UI description?

It gives React a declarative target: components describe the desired UI, and React manages how the host UI is brought into sync. React can compare descriptions and avoid rewriting unchanged DOM nodes. The same React model can also target hosts other than the browser DOM, such as native UI.

### Important performance correction

The Virtual DOM is **not automatically faster than direct DOM code**, and “React updates the whole DOM on every render” is also inaccurate. 
Calling components to produce a new description is the **render phase**; 
React then commits only the host changes it determines are needed. 
Component render work can happen without any DOM mutation.

The performance story depends on the work done by the app, React, and the browser. The Virtual DOM is primarily an abstraction that supports declarative UI and reconciliation—not a promise that every update is faster.


---
---


## 2. Reconciliation Example

For example, if the output changes from:

```jsx
<section>
  <h1>Welcome</h1>
  <p>Loading...</p>
</section>
```

to:

```jsx
<section>
  <h1>Welcome back</h1>
  <p>Your profile is ready.</p>
</section>
```

React can keep the existing `section`, `h1`, and `p` DOM nodes and update their text, rather than discarding and recreating the entire subtree.

### Practical rules of thumb

React's exact implementation is an internal detail, but these rules explain common behavior:

1. **Different element types generally mean replacement.** Changing a rendered `section` to a `main`, or one component type to another, generally removes the old subtree and mounts a new one.
2. **The same type at the same position can be updated.** React can reuse the existing node/component and update changed props or children.
3. **Keys identify siblings in a collection.** A stable key lets React match an item when its position changes.
4. **Type, position, and key affect state identity.** If React considers a component a different identity, its old state is discarded; if identity is preserved, state is normally preserved.

These are useful mental models, not a promise of a particular internal diff algorithm or DOM operation sequence.


---
---


### Why keys matter

Keys answer: **“Which item is this?”** They are not merely warning suppressors and are not passed as ordinary props to the child.

```jsx
items.map((item) => <Todo key={item.id} todo={item} />)
```

Prefer a stable identifier from the data. An array index can misidentify an item when items are inserted, removed, or reordered; state or DOM associated with one item may appear to move to another. Avoid generating a new key on every render, because that deliberately makes React treat the item as new and remount it.

Keys only need to be unique among siblings. A key does not make an element globally unique, nor does it guarantee that React skips rendering the component.


---
---


## 3. What is Fiber?

**Fiber** is the name for React's reconciler architecture and its unit-of-work representation of a rendered tree. A Fiber node stores information React needs about a component or host element: its type, props, relationship to other nodes, state/update information, and work to perform.

A useful conceptual picture is a linked tree:

```text
parent
  └── child ── sibling ── sibling
```

Fiber nodes commonly refer to a `child`, a `sibling`, and a `return` (parent) Fiber. React also keeps current and work-in-progress versions of Fibers so it can prepare a candidate update while retaining the currently committed tree.

### Why Fiber was introduced

An older, recursive rendering approach could be difficult to pause and resume. Fiber breaks rendering into units of work, making it possible for React to schedule work, prioritize some updates, and in supported situations yield between units. This architecture underpins concurrent rendering capabilities.

**Concurrency does not mean parallel JavaScript execution.** In a browser, React's render work normally runs on the JavaScript thread. The benefit is that React can coordinate or pause render work so that more urgent work can be handled; it does not mean two component functions execute simultaneously.

### Render phase vs. commit phase

**Render / reconciliation** 
Calls components, builds work-in-progress Fibers, figures out what should change
In concurrent rendering, this work may be interrupted, restarted, or abandoned

**Commit** 
Applies the chosen host mutations and runs relevant commit work
Applied synchronously as a commit; it is not interrupted halfway through


Render should therefore be **pure**: given the same props, state, and context, it should return the same UI description and should not perform side effects. An attempted render is not proof that its result was committed. Do not fetch, mutate external state, or manually change the DOM during render; use the appropriate event handler or Effect for side effects.

### Fiber is not the Virtual DOM

- The **element tree** is the declarative output produced by JSX/components.
- The **Fiber tree** is React's internal representation of work and state associated with rendering that output.
- The **host tree** is the environment's actual UI nodes, such as browser DOM nodes.

React's internals evolve. Treat Fiber fields and implementation specifics as explanatory concepts, not public APIs to depend on.


---
---


## 4. A state update from start to finish

Suppose a button updates state:

```jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount((current) => current + 1)}>
      Count: {count}
    </button>
  );
}
```

Conceptually:

1. The click handler queues a state update.
2. React schedules a render for the affected work.
3. React calls `Counter` to calculate its next output.
4. Reconciliation determines that the button stays the same type and only its text changes.
5. React commits the necessary update to the DOM.
6. The browser paints the result.

React may batch updates, and concurrent rendering may retry render work. Therefore, component rendering is not the same thing as a DOM update. The functional state updater is useful when the next value depends on the previous value.

## 5. Component identity and state

State is held by React and associated with a component's identity in the rendered tree—not stored inside the function body itself. In practical terms, React generally preserves state while the same component type remains at the same position with the same key. If the component is removed, replaced by a different type, or given a different key, React resets that component's state.

```jsx
// A changing key intentionally resets the form when userId changes.
<ProfileForm key={userId} userId={userId} />
```

This can be useful when a new identity should start fresh, but an accidental key change can cause lost input and unnecessary remounts.


---
---


## 6. Common misconceptions

“The Virtual DOM is the real DOM.” 
It is a description of desired UI; the renderer manages host nodes separately.

“Every state update rebuilds the entire DOM.” 
React may render components to calculate output, then commit only necessary host changes.

“Re-render means the DOM changed.” 
A render can produce the same output, resulting in no DOM mutation.

“Fiber is another name for the Virtual DOM.”
Fiber is React's internal unit-of-work architecture; elements describe UI.

“Concurrent React runs renders on multiple threads.” 
JavaScript render work is generally on one thread; concurrency is about scheduling and interruptible rendering.

“Keys are just to remove a warning.”
Keys help match sibling items and influence identity/state preservation.

“A component render always completes and commits.” 
Render work can be restarted or abandoned; only a committed result updates the host UI.

“React diffs every node using an optimal tree-edit algorithm.”
React uses practical heuristics and identity rules; do not assume globally minimal edits.


---
---


## 7. Interview questions and concise answers

### What is the Virtual DOM?

It is a common term for React's in-memory element description of the desired UI. React uses rendered descriptions to determine host updates; it is not the browser DOM itself.

### What is reconciliation?

It is React's process of relating the new rendered element tree to the previous one and determining what should be preserved, updated, inserted, or removed.

### What is Fiber?

Fiber is React's reconciler architecture and unit-of-work data structure. It lets React represent rendering work in a way that supports scheduling, prioritization, and interruptible render work.

### What are the render and commit phases?

During render, React calculates the next UI and prepares work; this phase should be pure and may be restarted in concurrent scenarios. During commit, React applies the selected changes to the host environment. A render does not necessarily cause a DOM change.

### Why are stable keys important?

They let React match siblings by identity when a list changes. This helps preserve the right component and its state across insertion, deletion, or reordering. Unstable keys can cause remounts or state to attach to the wrong item.

### Does React update the whole DOM after every state change?

No. React can call components to produce a new description, reconcile it with prior output, and commit only necessary host changes. A component render can result in no DOM mutation at all.

## Quick recap

```text
Elements describe UI.
Reconciliation determines how successive descriptions relate.
Fiber represents and schedules React's rendering work.
Render calculates; commit applies host changes; the browser paints.
Stable keys help preserve list-item identity and state.
```
