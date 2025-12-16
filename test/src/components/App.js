import React, { Component } from "react";
import Image from "./Image";
import Details from "./Details";

export default class App extends Component {
  render() {
    return (
      <div>
        <Image 
          url="https://randomuser.me/portraits/men/11.jpg"
        
        />

        <Details 
          para="Any text"
          buttonText="Click Me" 

        />
      </div>
    );
  }
}
