import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import 'semantic-ui-css/semantic.min.css'
// import App from './App';
import reportWebVitals from './reportWebVitals';
// import 'bootstrap/dist/css/bootstrap.min.css';

import ProjectSamantic from './components/ProjectSamantic';
import SematicUi from './semanticUi/SematicUi';
import NavBar from './semanticUi/NavBar';
import Table from './semanticUi/Table'
import Cards from './semanticUi/Cards'



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

    {/* <App /> */}

    {/* <ProjectSamantic />  */}

    <NavBar /> 

    {/* <SematicUi />  */}
    <br />
    <Table /> 
    <br />
    <Cards /> 



  </React.StrictMode>
);


reportWebVitals();
