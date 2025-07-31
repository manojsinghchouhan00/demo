import React, { useContext, useState } from 'react';
import { userData } from '../App';



export default function HomeFun({ color }) {
    // Context api globly use this component
    const [count, setCount, names, setNames] = useContext(userData)

    // const [count, setCount] = useState(10);
    const [name, setName] = useState("Ajay");
    const [arr, setArr] = useState([10, 50, 60, 20, 30, 10]);
    const [state, setState] = useState({
        name: "Ram singh",
        age: 23,
        city: "Indore"
    });


    console.log("props ", color)

    return (
        <div>
            {/* <h2 style={{color :props.color}}> {name} : This is a react Home Function component Count :- {count} </h2> */}
            <h2 style={{ color: color }}> Count is globly manage : {count} . {name} : This is a react Home Function component Count :- {count} </h2>
            <p>My name is a : {state.name} and age is a {state.age} and i am live in {state.city}</p>
            <button onClick={() => setCount(count + 1)}>Incriment {count}</button>
            <button onClick={() => setNames("Smilly🤗")}>{names}</button>
            <button onClick={() => setState((pre) => {
                return { ...pre, name: "Mansingh" }
            })}>state</button>
        </div>
    )
}


// constructore(){
//     super();
//     this.state = {

//     }
// }

// use
// import : top of Component
// Inotialize hooks in main function
// // and use of Hokks


