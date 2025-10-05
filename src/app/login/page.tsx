import { use } from "react";

const username = <center><input className="username" type="text" placeholder="Username"></input></center>;
const password = <center><input className="password" type="password" placeholder="Password"></input></center>;

export default function Login(){
    return(
        <div>
            <center><h1>Login Page</h1></center>
            <br></br>
            {username}
            <br></br>
            {password}
            <br></br>
            <center><button>Login</button></center>
        </div>
)
}