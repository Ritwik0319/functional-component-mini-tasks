import { useState } from "react";
import "./index.css";

function Livegreeting() {
    const [text,setText]=useState("")
    const handlechange=(event)=>{
        setText(event.target.value)
    }
    return (
        <div className="live-greeting">
            <h1>Live Greeting</h1>
            <input 
                type="text" 
                placeholder="Enter your name..." 
                value={text} 
                onChange={handlechange}
                className="live-greeting-input"
            />
            <div className="live-greeting-result">
                <span className="greeting-text">
                    Hello <span className="username">{text || "there"}</span>! 👋
                </span>
            </div>
        </div>
    )
}
export {Livegreeting}