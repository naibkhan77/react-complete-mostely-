// import {useState} from 'react'
import React from 'react';
import { Button } from 'semantic-ui-react'; // component start capital words html button is tag

const Body = ({id, title, desc}) => {
    return (
        <div>
            {/* this is a stander way a destracture */}

            <h1>ID: {id}</h1>
            <h1>Title: {title}</h1>
            <h1>Description: {desc}</h1>
            <Button secondary>Click</Button> 
            {/* this is not a normal button this is a component button */}
        </div>
    )
}

export default  Body; 