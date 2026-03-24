import React, { useEffect, useState } from 'react'
import image from '../logo.svg'
import { useLocation } from 'react-router-dom';
import axios from 'axios';

const Mpesapayment = () => {
  // Declaring state variables
  const{product} = useLocation().state || {};
  const[phone,setPhone] = useState("")

  // status messages
  const[loading,setLoading] = useState("")
  const[success,setSuccess] = useState("")
  const[error,setError] = useState("")


   //image
    const img_url = "https://jaheimfungo.alwaysdata.net/static/images/"

 
  const handlesubmit = async(e)=>{
    e.preventDefault()
    setLoading("Please wait as we process the transaction")
    try{
  
      const formData = new FormData();
      formData.append("phone",phone)
      formData.append("amount", product.product_cost)

    
      const response = await axios.post("https://jaheimfungo.alwaysdata.net/api/mpesa_payment",formData)
      setSuccess(response.data.message)
      setLoading("")
    } catch (error){
      setError(error.message)
    }

    }
 
  return (
    <div className="row justify-content-center mt-2">
      <h3>LIPA NA MPESA</h3>
      {phone}
      {success}
      {error}

      {/* mpesa payment body */}
      <div className="card shadow mb-2 col-md-6" >
        <img src={img_url + product.product_photo} alt={product.product_photo} />
        <div>
          <h5>Movie Name:{product.product_name}</h5>
          <p>Movie cost: {product.product_cost}</p>
      <form onSubmit={handlesubmit}>
        <input type="tel"
        placeholder="Enter phone number"
        className="form-control "
        onChange={(e)=>setPhone(e.target.value)} />

  <button className="btn btn-dark m-2">Make Payment</button>
</form>
        </div>
      </div>
    </div>
  )
}

export default Mpesapayment 
