import React, { Component } from 'react';

export default class NoArrow extends Component {
    constructor() {
        super();

        this.state = {
            id: 0
        }

        // Binding the change function to the component instance
        this.change = this.change.bind(this);
    }

    // Define the change method outside of the render method
    change() {
        this.setState({
            id: 100
        });
    }

    render() {
        return (
            <div>
                <h1>{this.state.id}</h1>
                <button onClick={this.change}>Click</button>
            </div>
        )
    }
}