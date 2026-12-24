/*
  Here we will learn about the state and dom(UI) syncing ==>  This sync is done by hook

what does state means => state means the a variable that stores the data of a component , 
and its value can change over time if needed

A Hook is a special function provided by React that allows functional components to use React features.
(kaise functional components use krta hai aage example mein dekhynge)

For example, React provides different features:
- State management – storing and updating data.
- Side effects – performing tasks such as API calls.
- DOM references – accessing HTML elements.
- Context – sharing data between components.
Hooks allow us to use these features inside functional components

some exapmles of hook :  
useState()
useEffect()
useRef()
useContext()
useMemo()
useCallback()



*******************************************************


suppose we have a addValue button , which onclicking will the increase the value
and wo value ka change saare bahoot pr hona hai , 
for example :
let counter = 5;

addValue ko click krne pr counter ka value increase krna hai

but counter ka use hmm bahoot saare placepr kiye hai 

tohh fir javascript ka use krke haame saare place ke counter ko change krne ke liye document.querySelector() krna hoga

jaise:    

value1: 5    => value1: {counter}
value2: 5
value3: 5   .... so on bahoot saare place pr change krna hai


for that haame 1st baar value1 ke liye document.querySelector use krna hoga
2nd time value2 ke liye , then fir value3 ke liye and so on   ==> basic javascript method to do this yahi hota ,
but react make it very simple,  

Why do we need Hooks?
Imagine you are creating a counter application.

You want:
1. Initially, count should be 0.
2. When the user clicks Increase, count should become 1.
3. The updated count should appear on the screen.
Let's first try to do this using normal JavaScript.
Example 1: Without React
let count = 0;

function increase() {
    count++;
    console.log(count);
}

increase(); // 1
increase(); // 2
increase(); // 3


This works perfectly in JavaScript.

But there is a problem when we want to display this value in the UI.
<h1 id="counter">0</h1>

<button onclick="increase()">Increase</button>


let count = 0;

function increase() {
    count++;
}


What happens?
- The JavaScript variable count changes.
- But the HTML still displays 0.
- The DOM doesn't automatically know that your variable has changed.
You would have to manually update the DOM:
function increase() {
    count++;

    document.getElementById("counter").innerText = count;
}

This is one problem React helps solve.

________________________________________________________________________________________

Now understand the problem in React
Suppose you write:
function App() {

    let count = 0;

    function increase() {
        count++;
        console.log(count);
    }

    return (
        <>
            <h1>{count}</h1>
            <button onClick={increase}>Increase</button>
        </>
    );
}


You might think that clicking the button will update the count on the screen.

But it won't!   ==> yaha bhi tohh count++ kr  rhe hai but yaha pr UI update nhi hota hai

Because changing a normal JavaScript variable does not tell React that it needs to update the UI.

React doesn't automatically track every variable inside your component.

IMPORTANT: JavaScript mein aise change ho jata tha but react mein nhi hota hai yaad rakhna

This is where useState() comes into the picture.

How does useState solve this problem?
React provides a Hook called useState().

It allows React to:
1. Store data between component renders.
2. Update that data.
3. Inform React that the component needs to render again when the state changes.


for that we have to import useState

import {useState}  from 'react' 

for that we have to use this line:

const [count, setCount] = useState(0);

There are three important things here:

1. useState(0)
- useState is a React Hook.
- 0 is the initial value of the state.
- React remembers this value between renders.
2. count
- It is the current state value.
- Initially, its value is 0.
- After updating, it can become 1, 2, 3, etc.
3. setCount
- It is a function provided by React.
- We use it to update the state.
- Calling it tells React to render the component again.


yaha pr count ke bdle kuch bhi name rakh skte hai , like value, counter, ankit etc ...

setCount  =>  yah pr kuch bhi ho skta hai like Ankit ,ampCount, counter etc..
 
But hamm count to setCount
counter tohh setCounter 
value tohh setValue    => aise hi camel case use krte for our convention



const [count, setCount] = useState(0);  // initally value is 0 

aab hmm ek function banaynge jo ki addValue button pr click krne pr chalega

Step 1: Initial rendering

React executes the App component.
onst [count, setCount] = useState(0);

React provides the initial value 0 to count.
UI:
0
[Increase]

Step 2: User clicks Increase

The following function executes:

function increase() {
    setCount(count + 1);
}

ince the current count is 0:
setCount(0 + 1);

Now we are requesting React to update the state to 1.

Step 3: React updates the state

React receives the update request and schedules a re-render.

Step 4: Component renders again

React executes the App function again.

The important thing is that React returns the updated state value, which is 1, not the initial value 0.

Step 5: UI updates
1
[Increase]

*/

import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  let [counter, Ankit] = useState(15)

  let addValue = ()=>{
    Ankit(counter + 1)
  }

  let subValue= ()=> {
    Ankit(counter -1)
  }
  return (
   <>
    <h1> chai aur react</h1>
    <h2> Counter value: {counter}</h2>

    <button
    onClick = {addValue}
    > Add value : {counter} </button>
    <br></br>
    <button
    onClick = {subValue}
    > remove value:{counter} </button>
   </>
  )
}

export default App



/*      React Hook : useState()

Understate the statement 

            const [count, setCount] = useState(0)       ==> destructuring ho rha hai array ka 

 -->. useState() an array return karta hai, jisme exactly two elements hote hain:

useState(0) an array return karta hai, jisme exactly two elements hote hain:
[
  0,
  function setState() { ... }
]

- First element: Current state value (0)
- Second element: State update karne wala function.

JavaScript mein array destructuring hoti hai:
const arr = [10, 20];

const [a, b] = arr;

console.log(a); // 10
console.log(b); // 20

Yahan:
- a ko array ka first element mila.
- b ko array ka second element mila.
Exactly same concept useState() mein apply hota hai.

const [count, setCount] = useState(0);

Internally conceptually:
const result = useState(0);
const count = result[0];
const setCount = result[1];


Destructuring of Object:

Agar object hota toh destructuring kuch aisi hoti:
const user = {
  name: "Anand",
  age: 21
};

const { name, age } = user;

*/