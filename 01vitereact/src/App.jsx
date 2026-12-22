import { useState } from 'react'
import Chai from "./chai.jsx"

function App() {
  const [count, setCount] = useState(0)

  return (
  //  <Chai/>
  //  <App/>  --> These are components, in vite react we can not return multiple components at a time, we can return only one. Therefore we will use
   /* method1: we will put all the components in a div and return that div . 
   Ex: <div> 
            <Chai/>
            <App/>
       </div>    -> we have returned only one components

   method2:
    using fragments (<> .... </>)

    Ex:   
        <>
         <Chai/>
         <App/>
        </>

*/
  <>
  <Chai/>
  </>
  )
}

export default App
