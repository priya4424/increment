import { useState } from 'react'
import './increment.css'
export default function Increment()
{
    const [counter,setcounter]=useState(0)
    const onIncrement=()=>{
        setcounter(counter+1)
    }
    return(
        <>
        <div className="container1">
            <div className="box">
                <h2>{counter}</h2>
                <button onClick={onIncrement}>Increment</button>
            </div>
        </div>
        </>
    )
}