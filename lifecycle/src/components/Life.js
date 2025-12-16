import React from 'react'; 
import axios from 'axios'; 

export default class Life extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            num: 0,
            users: [] // Initialize users as an empty array
        };
        this.change = this.change.bind(this);
    }

    async componentDidMount() {
        try {
            const { data } = await axios.get('https://api.github.com/users'); 
            this.setState({
                users: data
            });
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    }

    componentDidUpdate() {
        console.log('component did update');
    }

    componentWillUnmount() {
        console.log('component will unmount');
    }

    change() {
        this.setState({
            num: Math.floor(Math.random() * 100)
        });
    }

    render() {
        return (
            <div>
                <ul>
                    {this.state.users.map(user => (
                        <li key={user.id}>{user.login}</li>
                    ))}
                </ul>
            </div>
        );
    }
}
