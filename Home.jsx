import React,{useEffect} from 'react'
import "../styles/Home.css"

const Home = () => {
    useEffect(()=>{
        console.log("hello")
    },[]);
  return (
    <div className='home'>
        <h1 style={{color:"green"}}>Welcome to Student Feedback Portal</h1>
        <p>Share your feedback with us.</p>
    </div>
  )
}

export default Home;