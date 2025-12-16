import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import reportWebVitals from './reportWebVitals';

import Card from './components/Card';

const rootElement = document.getElementById('root');

ReactDOM.render(
  <React.StrictMode>
    <Card 
      image="https://randomuser.me/portraits/men/22.jpg"
      name1="lubna"
      joined="joined in 2013" 
      desc="Kristy is an artist living in New York"
      noOfFriend="14"
    /> 

    <Card 
      image="https://randomuser.me/portraits/women/21.jpg"
      name1="Hina"
      joined="joined in 2018" 
      desc="Kristy is an artist living in los Anglis"
      noOfFriend="0"
    /> 


  </React.StrictMode>,
  rootElement
);

reportWebVitals();
