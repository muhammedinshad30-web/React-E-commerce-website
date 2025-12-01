import React, { useState } from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";


function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        id:`${Math.random()}`,
        name: "",
        lastname: "",
        email: "",
        password: "",
        address: [],
        cart: [],
        order: [],
        status:"active"
    });

    // input change handler
    const signUpData = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // form submit handler
    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            form.name.trim() === "" ||
            form.lastname.trim() === "" ||
            form.email.trim() === "" ||
            form.password.trim() === ""
        ) {
            return toast.warn("Please fill all the fields!")
        }
        else if (form.email.trim().includes("@gmail.com")) {
            axios
                .post("http://localhost:3000/userdata", form)
                .then((res) => {
                    toast.success("Registration successful!")
                    localStorage.setItem("userdata",JSON.stringify(form))
                    navigate("/")
                })
                .catch((error) => {
                    console.log("Register fetch data error:", error)
                    toast.error("Something went wrong!")
                })
        } else {
            toast.info("gmail note find")
        }
    };
    return (
        <div className="container">
            <h2>Sign up</h2>

            <form className="form" >
                <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    onChange={signUpData}
                    value={form.name}
                />
                <input
                    type="text"
                    name="lastname"
                    placeholder="Last name"
                    onChange={signUpData}
                    value={form.lastname}
                />
                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    onChange={signUpData}
                    value={form.email}
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    onChange={signUpData}
                    value={form.password}
                />
                <button type="submit" onClick={handleSubmit}>Sign up</button><br />
            </form>
            Already have an account? <a href="/login" className=" text-blue-600">Log in</a>
        </div>
    );
}

export default Register;
