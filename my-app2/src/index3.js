import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
const root1 = ReactDOM.createRoot(document.getElementById('root1'));
// import { useState } from 'react';

function Myform(){
  const[count,setCount] = useState(0);
  const[cal,setCal] = useState(0);

useEffect(() =>{
  setCal(()=>count*2)
},[count])


  return(
<div>
      <p>Counter {count}</p>
      <button onClick={()=>{setCount(count + 1)}}>Click</button>
      <button onClick={()=>{setCount(0)}}>Reset</button>
      <p>This is Cal val {cal}</p>
      
</div>
  )
}

var ele1 = <Myform/>
root1.render(ele1)
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

