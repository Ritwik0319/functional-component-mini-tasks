import { useState } from "react";
import "./index.css";

function CharCounter() {
    const [text,setText]=useState("")
    const handlechange=(event)=>{
        setText(event.target.value)
    }
    return (
        <div className="char-counter">
            <h1>Character Counter</h1>
            <input 
                type="text" 
                placeholder="Enter text to count characters..." 
                value={text} 
                onChange={handlechange}
                className="char-counter-input"
            />
            <div className="char-counter-result">
                Character Count: <span className="char-counter-count">{text.length}</span>
            </div>
        </div>
    )
}
export {CharCounter}