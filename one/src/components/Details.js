import React, { Component } from 'react'

export default class Details extends Component {
    constructor(props){
        super(props)
    }
  render() {
    const t = 1001; 
    return (
      <div>
        {/* conditional rendering  */}
        {/* {t === 100 ? <p>{this.props.para}</p> : <p></p>} */}

        {/* without using if else we use conditional rendering */}
        {(t > 100) && <p>Test...</p>}


        <p>{this.props.para}</p>
        <button>{this.props.buttonText}</button>
      </div>
    )
  }
}
