import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate,Link } from "react-router-dom";
import {login} from "host/store"


function Login(){

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const handleLogin = async (e)=>{
        e.preventDefault()

        try{

            const response = await fetch(`http://localhost:4000/users?email=${encodeURIComponent(email)}`)

            const users = await response.json()

            const user = users.find((item)=>item.password == password)

            if(!user){
                alert("Invalid password or email")
                return;
            }

            const token = "mock-jwt"+ Date.now()
            dispatch(login({user,token}))
            navigate("/profile");
        }catch(error){
          console.error("Login failed:", error);
        }
    }
    return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      <Link to="/auth/signup">Create account</Link>
      <br />
      <Link to="/auth/forgot-password">
        Forgot Password?
      </Link>
    </div>
  );
}

export default Login