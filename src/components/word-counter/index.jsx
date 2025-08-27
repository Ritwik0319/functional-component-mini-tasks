import { useState } from "react";
import "./index.css";

function WordCounetr() {
    const [text,setText]=useState("")
    const handlechange=(event)=>{
        setText(event.target.value)
    }
    return (
        <div className="word-counter">
            <h1>Word Counter</h1>
            <input 
                type="text" 
                placeholder="Enter text to count words..." 
                value={text} 
                onChange={handlechange}
                className="word-counter-input"
            />
            <div className="word-counter-result">
                <span className="count-label">Word Count:</span>
                <span className="word-count-display">
                    {text.length<1?"0":text.trim().split(" ").length}
                </span>
            </div>
        </div>
    )
}
export {WordCounetr}