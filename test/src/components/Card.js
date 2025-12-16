import React, {Component} from 'react'; 


class Card extends Component {
    constructor(props){
        super(props);

        this.state={
            arr: 0
        }

    }
    
    render() { // rebder return jsx 
        console.log(this.props.name);

        const array = [1, 5, 3, 12, 13, 9, 4, 20]

        return (
            // Now how to reuseable this card 

            <div className="ui card">
            <div className="image">
            <img src="https://randomuser.me/portraits/women/12.jpg" />
            </div>
            <div className="content">
            <a className="header">{this.props.image}</a>
            <div className="meta">
            <span className="date">{this.props.joined}</span>
            </div>
            <div className="description">
            {this.props.description}
            </div>
            </div>
            <div className="extra content">
            <a>
            <i className="user icon"></i>
            {this.props.noOfFriend} Friends
            </a>
            </div>
            </div>
        )
    }
}

export default Card; 
