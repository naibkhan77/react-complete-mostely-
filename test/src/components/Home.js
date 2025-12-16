import React, { Component } from "react";
import "./Home.css";
export default class Home extends Component {
    constructor(props) {
        super(props);
    }

    render() {
        console.log(this.props.users);
        return (
            <div className="card-container">
                {this.props.users.map((m, i) => (
                    <div className="ui card">
                        <div className="image">
                            <img
                                src={`https://randomuser.me/portraits/men/${i}.jpg`}
                                alt={`User ${i}`}
                            />
                        </div>
                        <div className="content">
                            <a className="header">{m.title}</a>
                            <div className="meta">
                                <span className="date">{m.id}</span>
                            </div>
                            <div className="description">{m.description}</div>
                        </div>
                        <div className="extra content">
                            <a>
                                <i className="user icon"></i>$ {m.price}
                            </a>
                        </div>

                        <button style={{backgroundColor: 'blue', color: 'white'}}>Click here to visit</button>
                    </div>
                ))}
            </div>
        );
    }
}
