import { useState } from "react";
import "./index.css";

function TextConverter() {
    const [text,setText]=useState("")
    const handlechange=(event)=>{
        setText(event.target.value)
    }
    return (
        <div className="text-converter">
            <h1>Text Converter</h1>
            <input 
                type="text" 
                placeholder="Enter text to convert to uppercase..." 
                value={text} 
                onChange={handlechange}
                className="text-converter-input"
            />
            <div className="text-converter-result">
                <div>
                    <div className="conversion-label">Converted Text:</div>
                    <div className="converted-text">{text.toUpperCase() || "TYPE SOMETHING TO SEE IT CONVERTED"}</div>
                </div>
            </div>
        </div>
    )
}
export {TextConverter}