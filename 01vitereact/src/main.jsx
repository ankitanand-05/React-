// .createElement()  method in react 

/*
 Jaise hmm phle aapna khud ke mnn se element bana rhe the 

 ex:
 const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'Click to open google'
}

Abb hmm react ka actual method ko use krnge , kii kaise react ka method use krke actual mein element banate hai 


In React, React.createElement() is a method used to create React elements without writing JSX.

It is the JavaScript function behind JSX. React uses it to describe what should appear on the UI.
1. Syntax of createElement()
React.createElement(
  type,
  props,
  children
)

It accepts three main arguments:
1. type: HTML tag or React component (e.g., h1, div, App).
2. props: Attributes such as id, className, href, etc.
3. children: Content inside the element.

Note1:  if there is nothing in props then we will simply use : {}

Note2:  for tht we have to import the react
        import React from 'react'

Example without JSX:

import React from 'react';
import { createRoot } from 'react-dom/client';

const element = React.createElement(
  'h1',
  { className: 'heading' },
  'Hello React!'
);

const root = createRoot(document.getElementById('root'));

root.render(element);

Output:
Hello React!
Rendered heading
Here:
- 'h1' → HTML element.
- { className: 'heading' } → Props.
- 'Hello React!' → Children.


 Same example using JSX
const element = (
  <h1 className="heading">
    Hello React!
  </h1>
);

********************************************************

Example with nested elements

Using createElement():

const element = React.createElement(
  'div',
  { className: 'container' },
  React.createElement(
    'h1',
    null,
    'Hello'
  ),
  React.createElement(
    'p',
    null,
    'Welcome to React'
  )
);

Using JSX:

const element = (
  <div className="container">
    <h1>Hello</h1>
    <p>Welcome to React</p>
  </div>
);

*/


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'Click to open google'
}


const anotherElement = (
    <a href="https;//google.com" target='_blank'> Visit google</a>
)


 const root = createRoot(document.getElementById('root'))
 root.render(
  anotherElement
)
