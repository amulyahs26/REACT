import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
const root1 = ReactDOM.createRoot(document.getElementById('root1'));
// import { useState } from 'react';

function Myform(){

  const [name, setName] = useState("Amulya");
  var handleSubmit = (event)=>{
    event.preventDefault();
    console.log("Changes Name" + name)
    console.log("1111")
  }

  return(
    <form onSubmit={handleSubmit}>
      <label>Enter your Name</label>
      <input type='text' value={name} onChange={(e)=>setName(e.target.value)}></input>
      <input type='submit'></input>
    </form>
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

