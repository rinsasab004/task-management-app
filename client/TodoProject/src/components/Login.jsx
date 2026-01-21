import React from 'react';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import { userLogin } from '../api/fetchApi';
import { useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';



function Login() {

    const [user,setUser]=useState({
        username:"",password:""
    })

    const navigate=useNavigate()

    const formSubmit=()=>{
        const{username,password}=user
        if(!username||!password){
            toast("invalid input")
        }
        else{
            userLogin(user).then((res)=>{
                console.log(res.data);
                toast("data added")
                navigate("home")
                sessionStorage.setItem("token",res.data.token)
                
            }).catch((err)=>{
                toast("invalid username or password")
            })
        }
    }
    return (
        <div className="container mt-5">
            <h1 className="text-center mb-4">LOGIN</h1>

            <div className="d-flex justify-content-center ">
                <div className="p-5 border bg-info shadow rounded" style={{ width: '500px' }}>
                    
                    <FloatingLabel
                        controlId="floatingUsername"
                        label="Username"
                        className="mb-4"
                        
                    >
                        <Form.Control type="text" placeholder="Username" onChange={(e)=>{setUser({...user,username:e.target.value})}} />
                    </FloatingLabel>

                    <FloatingLabel
                        controlId="floatingPassword"
                        label="Password"
                        className="mb-4"
                    >
                        <Form.Control type="password" placeholder="Password" onChange={(e)=>{setUser({...user,password:e.target.value})}}/>
                    </FloatingLabel>

                    <div className="d-flex justify-content-center mt-2">
                        <button className="btn btn-danger w-50 p-2" onClick={formSubmit}>
                            Login
                        </button>
                        <Link className='btn btn-warning ms-3' to={'register'}>SignUp</Link>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Login;
