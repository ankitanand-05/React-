// Phle how variables are ejected padh kr aao,  from App.jsx se

/*
 Here we will understand tree mein wo variable kaha pr add hota hai 
*/


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

const name = "Anand"  // check this new variable tree mein kaha add hota hai 


// this is tree 
const reactElement = React.createElement(
     'a',
    {href:'https://google.com', target:'_blankk'},
    'click to open google',
    name   // yaha last mein add hota hai 
)
// simillarly yaha bhi hmm expressions add nhi kr skte hai.

const anotherElement = (
    <a href="https;//google.com" target='_blank'> Visit google</a>
)


 const root = createRoot(document.getElementById('root'))
 root.render(
  anotherElement
)
