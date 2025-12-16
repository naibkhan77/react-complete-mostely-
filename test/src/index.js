import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import List from './List';
import Card from './components/Card';
import Card2 from './Card2';
import App from './components/App';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
{/* 
    <List/> */}

    {/* <Card
      imag="https://randomuser.me/portraits/women/12.jpg"
      name="uzma"
      joined="joined in 2013"
      description="Kristy is an art director living in New York."
      noOfFriend="40"
    /> */}

    {/* <Card2 
      title="this is a title" 
      buttonText="Click me"
    /> */}

    <App />

    
    
  </React.StrictMode>
);

reportWebVitals();
