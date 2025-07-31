import React, { Component } from 'react'

export default class LifeCycleMethod extends Component {
    constructor() {
        super();
        this.state = {
            name: "Ajay singh",
            age: 50,
            count: 0
        }
        console.log("COnstructor");
    }
    static getDerivedStateFromProps(props, state) {
        console.log("Get derived state from props", props, state)
        return props
    }
    componentDidMount() {
        console.log("CDM")
    }

    shouldComponentUpdate() {
        console.log("Should update");
        return true
    }

    getSnapshotBeforeUpdate(props, state) {
        console.log("Get snapshot...", props, state);
        return null
    }

    componentDidUpdate() {
        console.log("CDU")
    }

    componentWillUnmount() {
        // alert("You are removed")
        let a = window.confirm("Aare you remove from the web page")
        console.log(a)

        if (!a) {
            window.location.pathname = "lcm"
        }

    }

    render() {
        console.log("Render...")
        return (
            <div>
                <h1>Life cycle method in class component {this.state.name}. age : {this.state.age}.</h1>

                <button onClick={() => this.setState({ age: 80 })}>Click</button>
                <button onClick={() => this.setState({ count: this.state.count + 5 })}>Count {this.state.count}</button>
            </div>
        )
    }

}
