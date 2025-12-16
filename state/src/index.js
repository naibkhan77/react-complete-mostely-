import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Counter from './Counter';
import ShowHide from './ShowHide';
import NoArrow from './NoArrow';
import List from './List'; 
import Api from './Api'
import Axios from './Axios';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />

    {/* <Counter />  */}

    {/* <ShowHide /> */}

    {/* <NoArrow />  */}

    {/* <List />  */}

    {/* <Api />  */}

    <Axios /> 

  </React.StrictMode>
);



reportWebVitals();




