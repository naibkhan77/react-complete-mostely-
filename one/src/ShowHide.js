import React, {Component} from 'react'; 

export default class ShowHide extends Component {
    constructor() {
        super(); 
        this.state = {
            label: "hide",
            status: true,

        }
    }
    render() {
        return(
            <div>
                {this.state.status && <h1> that text all about React </h1> }

                <button onClick={() => {
                    this.setState({
                        label: "show",
                        status: !this.state.status
                    })
                }}>{this.state.label}</button>

                

            </div>
        )
    }
}