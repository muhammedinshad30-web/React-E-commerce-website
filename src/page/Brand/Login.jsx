import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";
import axios from 'axios';

function Login() {
    let [email, setemail] = useState("")
    let [password, setpassword] = useState("")
    var navigate = useNavigate()

    let change = (e) => {
        e.preventDefault();

        if (email.trim() === "" || password.trim() === "") {
            return toast.warn("Please fill all fields!");
        }

//  Admin side 
        axios
            .get("http://localhost:3000/userdata")
            .then((user) => {
                const data = user.data
                const updateData = data.find((e) => e.id === "admin")
                localStorage.setItem("userdata", JSON.stringify(updateData))
            })

        if (email === "muhammedinshad30@gmail.com" && password === "inshad7062") {
            toast.success("Longin successful!")
            return navigate("/adminpage")
        }

//  user side
        axios
            .get("http://localhost:3000/userdata")
            .then((e) => {
                const user = e.data
                const userFound = user.find((u) => u.email === email && u.password === password)

                if(!userFound){
                    toast.error("Invalid email or password!");
                    return;
                } 
                if(userFound.status === "block"){
                    toast.error("This account is blocked");
                    return;
                }
                if(userFound.status === "active"){
                     toast.success("Login Successful!")
                    localStorage.setItem("userdata", JSON.stringify(userFound))
                    navigate("/")
                }
            })
    }
    return (
        <div>
            <div className="container">
                <h2>Login</h2>
                <form className="form" onSubmit={change}>
                    <input type="email"
                        name='email'
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setemail(e.target.value)} />
                    <input type="password"
                        name='password'
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setpassword(e.target.value)} />
                    <button type="submit">Login</button><br />
                </form>
                Don't an have account? <a href="/register" className=" text-blue-600">Sign up</a>
            </div>
        </div>
    )
}

export default Login
