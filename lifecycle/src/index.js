import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';

// import App from './App';
import reportWebVitals from './reportWebVitals';
import Life from './components/Life'; 
import Events from './components/Events';
import Forms from './components/Forms';
import Counter from './components/Counter';
import Todo from './components/Todo';
import OneWayTraffic from './components/OneWayTraffic';
import App from './todo/App';
import Design from './Project/Design'


const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(

  <React.StrictMode>

    {/* <App />

    <Life />

    <Events /> */}

    {/* <Forms />  */}

    {/* <Counter />   */}

    {/* <Todo /> */}

    {/* <OneWayTraffic /> */}

    {/* <App />  */}
    
    <Design /> 

  </React.StrictMode>

);


reportWebVitals();
