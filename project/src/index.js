import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import reportWebVitals from './reportWebVitals';

import FunComp from './Components/FunComp'; 
// import Table from './Components/Table';
import Javascript from './Javascript'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

    {/* <Table /> */}
<br />
    <FunComp />

    <Javascript />

   

  </React.StrictMode>
);


reportWebVitals();
