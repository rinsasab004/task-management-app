import React from 'react';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { userRegister } from '../api/fetchApi';
import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';


function Register() {
    const [user,setUser]=useState({
        username:"",email:"",password:""
    })

    const navigate=useNavigate()

    const formSubmit=()=>{
        const{username,email,password}=user
        if(!username||!email||!password){
            toast("invalid input")
        }
        else{
            userRegister(user).then((res)=>{
                console.log(res.data);
                toast("data added")
                navigate("/login")
                
            })
        }
    }
    return (
        <div className="container mt-5">
            <h1 className="text-center mb-4 ">Register</h1>

            <div className="d-flex justify-content-center">
                <div className="p-5 border bg-info shadow rounded" style={{ width: '500px' }}
                >
                    <FloatingLabel controlId="floatingUsername" label="Username" className="mb-3"  >
                    <Form.Control type="text" placeholder="Username" onChange={(e)=>{setUser({...user,username:e.target.value})}}/> 
                    </FloatingLabel>

                    <FloatingLabel controlId="floatingEmail" label="Email" className="mb-3">
                    <Form.Control type="email" placeholder="Email" onChange={(e)=>{setUser({...user,email:e.target.value})}}/> 
                    </FloatingLabel>

                    <FloatingLabel controlId="floatingPassword" label="Password"  className="mb-4">
                    <Form.Control type="password" placeholder="Password" onChange={(e)=>{setUser({...user,password:e.target.value})}}/> 
                    </FloatingLabel>

                    <div className="d-flex justify-content-center">
                        <button className="btn btn-danger w-50" onClick={formSubmit}> Create </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
