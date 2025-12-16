import React, {Component} from 'react'; 

export default class Card2 extends Component {

    render() {

        // const style = {
        //     color: 'red', 
        //     background: "blue"
        // }
        
        return(
            <div>
                {/* for styling we use double {{}} one for object */}
                <p>{this.props.title}</p>
                <button >{this.props.buttonText}</button>
            </div>
        ) 
    }
}

