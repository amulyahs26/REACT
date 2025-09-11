import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
const root1 = ReactDOM.createRoot(document.getElementById('root1'));
// import { useState } from 'react';

function Myform(){
  var sty= {
    color:"blue",
    backgroundColor:"green",
    fontFamily:"Sans-Serif"
  }

  return(
    <>
    <h1 style={sty}>Hi This is Head</h1>
    <p>This is Para</p>
    <p style={sty}>This is paragraph</p>
    <h1 style = {{backgroundColor:"red"}}>Heading</h1>
    <h1 className='testClss'>This is class level</h1>
    </>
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

