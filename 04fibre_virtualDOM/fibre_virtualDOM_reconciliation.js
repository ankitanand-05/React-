// .createRoot()  -->  yee method hmm abhi taak piche padh rhe hai . Yee method krta kyy hai 

/*
    jaise DOM browser mein tree like structure banata hai , waise hi .createRoot() bhi DOM banata hai jisme tree like structure banata hai jise hmm virtual DOM bolte hai 

Abhi taak javascript mein kyy hota tha kii hmm kuch bhi DOM mein add ya fir remove krte the tohh pura page reload hota tha or fir se DOM bnta tha. 
Jaise kii suppose DOM mein phle se buttons hai , para hai, headings hai , images hai and iff hm ek or button add kr diye tohh fir se saab kuch banta tha 
Baar baar page reload hota hai

But here react ka use krne pr aisa nhi hota hai . 
React is commanly used to build Single Page Applications(SPAs)

SPAs -->  It is a web application where the browser initially loads one HTML page, and where you navigate b/w different sections or pages,
React updayes the content without reloading the entire HTML document 

Virtual Dom mein traverse krta hai tree mein and jis jis positon pr change hota hai sirf waha change krega and baaki place pr nhi krta , hence no page reloadation.  

*/



/*.     RECONCILIATION

Reconciliation is the process through which React determines what changes are required in the UI when the state or props change.

"Reconciliation is the algorithm behind what is popularly understood as Virtual DOM."

It means:

People commonly explain React's updating mechanism using the term Virtual DOM.

But Virtual DOM itself is not an algorithm.

It is a representation of the UI in JavaScript.

Reconciliation is the process/algorithm React uses to compare the previous UI representation with the new one and determine the necessary updates.

*/


/*               FIBRE 

Suppose we want to update an element , jaise hi wo UI mein change kiya utna mein dushra update aa gya ,
and then fir se tishra update gya
So yaha pr bich ka do update to faltu ka hua jaab haame final wala hi krna tha 

So, yahi pr ek algorithm banaya gya 
jiske help se hmm already diye hue update ko abort kr ske and higher priority wala update phle kr saake 

So that React's core algorithm is called Fibre.

Fiber:  React's internal architecture that implements reconciliation and schedules rendering work



Interview ques: 
So react mein abb virtual DOM use nhi hota hai --> true or false  

false, React still uses the Virtual DOM. Fiber is the internal architecture that makes React's rendering process more efficient.


Now let's connect all three concepts.
Concept         	Meaning
Virtual         DOM	JavaScript representation of UI
Reconciliation	 Determines what changed and what updates are needed
Fiber	        React ka internal system jo is reconciliation work ko manage aur schedule karta hai.
*/