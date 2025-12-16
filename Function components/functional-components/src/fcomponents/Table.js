import React, {useState, useEffect} from 'react'
import axios from 'axios'; 
import './Tables.css'; 



const Table = () => {

    const [users, setUsers] = useState([]); 

    useEffect(() => {
        const loadData = async () => {

            const {data} = await axios.get("https://api.github.com/users");

            setUsers(data)

        }
        loadData();
    },[users])

    return (
        <div className='tables-container'>
            <ul>
                {users.map (users => {
                   return <li key={users.id} className='user-item'> {users.login}</li>
                })}
            </ul>
        </div>
    )
}

export default Table