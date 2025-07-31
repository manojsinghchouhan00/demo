import { Component } from 'react';
import { Button } from 'react-bootstrap';
import Form from 'react-bootstrap/Form';

class AddUser extends Component {
    constructor() {
        super();
        this.state = {
            firstName: "",
            "lastName": "",
            "loginId": "",
            "password": "",
            "roleId": "",
        }
    }

    handleForm() {
        console.log("handleForm", this.state);
        // fetch("url",{}).then().then()

        fetch('https://manraj-ors-1.onrender.com/user', {
            method: 'POST',
            body: JSON.stringify(this.state),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
            .then((response) => response.json())
            .then((json) => console.log(json)).catch(err => { console.log(err) });
    }


    // axios.post("url",this.state).then().catch()

    render() {
        return (
            <>

                <Form.Control value={this.state.firstName} onChange={(e) => this.setState({ firstName: e.target.value })} type="text" placeholder="ENter our first name" /> <br />
                <Form.Control value={this.state.lastName} onChange={(e) => this.setState({ lastName: e.target.value })} type="text" placeholder="ENter our last name" /> <br />
                <Form.Control value={this.state.loginId} onChange={(e) => this.setState({ loginId: e.target.value })} type="email" placeholder="ENter our email name" /> <br />
                <Form.Control value={this.state.password} onChange={(e) => this.setState({ password: e.target.value })} type="password" placeholder="ENter our password name" /> <br />
                <Form.Control value={this.state.roleId} onChange={(e) => this.setState({ roleId: e.target.value })} type="password" placeholder="ENter our Role id name" /> <br />

                <Button variant="success" onClick={() => this.handleForm()} >Submit</Button>

            </>
        );
    }

}

export default AddUser;