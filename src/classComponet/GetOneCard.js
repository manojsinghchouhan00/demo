import React, { Component } from 'react';

export default class GetOneCard extends Component {
    constructor() {
        super();
        this.state = {
            firstName: "",
            lastName: "",
            loginId: "",
            password: "",
            roleId: ""
        };
        this.id = window.location.pathname.split("/")[2]; // Get user ID from URL
    }

    componentDidMount() {
        if (this.id) {
            this.getUser();
        }
    }

    // GET user by ID
    getUser = () => {
        fetch(`https://manraj-ors-1.onrender.com/user/${this.id}`)
            .then(res => res.json())
            .then(data => {
                this.setState({
                    firstName: data.firstName || "",
                    lastName: data.lastName || "",
                    loginId: data.loginId || "",
                    password: data.password || "",
                    roleId: data.roleId || ""
                });
            })
            .catch(err => console.error("GET error:", err));
    };

    // POST (Create)
    handleCreate = () => {
        fetch(`https://manraj-ors-1.onrender.com/user`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(this.state)
        })
            .then(res => res.json())
            .then(data => {
                console.log("Created:", data);
                alert("User created successfully!");
            })
            .catch(err => console.error("POST error:", err));
    };

    // PUT (Update)
    handleUpdate = () => {
        fetch(`https://manraj-ors-1.onrender.com/user/${this.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(this.state)
        })
            .then(res => res.json())
            .then(data => {
                console.log("Updated:", data);
                alert("User updated successfully!");
            })
            .catch(err => console.error("PUT error:", err));
    };

    handleSubmit = () => {
        if (this.id) {
            this.handleUpdate()
        } else {
            this.handleCreate()
        }
        window.location.pathname = "/aboutclass";
    };


    render() {
        return (
            <div className="container mt-5">
                <h2 className="mb-4">User Form</h2>
                <form>
                    <div className="mb-3">
                        <label className="form-label">First Name</label>
                        <input type="text" className="form-control" name="firstName" value={this.state.firstName} onChange={(e) => this.setState({ firstName: e.target.value })} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Last Name</label>
                        <input type="text" className="form-control" name="lastName" value={this.state.lastName} onChange={(e) => this.setState({ lastName: e.target.value })} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Login ID</label>
                        <input type="email" className="form-control" name="loginId" value={this.state.loginId} onChange={(e) => this.setState({ loginId: e.target.value })} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input type="password" className="form-control" name="password" value={this.state.password} onChange={(e) => this.setState({ password: e.target.value })} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Role ID</label>
                        <input type="text" className="form-control" name="roleId" value={this.state.roleId} onChange={(e) => this.setState({ roleId: e.target.value })} />
                    </div>

                    <div className="d-flex gap-3">
                        <button type="button" className="btn btn-success" onClick={this.handleSubmit}>submit</button>
                    </div>
                </form>
            </div>
        );
    }
}
