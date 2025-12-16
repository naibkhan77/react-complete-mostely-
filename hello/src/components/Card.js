import React, { Component } from "react";
// when we import by the help of npm 
// import {Button} from 'sematic-ui'; 

export default class Card extends Component {
    // contructor call when we make object 
    constructor(props) {
        super(props) // parent class ke constructor ko call karkay hum wos ko props pass kar rahee hai 
    }

    render() {
        
        return (
            <div className="ui card">
                <div className="image">
                    <img src={this.props.image} />
                </div>
                <div className="content">
                    <a className="header">{this.props.name1}</a>
                    <div className="meta">
                        <span className="date">{this.props.joined}</span>
                    </div>
                    <div className="description">
                        {this.props.desc}
                    </div>
                </div>
                <div className="extra content">
                    <a>
                        <i className="user icon"></i>
                        {this.props.noOfFriend} Friends..
                    </a>
                </div>
            </div>
        )
    }
}







