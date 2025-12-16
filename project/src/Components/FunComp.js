import React, {useState} from 'react'

const FunComp = () => {
    const [counter, setCounter] = useState(0); 

    const Plus = () => {
        setCounter(counter + 1); 
        setCounter(counter => counter + 1) // increament 2  
    }

    const Minus = () => {
        setCounter(counter - 1)
    }

    const Restart = () => {
        setCounter(0)
    }

    return (
        <div>
            <h2>Counter: {counter}</h2>
            <button onClick={Plus}>plus</button>
            <button onClick={Minus}>Minus</button>
            <button onClick={Restart}>Restart</button>
        </div>
    )
}

export default FunComp