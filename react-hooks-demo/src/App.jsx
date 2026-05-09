import { useState, useEffect } from "react"; 
function App() { 
const [count, setCount] = useState(0); 
useEffect(() => { 
console.log("Count updated:", count); 
}, [count]); 
return ( 
<div> 
<h1>React Hooks Demo</h1> 
<h2>Count: {count}</h2> 
<button onClick={() => setCount(count + 1)}> 
Increase 
</button> 
</div> 
); 
} 
export default App; 