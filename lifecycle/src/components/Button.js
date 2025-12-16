import React, { Component } from 'react'

export default class Button extends Component {
    constructor(props) {
        super(props);
    }

    buttonClick = () => {
        this.props.change(500)
        
    }

    render() {
        return (
            <div>
                <button onClick={this.buttonClick}>Change number</button>
            </div>
        )
    }
}