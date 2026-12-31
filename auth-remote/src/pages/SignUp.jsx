import { useState } from "react";
import { useNavigate,Link } from "react-router-dom";


function SignUp(){
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const navigate = useNavigate()


    const handleSignup = async(e)=>{
        e.preventDefault()

        try{

            const response = await fetch(`http://localhost:4000/users`,{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    name,
                    email,
                    password
                })
            })

            if(!response.ok){
                throw new Error("Signup failed");
            }
            alert("Account created successfully!");
            navigate("/auth/login")
        }catch(error){
            console.error(error)
        }
    }
    return (
    <div>
      <h2>Create Account</h2>

      <form onSubmit={handleSignup}>
        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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

        <button type="submit">Signup</button>
      </form>

      <Link to="/auth/login">Already have an account? Login</Link>
    </div>
  );
}

export default SignUp