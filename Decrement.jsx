Decrement.jsx
import { useState } from 'react'
import './decrement.css'
export default function Decrement()
{
    const [counter,setcounter]=useState(100)
        const onDncrement=()=>{
            setcounter(counter-1)
        }
        return(
            <>
            <div className="container2">
            <div className="box">
                <h2>{counter}</h2>
                <button onClick={onDncrement}>Decrement</button>
            </div>
        </div>

            </>
        )
}