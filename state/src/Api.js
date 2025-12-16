import React, { Component } from 'react'

export default class Api extends Component {
    constructor() {
        super();
        this.state = {
            list: []
        }
    }
    render() {

        const loadData = () => {
            fetch("https://api.github.com/users")
            .then(json => {
                return json.json(); 
            })
            .then(data => {
                this.setState({
                    list: data
                })
            })
        }

        return (
            <div>
                <ol>
                    {
                        this.state.list.map((m, i) => {
                            return(
                                <li key={i}>
                                    {m.login} - <img src={m.avatar_url} alt={m.login} />
                                </li>
                            )
                        })
                    }
                </ol>

                <button onClick={loadData}>Fetch </button>
            </div>
        )
    }
}
