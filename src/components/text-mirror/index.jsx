import { useState } from "react";
import "./index.css";

function TextMirror() {
    const [text, setText] = useState("")
    const handlechange = (event) => {
        setText(event.target.value)
    }
    return (
        <div className="text-mirror">
            <h1>Text Mirror</h1>
            <input
                type="text"
                placeholder="Type something to see it mirrored..."
                value={text}
                onChange={handlechange}
                className="text-mirror-input"
            />
            <div className="mirror-results">
                <div className="mirror-result">
                    <div className="mirror-label">Live Text:</div>
                    <div className="mirror-text">{text || "Start typing to see your text here..."}</div>
                </div>
            </div>
        </div>
    )
}
export { TextMirror }