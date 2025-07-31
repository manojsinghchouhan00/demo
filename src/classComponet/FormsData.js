import React, { Component } from 'react'
import '../App.css';
import style from "./form.module.css"
export default class FormsData extends Component {
    constructor() {
        super();
        this.state = {
            name: "",
            age: "",
            city: ""
        }
    }
    handleData(event) {
        event.preventDefault();
        console.log("handleData() ", this.state)
    }

    
    render() {
        // let myStyle = {
        //     backgroundColor: "green",
        //     color: "red"
        // }
        // style={myStyle}
        return (
            <form >
                <h1 style={{ backgroundColor: "black", color: "white" }}>This is a User form</h1>
                <p>
                    This is a para text in react js.
                </p>
                <h2 className={style.first}>This is a Heading 2 with Css module -- class</h2>
                <h2 id={style.one}>This is a Heading 2 with Css module --  id</h2>

                <label htmlFor='name'>Name : </label>
                <input type='text' value={this.state.name} id='name' onChange={(event) => this.setState({ name: event.target.value })}></input> <br /><br />

                <label htmlFor='age'>AGE</label> :
                <input type='number' placeholder='Enter your Age' value={this.state.age} id='age' onChange={(e) => this.setState({ age: e.target.value })}></input> <br /><br />

                <select>
                    <option value={"abc"}> TVS</option>
                    <option value={"abc"}> Hero</option>
                    <option value={"abc"}> HOnda</option>
                    <option value={"abc"}> Maruti</option>
                </select>
                <input  />

                <label htmlFor='city'>CITY</label> :
                <input type='text' value={this.state.city} id='city' onChange={(e) => this.setState({ city: e.target.value })} placeholder='Enter city'></input>

                <button onClick={(event) => this.handleData(event)}>click</button>
            </form>
        )
    }
}
