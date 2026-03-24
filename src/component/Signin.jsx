import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {
   const[password,setPassword] = useState("")
   const[email,setEmail] = useState("")

  // status messages
  const[loading,setLoading] = useState("")
  const[success,setSuccess] = useState("")
  const[error,setError] = useState("")

  // navigation
  const navigate = useNavigate();

   // function to sign in
  const handleSignin = async(e) =>{
    e.preventDefault()
    setLoading("Please wait...")
    try{
      // fetching user details
      const formData = new FormData();
      formData.append("email",email)
      formData.append("password",password)

      //adding base url
      const response = await axios.post("https://.alwaysdata.net/api/signin",formData);
      if(response.data.user){
        setSuccess(response.data.message)
        // saving user in local storage
        localStorage.setItem("user",JSON.stringify(response.data.user))

        navigate("/") 
        setLoading("")     
      }
    }catch (error){
     setError(error)
    }
  }
  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow m-2 p-4'>
        {password}
        {email}
        {success}
        {error}
        {loading}
          <h1 className='text-center btn btn-dark'>SignIn</h1>
          <form action="" onsubmit={handleSignin}>
            <fieldset>
              <label >Email</label>
          <input type="text" placeholder='Enter Email' className='form-control' onChange={(e=>setEmail(e.target.value))} /><br />
              <label>Password</label>
              <input type="password" placeholder='Enter password' className='form-control' onChange={(e=>setPassword(e.target.value))}/><br/>
              <input type="submit" value='signin' className='btn btn-warning'/><br/>
              <Link to="/signup">Dont have an account? Sign up</Link>
            </fieldset>
          </form>
      </div>
    </div>
  )
}

export default Signin
