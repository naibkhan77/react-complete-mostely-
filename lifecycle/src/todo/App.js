import React, { Component } from 'react'
import List from './List'
import Reset from './Reset'
import Add from './Add';


export default class App extends Component {
    constructor() {
        super(); 
        this.state = { 
            tasks: [
                {"text": "Sabzi", " status": "incomplete"},
                {"text": "Pamper", "status": "incomplete"},
                {"text": "Tamater", "status": "incomplete"},
                {"text": "Shimla Mirch", "status": "complete"},
                {"text": "Nothing Special", "status": "incomplete"}]
        }
    }
    render() {
        return (
            <div>
                <h2>Total: {this.state.tasks.length}</h2>
                <h2>Complete: {this.state.tasks.filter(tasks => tasks.status === "complete").length}</h2>
                <h2 style={{color: 'red'}}>Incomplete: {this.state.tasks.filter(tasks => tasks.status === "incomplete").length} </h2>
                <Add /> 
                <List tasks={this.state.tasks} />
                <Reset /> 
            </div>
        )
    }
}
