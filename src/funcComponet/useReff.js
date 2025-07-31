import React, { useEffect, useRef, useState } from 'react'

export default function UseReff() {

    const [count, setCount] = useState(100)
    // let num = 0;
    let num = useRef(0)
    let inpRef = useRef(0)
    useEffect(() => {
        // num += 10;
        // console.log(num);

        num.current += 10
        console.log(num.current)
    })
    function abc() {

        console.log("Fn abc")
        // inpRef.current.style.background = "red";
        inpRef.current.focus()

    }

    return (
        <div>
            <h1>{count} This is a Useref hooks : -  {num.current} </h1>
            <input type='text' ref={inpRef} onFocus={() => abc()}></input>
            <button onClick={() => setCount(count + 10)}>Click</button>
        </div>
    )
}
