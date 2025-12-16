import React, { Component } from 'react'

export default class List extends Component {
    constructor() {
        super(); 
        this.state = {
            marks: [1, 2, 3, 5, 7, 9, 10, 98, 6, 3, 5]
        }
    }

    render() {
        return (
            <div>
                <p>Hello....</p>

                <ol>
                    {
                        this.state.marks.map((m, i ) => {
                            return (
                                <li key={i}> 
                                    {m}
                                </li>
                            )
                        })
                    }
                </ol>
                
            </div>
        )
    }
}


