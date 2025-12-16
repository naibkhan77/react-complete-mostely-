import React, { Component } from 'react'

export default class Todo extends Component {
    constructor() {
        super(); 

        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleChange = this.handleChange.bind(this);
        this.handleReset = this.handleReset.bind(this); 

        this.state = {
            item: "", 
            list: ['Item1', 'Item2',]
        }
    }
    handleChange(e) {
        this.setState({
            item: e.target.value
        })
    }
    // TODO 
    // keybord integeration, deletion, search 
    handleSubmit(e) {
        e.preventDefault(); 
        if(this.state.item === '') {
            alert("Empty item is not allowed ")
        }
         else if(this.state.list.indexOf(this.state.item) < 0) {
            this.setState({
                list: this.state.list.concat(this.state.item),
                item: '' // Clear input field 
            })
        } else {
            alert("Item is already in the list")
        }
    }

    handleReset(e) {
        e.preventDefault(); 
        this.setState({
            list: []
        })
    }
    
    render() {
        return (
            <div>
                <form onSubmit={this.handleSubmit}>
{/* this input filed value come form state */}
                    <input 
                        type="text" 
                        id='item'
                        name="item"
                        value={this.state.item}
                        onChange={this.handleChange}
                        
                    />
                    <button>Add</button>
                    <br /> 
                    <button onClick={this.handleReset}>Reset</button>
                </form>
                <ol>
                    {
                        this.state.list.map((i, k) => {
                            return <li key={k}>
                                {i}
                            </li>
                        })
                    }
                </ol>
            </div>
        )
    }
}
