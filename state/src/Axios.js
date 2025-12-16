import React, { Component } from 'react'; 
import axios from 'axios'; 

export default class Axios extends Component {
    constructor() {
        super();

        this.state = {
            list: []
        }
    }
    render() { 
        const loadData = async () => {

            const {data} = await axios.get('https://api.github.com/users')
            this.setState({
                list: data
                
            })
                        
            
        }

        return (
            <div>
                <ol>
                    {
                        this.state.list.map((m, i) => {
                            <li key = {i}>
                                {m.login}                                
                            </li>
                        })
                    }
                </ol>
                <button onClick={loadData}>Fetch</button>
            </div>
        )
    }
}
