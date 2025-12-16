import React,  { Component } from "react";
import "./home.css";
class Home extends Component {

    // render is a function indise in a components 
    render() {
        return(
            <div>
                <p className="abc">This is a para in home component</p>
                <button className="btn btn-info">Click</button>
            </div>
        );
    }
}
export default Home;




