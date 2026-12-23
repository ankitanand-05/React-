// How to enject variables

/*
 we can enject variable directly using curley bracket
    in   javascript ==> ` ${} `
 but in here react  ==> {} 

*/


import { useState } from 'react'
import Chai from "./chai.jsx"

function App() {
const username = "Ankit"

  return (
 
  <>
  <Chai/>
  <h1> Enject variabl</h1>
  <p> My name is {username} </p>
  </>
  )
}

export default App


/*. INTERVIEW QUESTION: 
  Another important baat:  

What are JavaScript Expressions in JSX?
JSX allows us to write JavaScript expressions inside curly braces {}.

These expressions are evaluated by JavaScript, and their resulting values are displayed in the UI.

Example:   
    function App() {
  return (
    <div>
      <h1>{10 + 39}</h1>
    </div>
  );
}

export default App;


What is allowed inside JSX curly braces {}?
You can write JavaScript expressions that produce a value.
Expression	          Example	                   Result
Arithmetic	        {10 + 39}	                   49
Variables           	{name}	               Variable value
String	          {"Hello"}                     Hello
Comparison	        {10 > 5}                  	true
Ternary        {age > 18 ?"Adult": "Minor"}	     Adult
Function call	      {getName()}	               Function result
Array method  	{numbers.map(n => n * 2)}   	Array of results
Logical	    {isLoggedIn && "Welcome"}	    Welcome (if true)


Example:  
    function App() {
  const name = "Ankit";
  const age = 21;

  return (
    <div>
      <h1>{name}</h1>
      <h2>{age + 1}</h2>
      <h3>{age > 18 ? "Adult" : "Minor"}</h3>
    </div>
  );
}


What is NOT allowed directly inside JSX {}?


You cannot directly write JavaScript statements inside JSX curly braces.

Why? Because expressions produce values, whereas statements perform actions or control program flow.

Not allowed directly        	Reason
if statement            	Statement, not expression
if-else statement         	Statement
for loop                    	Statement
while loop	            Statement
switch statement	            Statement
variable declaration (const, let)   	Declaration statement
function declaration	          Declaration


*/



