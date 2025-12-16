import React from 'react';
import './home.css';
import  {Component} from 'react';  

class home extends Component
{ // reder return jsx
    render() {
        return (
            <div>
                <p className="abc">this is para in a home component </p>
                 <button className="btn btn-outline-dark">Click</button>
                <br /> <br /> 
                 <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquam expedita placeat, nesciunt fugit rem inventore, voluptatibus laborum provident saepe quas dignissimos officia explicabo? Laudantium eum pariatur tempora quod rerum suscipit.</p>


            </div>

        );
    }
}

export default home; 






