import Link from "next/link";

export default function Other(){
    return(
        <div>
            <center><h1>Other Pages here:</h1></center>
            <br></br>
            <ul>
                <center><li><Link href='/login'>Login</Link></li></center>
                <br></br>
                <center><h4 className="or">or</h4></center>
                <br></br>
                <center><li><Link href='/signup'>Sign up</Link></li></center>
                <br></br>
                <center><li>Conditions and politics</li></center>
            </ul>
        </div>
    )
}