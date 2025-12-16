import React, { Component } from 'react'
import axios from 'axios'
export default class Forms extends Component {

    constructor( ) {
        super(); 
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleChange = this.handleChange.bind(this);
        this.state = {
            keyword: '', 
            results: []
        }
    }

    async handleSubmit(e) {
        e.preventDefault(); // this function  from react bydefault 
        const key = "EFBvyXzMGsakulguGiiqu2DXodMRxo3DFYH8wfgZ1yk";
        const term = this.state.keyword;

        const {data} = await axios.get(`https://api.unsplash.com/search/photos?client_id=${key}&query=${term}`)
        console.log(data);
                
        this.setState({
            results: data.results
        })        
    }
    handleChange(e) {
        this.setState({
            keyword: e.target.value
        })        
    }   
    render() {
        return (
            <div>
                <form onSubmit={this.handleSubmit}>
                <input 
                    type="text" 
                    name='search' 
                    id='search' 
                    onChange={this.handleChange}
                    value={this.state.keyword}
                />
                    <button id='searchBtn'>Search</button>
                </form>
                <div>
                    {                       
                            this.state.results.map(image => {
                             return  <img src={image.urls.thumb} />
                            })                 
                    }
                </div>
            </div>
        )
    }
}

