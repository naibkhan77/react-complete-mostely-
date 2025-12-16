import React, { Component } from 'react'

export default class Details extends Component {
    constructor(props){
        super(props)
    }
    render() {
        const t = 110; 
        return (
            <div>
                {/* conditional rendering  */}

                {/* {t === 100 ? <p>{this.props.para}</p> : <p></p>} */}

                {/* some easy way if else short cut  */}

                {(t > 100) && <p>test... </p>}


                <button>{this.props.buttonText}</button>
            </div>
        )
    }
}
