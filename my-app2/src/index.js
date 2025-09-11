import React, { useContext, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
// import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
const root1 = ReactDOM.createRoot(document.getElementById('root1'));
// import { useState } from 'react';

class A extends React.Component{
  constructor(props){
    console.log("Inside constructor")
    super(props)
    this.state= {
      xx1:"yellow"
    }
  }
  // static getDeivedstateFromProps(props, state){
  //   console.log("3333")
  //   // return {xx1:"BBBB"}
  //   return {xx1:props.color}

  // }
    shouldComponentUpdate(){
      console.log("Inside shouldComponentUpdate")
      return true;
      //return false;
    }
    getSnapshotBeforeUpdate(preProps, preStat){
      document.getElementById("div1").innerHTML="State before update" + preStat.xx1
      return preStat;
    }

    componentDidUpdate(){
      document.getElementById("div2").innerHTML = "State after update 22222" + this.state
      
    }
    componentDidMount(){
      console.log("Inside component did mount")
      setTimeout(() =>{
        this.setState({xx1:"pURPLE"})
      },5000)
    }
    changeValue = ()=>{
      this.setState({xx1:"Blue"})
    }
    render(){
      console.log("inside render")
      return(
      <div><h1>This is example class component state variable {this.state.xx1} </h1>
      <button type='button' onClick={this.changeValue}>Change value</button>
      </div>
      )
    }
  }

var ele1 = <A color='red' />
root.render(ele1)

  // root.render(
  //   <React.StrictMode>
  //     <App />
  //   </React.StrictMode>
  // );

  // If you want to start measuring performance in your app, pass a function
  // to log results (for example: reportWebVitals(console.log))
  // or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

