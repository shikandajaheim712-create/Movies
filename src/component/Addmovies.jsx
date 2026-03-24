import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Addproduct = () => {
  //Declaring state variables
  const[product_name,setProductName]=useState("")
  const[product_description,setProductDescription]=useState("")
  const[product_cost,setProductCost]=useState("")
  const[product_photo,setProductPhoto]=useState("")


// status messages
const[loading,setLoading] = useState("")
const[error,setError] = useState("")
const[success,setSuccess] = useState("")

// function to add product to database
const handleSubmit = async(e)=>{
  e.preventDefault()
  setLoading("Please wait...")
  try{
    // retrive product details
    const formData = new FormData();
    formData.append("product_name",product_name)
    formData.append("product_description",product_description)
    formData.append("product_cost",product_cost)
    formData.append("product_photo",product_photo)
      
     //adding base url
    const response = await axios.post("https://jaheimfungo.alwaysdata.net/api/add_product",formData) 
    setSuccess(response.data.success)
    setLoading("")
  }catch (error){
    setError(error.message)
  }
}



  return (
    <div className='row justify-content-center'>
      <div className='col-md-6 card shadow m-2 p-4'>
        <h1>Add Movies</h1>
        {/* binding Variables */}
        {error}
        {success}
        {loading}
<nav>
  <Link to="/" className='btn btn-dark'>Get All movies</Link>
</nav>

        <form action="" onSubmit={handleSubmit}>
         <input 
         type="text" 
         placeholder="Movie name"
        className='form-control'
        onChange={(e)=>setProductName(e.target.value)}
        required
        /><br/>
        <textarea
          placeholder='Enter movie description'
          className='form-control'
          onChange={(e)=>setProductDescription(e.target.value)}
          required
          ></textarea><br/>
          
        <input
        type="number"
        placeholder="Enter movie cost"
        className="form-control"
         onChange={(e)=>setProductCost(e.target.value)}
         required
         />
       <br/>
       
        <input
        type="file"
        classname='form-control'
        onChange={(e)=>setProductPhoto(e.target.files[0])}
        required
        />
        <br/>
        
        
        <input
        type="submit"
        className='btn btn-dark'/>
            </form>
      </div>
    </div>
  )
}

export default Addproduct
