import { Component, memo } from "react";

class HomeClass extends Component {
    constructor() {
        super()
        this.state = {
            name: "Ajay singh",
            age: 10,
            data: []
        }
    }

    // fetch("url")
    // .then((res)=>res.json())
    // .then((result)=>console.log(result));

    componentDidMount() {
        fetch("https://jsonplaceholder.typicode.com/todos").then((res) => res.json()).then((result) => {
            // console.log(result)
            this.setState({ data: result })
        })
    }

    render() {
        console.log("Render :", this.props)
        return (
            <div className="display-flex container-sm">
                <h2 className="text-danger"> {this.props.count} This is a react Home Class component {this.state.name}, age : {this.state.age}</h2>
                {
                    this.state.data.map((item, i) => {
                        // console.log("map :",i , item);
                        return(
                            <p className="bg bg-warning d-inline-block ">Data of Api : i : {i} , id :{item.id} , userid {item.userId} CompleteTask : {item.completed? "True" : "False" } , Title : {item.title} </p>
                        )
                    })
                }
            </div>
        )
    }
}

export default HomeClass;