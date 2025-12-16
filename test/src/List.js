import React, { Component } from "react";
import axios from 'axios';
import Home from './components/Home'

export default class Counter extends Component{
    constructor(){
        super();
        this.state = {
            users: []
        }
    }
    render() {
        const loadData = async () => {
            
            const {data} = await axios.get("https://fakestoreapi.com/products")
            // console.log(data);
            
            
            this.setState({
                users: data 
            })

            
        }
        return(
            <div>
                {/* <ol>
                    {
                        this.state.users.map((m, i) => 
                        <li key={i}>{m.description} - <img src={m.avatar_url} alt={m.login} /> 
                        </li> 
                        )
                    }
                </ol> */}
                <Home users={this.state.users} />
                <button onClick={loadData}>Fetch</button>
            </div>
        )
    }
}

