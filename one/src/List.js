import React, { Component } from "react";
import axios from 'axios';
export default class List extends Component {

    constructor() {
        super();
        this.state = {
            users: []
        }
    }
    render() {
        const loadData = async () => {

            const {data} = await axios.get("https://api.github.com/users")
            console.log(data );
            
                this.setState({
                    users: data
                })
        }

        return (
            <div>
                <ol>
                    {
                        this.state.users.map((m, i ) => {
                            return <li key={i}>{m.node_id} - <img src={m.avatar_url} alt={m.login} /> </li>
                        })
                    }
                </ol>

                    <button onClick={loadData}>Fetch</button>

            </div> 
        )
    }
}
