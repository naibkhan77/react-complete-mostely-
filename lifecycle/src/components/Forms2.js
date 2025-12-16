// import React, { Component } from 'react'

// export default class Forms2 extends Component {
//     constructor() {
//         super();
//         this.handleSubmit = this.handleSubmit.bind(this);
//         this.handleChange = this.handleChange.bind(this);
//         this.state = {
//             keyword: ''
            
//         }
//     }

//     handleSubmit(e) {
//         e.preventDefault();
//         console.log(this.state.keyword);   
//     }

//     handleChange(e) {
//         this.setState({
//            keyword: e.target.value
//         })             
//     }

//     render() {
//         return (
//             <div>
//                 <form onSubmit={this.handleSubmit}>
//                     <input 
//                         type="text" 
//                         name="search"
//                         id="search"
//                         onChange={this.handleChange}
//                         value={this.state.keyword}
//                     />
//                     <button id='searchBtn'>Search</button>
//                 </form>
//             </div>
//         )
//     }
// }
