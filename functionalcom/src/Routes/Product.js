import React from 'react'
import {useParams, useNavigate} from 'react-router-dom'
const Product = () => {
    const {pid} = useParams();
    const navigation = useNavigate();
    return (
        <div>Product no : {pid}
        <p>The product id is ={pid}</p>   
        {/* this is inline style */}
        <button style={{width: 100, height: 100, backgroundColor: "red", color: "whire"}} onClick={() => {
            navigation("/")
        }}>Back</button>     
        </div>
        
    )
}

export default Product