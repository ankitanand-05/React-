 
 /*   WE WILL MAKE OUR OWN REACT 

 2 step process:

 step1:  Root element bana hai
 step2:  Uss root element ko render krwana hai

_______________________________________________________

Step1: 

  Hmm sabse phle ek root element banate hai , fir uss mein html enject krte hai and then usko render krte hai. 

   const mainContainer = document.querySelector('#root') // root element 
 
 mainContainer.render() // render
 
 */

import { Children } from "react"

 
 /*
   As we know kii jo bhi hmm render krte hai wo ek function rhta hai. So we will see now how behind the scene, especially how React understands the elements that we write.

____________________________________________________

What happens when we render something in React?
Normally, we write JSX:
function App() {
    return (
        <a href="https://google.com">
            Click me to visit Google
        </a>
    );
}

export default App;

But React doesn't directly understand JSX as normal JavaScript.

JSX is converted into JavaScript function calls (by tools like Babel or the JSX compiler).

Conceptually, it becomes something like:
React.createElement(
    'a',
    { href: 'https://google.com' },
    'Click me to visit Google'
);


React creates a React Element Object from this information.

 */
 
 /*
    Basic syntax format

    The general conceptual format is:
    const reactElement = {
        type: 'HTML_TAG',
        props: {
            // Attributes and properties
        },
        children: 'CONTENT'
    };

## children → Text displayed inside 

 Example 1: Heading
const reactElement = {
    type: 'h1',
    props: {
        className: 'heading'
    },
    children: 'Hello React'
 };
_______________________________________________________

 */

/*
  step 2:  render krna 

  Hmm aab bana hua element ko render krnge .

  customRender(reactElement, mainContainer)

  Isme two arguments pass ho rahe hain:
- reactElement → Kya HTML element banana hai, uski information.
- maincontainer → Kahan HTML element ko display karna hai (usually a div).

Now make the customRender function 

function customRender() { }

1st step => create a dom element
2nd step => add it in div (main container) => use appendChild


function customRender(reactElement, mainContainer){
  // create element 
   const domElement = document.createElement( ) : kis type ka element . It should be of reactElement ke type ka ( reactElement jo haamne upper banaya hai )

}

function customRender(){
    const domElement = document.createElement(reactElement.type)

    now we have got a container jo kii reactElement ke type ka hoga. If reactElement heading hai tohh wo heading div hoga, if para hai tohh para hoga , if anchor tag hai tohh anchor hoga and so on.......
}

And aab haame uss div mein html daalna hai , jaise agr achor tag hua for click and waha haame show krna hai 'click to open google'  =>  yee tohh children mein rhta hai. So, for that

domElement.innerHTML = reactElement.children 


Now aab uss mein attributes add kro 

domElement.setAttribute('href' , reactElement.props.href)  --> 1st attribute added
domElement.setAttribute('target' , reactElement.props.target)  ---> 2nd attributed added

means: setAttribute() → Adds that key-value pair as an HTML attribute.

so 1st key-value pair is : 'href', 'https://google.com'
                  2nd is : 'target', '_blank' 
And at last add it in div 

mainContainer.appendChild(domElement)

if haame more attributes add krna hai tohh haame aise hi krna hota . So better to use , loop for that 

*/
// Practice:  Make an anchor tag of google


const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'Click to open google'
}

customRender(reactElement, mainContainer)

function customRender(reactElement, mainContainer){
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.children
 // use loop to set attributes

 for (const prop in reactElement.props){
    domElement.setAttribute(prop, reactElement.props[prop])

 }
}
/*
- prop → Current key.
- reactElement.props[prop] → Gets the value of that key.

so 1st key-value pair is : 'href', 'https://google.com'
                  2nd is : 'target', '_blank'


*/


