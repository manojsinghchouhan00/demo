import React, { useReducer } from 'react'

function reducer(state, action) {
    console.log(state, action)
    if (action.type === "inc") {
        return state + 10
    }
    if (action.type === "dec") {
        return state - 10
    }
    throw Error("Unknown error ", action.type);
}

export default function UseReducerHooks() {
    let iniVal = 0
    const [state, dispatch] = useReducer(reducer,iniVal)
    return (
        <div>
            <h1>Reducer hooksF  " {state}</h1>
            <button onClick={()=>dispatch({type : "inc"})}>incriment</button>
            <button onClick={()=>dispatch({type : "dec"})}>decriment</button>
            <button onClick={()=>dispatch({type : "multi"})}>Multiplyyy</button>
        </div>
    )
}
