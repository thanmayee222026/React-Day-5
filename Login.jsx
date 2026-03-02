import React, { useContext, useEffect, useRef, useState } from 'react'
import {ThemeContext} from '../context/ThemeContext';
import "../styles/Login.css"

const Login = () => {
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [loggedin,setLoggedin]=useState(false);
    const inputRef=useRef(null);
    const {theme}=useContext(ThemeContext)


    useEffect(()=>{
        inputRef.current.focus();
    },[]);

    const handleSubmit=(e)=>{
        e.preventDefault();
        setLoggedin(true);
    }
  return (
    <>
    <div className={`login ${theme}`}>
        <h2>Login form</h2>
        {!loggedin?(
            <form onSubmit={handleSubmit}>
                <input type="text" ref={inputRef} 
                placeholder='Enter your name' value={name} 
                onChange={(e)=>setName(e.target.value)}/>

                 <input type="email"  placeholder='Enter your email'
                  value={email} onChange={(e)=>setEmail(e.target.value)}/>

                 <input type="password" 
                placeholder='Enter your password' value={password} 
                onChange={(e)=>setPassword(e.target.value)}/>

                <button type='submit'>Login</button>       
            </form>
        ): (
            <h4 className='h4'>Already have an account?</h4>
        )}
    </div>
    </>
  )
}

export default Login;