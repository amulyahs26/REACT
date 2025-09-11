import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
const root1 = ReactDOM.createRoot(document.getElementById('root1'));
// import { useState } from 'react';

function A(props){
  return <h1>Hi Team, values of prop{props.name}</h1>
}

// const ele1 = <A x="AA"></A>
function B(){
  const name = "BBB"
  // const name2 =[ {x11:"1111",y11:"2222"} ]
  return(
      <>
      <h1> This is component B</h1>
      <ul>
        {name.map((xx)=> <A key={xx.x11} />)}
      </ul>
     
    </>
  )
}

const ele1 = <B />
root1.render(ele1)
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

