import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
const root1 = ReactDOM.createRoot(document.getElementById('root1'));

class Car extends React.Component{
  constructor(props){
    super(props)
    this.state ={
      brand:"Brand1",
      Manufacturer:"Honda",
      x:"AAAA",
      y:"BBBB"
    };
  }

  changeVar=()=>{
    this.setState({x:"CCCCCC"})
  }
  fn =()=>{
    this.setState({Manufacturer:"Manu1"})
  }
  render(){

    return (
    <div>
    <h1>This is class Component example,Model {this.props.model},state values {this.state.brand}, Manufacturer {this.state.Manufacturer}, state values, x:{this.state.x}</h1>
    <h1>Second head</h1>
    <button type='button' onClick={this.changeVar}>Change value</button>
    <button type='button' onClick={this.fn}>Change Manufacturer</button>
    </div>
    )
  }
}
function Fn(props){
  return <h1>This is fucntion Component,Model value{ props.model}</h1>
}

var ele1 = <Car model="model1"/>
root.render(ele1)
root1.render(<Fn />)
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals

