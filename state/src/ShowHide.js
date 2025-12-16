import React, { Component } from 'react';

export default class ShowHide extends Component {
    constructor() {
        super();
        this.state = {
            label: "hide",
            status: true

        };
    }

    render() {

        return (
            <div>

                {/* ternary operator */}
                {/* { this.state.label === 'hide' ? <h1>Hello world this is naib</h1> : <h1></h1>}
                <button>Click</button> */}

                {/* this is from chat gtp */}

                {/* {this.state.label === 'hide' && <h1>some text that needs to be a longer text</h1>}
                <button onClick={() => {
                    this.setState({
                        label: this.state.label === 'hide' ? 'show' : 'hide'
                    });
                }}>{this.state.label}</button> */}

                {this.state.status && <h1>Hello this is from sir video we will try </h1>}

                <button onClick={() => {
                    this.setState({
                        lebel: "show",
                        status: !this.state.status
                    })
                }}>{this.state.label}</button>


            </div>
        )
    }
}