import React,{useContext, useEffect, useState} from 'react'
import { userData } from '../App';

export default function AboutFun() {

        const [count, setCount, names, setNames] = useContext(userData)

    

    // let [count,setCount] = useState(50)
    let [name,setName] = useState("Anisha");
    
    // useEffect("ARROW function","Dependency")
    
    // Run Multiple time Like  update state , mount compnent...
    // useEffect(()=>{
    //     console.log("Use effect without optional parameter")
    // })

    // Run only one time when Component is mount 
    // useEffect(()=>{
    //     console.log("Use effect without optional parameter")
    // },[])

     // When a dependency is update call Useeffect
     useEffect(()=>{
        console.log("Use effect without optional parameter")
    },[name,count])

    // 

    return (
        <div>
            <h2>Count is globly manage : {count} .This is a react Home Function component : USE EFFECT HOOK'S  My name is : { name}</h2>
            <button onClick={()=>setCount(count-1)} >Count : {count}</button>
            <button onClick={()=>setName("Monika")} >Chnage name</button>
            <button onClick={() => setNames("Khushi😍")}>{names}</button>
        </div>
    )
}
