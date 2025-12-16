import React, { Component } from 'react'

export default class NoArrow extends Component {

    constructor() {
        super();
        this.state = {
            id: 0
        }
        this.change = this.change.bind(this); // in simple function we use this line 
    }

    change() {
        this.setState({
            id: 100
        });
    }

    render() { 
        // here simple function is a big problem that's why we use arrowFunction
        function change() {
            this.setState({
                id: 100
            })
        }
        return (
            <div>
                <h1>{this.state.id}</h1>
                <button onClick={change}>Click</button>
            </div>
        )
    }
}