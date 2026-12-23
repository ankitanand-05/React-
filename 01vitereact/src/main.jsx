// Here we will check jaise haamne customReact mein khud se reactElement bana kr pass kiya tha kyy 
// waise hi  hmm yaha direct pass kr skte hai 

/*
function App() {
  const [count, setCount] = useState(0)

  return (
   < Chai />
)
}  in place of like this kyy hmm niche jaise use kr skte hai directly

const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com',
        target: '_blank'
    },
    children: 'Click to open google'
}

Because at the end agr hmm upper wala code pass krte hai tohh react back side mein tohh niche wala code jaise hi
convert hota hai . Tohh kyu hmm directly niche wala hi code pass kre of 1 step react ka bacha de 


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
// But yee nhi chalega because render hm function ko krte hia na ki object ko 
/*
function_name()  -> function execution
object_name  -> aise object execute thori na hota hai

*/

/*
 Ye code nahi chalega, lekin reason ye nahi hai ki ye object hai.

Actual reason: Ye tumhara manually created JavaScript object hai, valid React Element nahi.

React ko apne expected format mein React Element chahiye.
Beacause hmm aapne object mein tohh kuch bhi name rakh skte hai like:
  type:'a'  ke place pr   tag:'a'   which is not valid.

*/

/*
Render hum function ko karte hain na ki object ko.


Ye bhi completely correct nahi hai.
function App() {
    return <h1>Hello React</h1>;
}

root.render(<App />);


Yahan:
- App is a function (React Component).
- <App /> is JSX.
- JSX creates a React Element.
- React renders that element.
Important: Hum generally component ko <App /> ke form mein render karte hain, directly App() call karke nahi.

*/

/*
   SO how this code will run  :  Object vs React Element

   In place of object we have to use the React Element


A. Normal JavaScript object
const reactElement = {
    type: 'a',
    props: {
        href: 'https://google.com'
    },
    children: 'Click Google'
};


This is not a valid React Element.

B. Actual React Element
const anotherElement = (
    <a href="https://google.com" target="_blank">
        Click Google
    </a>
);

root.render(
anotherElement       
);

  //  yaha  dhyan do we have not used <anotherElement />  , because < /> ess se component bnta tha then wo render hota tha 
  But here we have directly used react Element . 
*/
