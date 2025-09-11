import React, { useContext, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
const root1 = ReactDOM.createRoot(document.getElementById('root1'));
// import { useState } from 'react';

const context1 = React.createContext();
const context2 = React.createContext();

function ComponentZ(){
  const context1 = useContext(context1)
  const context2 = useContext(context2)
  return(
    <div>
    <h1>Component Z contex1 {context1}</h1>
    <h1>Component Z contex2 {context2}</h1>
    </div>
  )
}
function ComponentX(){
  return(
    <div>
    <h1>Component X</h1>
          <ComponentZ />
    </div>
  )
}

function ComponentY(){
  return(
    <div>
      <h1>Component Y</h1>
        <ComponentX />
    </div>
  )
}

function App1(){
  return(
    <div>
      <context1.Provider value ={'harman Team'}>
        <ComponentX></ComponentX>
      </context1.Provider>
    </div>
  )
}

var ele1 = <App1 />
root.render(ele1)





root1.render(ele1)
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

