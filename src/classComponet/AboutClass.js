import React, { PureComponent } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

class AboutClass extends PureComponent {
    constructor() {
        super();
        this.state = {
            name: "Ajay Singh",
            age: 10,
            data: []
        };
    }

    componentDidMount() {
        this.apiCalling();
    }

    // Get all data from api
    apiCalling = () => {
        axios.get("https://manraj-ors-1.onrender.com/user")
            .then((res) => {
                this.setState({ data: res.data });
            })
            .catch((err) => {
                console.error("Error fetching data:", err);
            });
    };

    // Delete data from the server
    handleDelete(id) {
        console.log("Delete :",)
        fetch(`https://manraj-ors-1.onrender.com/user/${id}`, {
            method: 'DELETE'
        })
            .then(res => res.json())
            .then(data => {
                console.log("Deleted:", data);
                alert("User deleted successfully!");
                // If data delele from server Then call api calling method Threfor remove data from server so update
                //  this.state.date hence re-render the component And update JSX.
                this.apiCalling();
            })
            .catch(err => console.error("DELETE error:", err));
    };


    render() {
        console.log("Props received:", this.props);

        return (
            <div className="container mt-4">
                <h2>User List</h2>
                <p>Below is the list of users fetched from API:</p>

                <table className="table table-striped table-hover table-dark">
                    <thead>
                        <tr>
                            <th scope="col">S. No.</th>
                            <th scope="col">ID</th>
                            <th scope="col">First Name</th>
                            <th scope="col">Last Name</th>
                            <th scope="col">Login ID</th>
                            <th scope="col">Role ID</th>
                            <th scope="col">EDIT</th>
                            <th scope="col">DEL</th>
                        </tr>
                    </thead>
                    <tbody>
                        {this.state.data.length > 0 ? (
                            this.state.data.map((user, index) => (
                                <tr key={user.id || index}>
                                    <td>{index + 1}</td>
                                    <td>{user.id}</td>
                                    <td>{user.firstName}</td>
                                    <td>{user.lastName}</td>
                                    <td>{user.loginId}</td>
                                    <td>{user.roleId}</td>
                                    <td>
                                        <Link to={`/god/${user._id}`}>Edit</Link>
                                    </td>
                                    <td>
                                        <button type="button" className="btn btn-danger"
                                            onClick={() => this.handleDelete(user._id)}>
                                            DEL
                                        </button>

                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7">No users found or loading...</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        );
    }
}

export default AboutClass;
