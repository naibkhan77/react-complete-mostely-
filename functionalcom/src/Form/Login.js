    import React, {useState} from 'react'

    const Login = () => {
        const [username, setusername] = useState("");
        const [Password, setpassword] = useState("");
        return (
            <div>            
                <form >
                    <input 
                        type="text"  
                        id="username"
                        name="username"
                        value={username} 
                        onChange={e => setusername(e.target.value)}                               
                    />
                    <input 
                        type="password" 
                        id="password"
                        name="password"
                        value={Password}      
                        onChange={e => setpassword(e.target.value)}                              
                    />
                </form>
            </div>
        )
    }

    export default Login