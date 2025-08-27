import { useState } from "react";
import "./index.css";

function Password() {
    const [text,setText]=useState("")
    const [textLength,setTextLength]=useState("")
    const [strengthClass,setStrengthClass]=useState("")
    
    const handlechange=(event)=>{
        setText(event.target.value)
        if(event.target.value.length<4){
            setTextLength("Weak Password")
            setStrengthClass("strength-weak")
        }else if(event.target.value.length<7){
            setTextLength("Medium Password")
            setStrengthClass("strength-medium")
        }else{
            setTextLength("Strong Password")
            setStrengthClass("strength-strong")
        }
    }

    const getStrengthIcon = () => {
        if(strengthClass === "strength-weak") return "⚠️";
        if(strengthClass === "strength-medium") return "🔶";
        if(strengthClass === "strength-strong") return "✅";
        return "🔒";
    }

    return (
        <div className="password-strength">
            <h1>Password Strength Checker</h1>
            <input 
                type="password" 
                placeholder="Enter your password..." 
                value={text} 
                onChange={handlechange}
                className="password-input"
            />
            <div className={`strength-indicator ${strengthClass}`}>
                <span className="strength-icon">{getStrengthIcon()}</span>
                <span className="strength-text">{textLength || "Enter password to check strength"}</span>
            </div>
        </div>
    )
}
export {Password}