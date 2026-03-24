import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
  // declaring state variables
  const[username,setUsername] = useState("")
  const[email,setEmail]=useState("")
  const[phone,setPhone]=useState("")
  const[password,setPassword]=useState("")

  // status messages
const[loading,setLoading] = useState("")
const[error,setError] = useState("")
const[success,setSuccess] = useState("")

// function to submit
const handleSubmit = async(e)=>{
   e.preventDefault()
   setLoading("Please wait ...")
   try {
     // fetching user details
     const formData = new FormData();
     formData.append("usename",username);
     formData.append("email",email);
     formData.append("phone",phone);
     formData.append("password",password); 


     // adding base url
     const response = await axios.post("https://jaheimfungo.alwaysdata.net/api/signup",formData);
     setSuccess(response.data.success)
     setLoading("")
   } catch (error) {
     setError(error)
   }

}




  return (
    
    <div className='row  justify-content-center'> 
      <div className='col-md-6 card m-2 p-4 shadow sign_up_form'>
        <div className='signup_welcome'>
        </div>
        {/* Binding values from form */}
        {loading}<br/>
        {error}<br/>
        {success}<br/>
        {/* Signup for */}
        <form onSubmit={handleSubmit}></form>
        <form action="" className=''>
         <fieldset >
          <h1 className='text-center btn btn-dark'>Sign Up</h1><br/>
          <label >User Name</label>
          <input type="text" placeholder='Enter username' className='form-control' onChange={(e)=>setUsername(e.target.value)}/><br />
          <label htmlFor="">Email Address</label>
          <input type="email" placeholder='Enter email address' className='form-control' onChange={(e)=>setEmail(e.target.value)} /><br />
          <label htmlFor="">Phone number</label>
          <input type="tel" placeholder='Enter phone number' className='form-control' onChange={(e)=>setPhone(e.target.value)}/><br />
          <label htmlFor="">Password</label>
          <input type="password" placeholder='Enter password' className='form-control' onChange={(e)=>setPassword(e.target.value)} /><br />
          <input type="submit" value="Sign Up" className='btn btn-danger w-100'/>

         </fieldset><br />
         {/* incase someone already has an account */}
        <h5>Already have an account? <Link to='/signin' className='m-2'> Signin</Link></h5> 
        </form>
       
      </div>
      
    </div>
  )
}

export default Signup
