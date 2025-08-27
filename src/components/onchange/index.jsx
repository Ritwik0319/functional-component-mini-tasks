import { useState } from "react";
function Login() {
    const [name, setname] = useState("")
    const [password, setpassword] = useState("")
    const [isShow, setIsshow] = useState(false)

    const handleusername = (event) => {
        setname(event.target.value)
    }
    const handleuserpass = (event) => {
        setpassword(event.target.value)
    }
    const handleShow=(event)=>{
        setIsshow(event.target.checked)
    }
    return (
        <form action="">
            <input type="text" placeholder="enter user name" value={name} onChange={handleusername} />
            <input type={isShow ? "text" : "password"} placeholder="password" value={password} onChange={handleuserpass} />
            <input type="checkbox" onClick={handleShow} />
            <button>Submit</button>
            <p>{name}</p>
        </form>
    )
}
export { Login }