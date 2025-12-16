import React, {useState, useEffect} from 'react'
import axios from 'axios';

const Table = () => {

    const [users, setUsers] = useState([]); 

    useEffect(() => {
        const loadData = async() => {
            const {data} = await axios.get('https://api.github.com/users');
            setUsers(data);
        }
        loadData();
    }, [users])

    return (

        <div>
            <ul>
                {
                    users.map((users) => {
                        return <li key={users.id}> {users.login}</li>
                    })
                    
                }
            </ul>
        </div>
    )
}

export default Table