import React, { Component } from 'react';

export default class Counter extends Component {
    constructor(props){
        super(props);
        this.state = {
            num: 0
        }
    }
    render() {
            // we use seState component only in class component 
            // an functional component we din't use it 

        const  plus = () => {
            // setState hamesha aap se 1 object receive karta hai 
            this.setState({
                num: this.state.num + 1
            })
        }
          const minus = () => {
            this.setState({
                num: this.state.num -1
            })
         }

         const reset = () => {
            this.setState({
                num: 0 
            })
         }

        
        return (
            <div>
                <h1>Count: {this.state.num}</h1>
                <button onClick={plus}>plus</button>
                <button onClick={minus}>minus</button>
                <button onClick={reset}>reset</button>
                
               
            </div>
        )
    }
}


