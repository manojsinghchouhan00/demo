import { Component } from "react";

class Data extends Component {
    constructor() {
        super();
        this.state = {
            name: "Nitin",
            age: 27,
            data: [],
        };
        console.log("Constructor")
    }

    getData() {
        fetch("https://fakestoreapi.com/products")
            .then((response) => response.json())
            .then((result) => {
                this.setState({ data: result });
            });
    }

    componentDidMount() {
        this.getData()
    }

    static getDerivedStateFromProps() {
        console.log("Get derived state from props")
        return null
    }

    render() {
        console.log("Render...")
        return (
            <>
                <h3>This is data class : {this.state.name}</h3>
                <button onClick={()=>this.setState({name :"Guruji"})}>Click</button>
                <div className="overflow-auto">
                    <table className="table table-bordered table-hover table-striped table-dark">
                        <thead>
                            <tr>
                                {/* <th rowSpan="2">S.No</th> */}
                                <th rowSpan="2">User ID</th>
                                <th rowSpan="2">Photo</th>
                                <th rowSpan="2">Price</th>
                                <th colSpan="2">Rating</th>
                                <th rowSpan="2">Title</th>
                                <th rowSpan="2">Description</th>
                                <th rowSpan="2">Status</th>
                            </tr>
                            <tr>
                                <th>Rate</th>
                                <th>Count</th>
                            </tr>
                        </thead>
                        <tbody>
                            {this.state.data.map((item, i) => (
                                <tr key={item.id}>
                                    {/* <td>{i + 1}</td> */}
                                    <td>{item.id}</td>
                                    <td>
                                        <img className="w-100 rounded-circle" id="img" src={item.image} alt="product" />
                                    </td>
                                    <td>{item.price}</td>
                                    <td>{item.rating.count}</td>
                                    <td>{item.rating.rate}</td>
                                    <td>{item.title}</td>
                                    <td>
                                        {item.description.split(" ").slice(0, 10).join(" ") + "..."}
                                    </td>

                                    <td>{item.completed ? "Done" : "Progress"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </>
        );
    }
}

export { Data };



// let data = [
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
//     {},
// ]

// console.log(data)