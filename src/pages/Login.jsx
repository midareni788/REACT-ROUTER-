import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login(){

    const navigate = useNavigate();

    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");

    const [error,setError] = useState("");


    function handleLogin(e){

        e.preventDefault();


        if(username === "admin" && password === "123"){

            localStorage.setItem("login","true");
            navigate("/dashboard");

        }else{

            setError("Username atau password salah");

        }

    }


    return(

        <div className="login-container">

            <div className="login-card">

                <h1>Login</h1>


                <form onSubmit={handleLogin}>

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e)=>setUsername(e.target.value)}
                    />


                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                    />


                    {
                        error && 
                        <p className="error">
                            {error}
                        </p>
                    }


                    <button>
                        Login
                    </button>


                </form>

            </div>

        </div>

    )

}

export default Login