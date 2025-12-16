import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import App from './components/App';
import Counter from './Counter';
import ShowHide from './ShowHide';
import NoArrow from './NoArrow';
import List from './List'; 



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

  <React.StrictMode>

    <App />

    <Counter />

    <ShowHide />

    <NoArrow /> 

    <List />

  </React.StrictMode> 

);

reportWebVitals();
