

import React, { useEffect, useState } from 'react'

import image from '../logo.svg'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const GetProducts = () => {
 // declaring state varibales

 const[product, setProduct] = useState([]);
 const[Loading,setLoading]= useState("");
 const[Error,setError]= useState("")

    //image
    const img_url = "https://jaheimfungo.alwaysdata.net/static/images/"
    //navigation
const navigate = useNavigate()

// function to get products from database
const getProducts =async ()=>{
  setLoading("Please wait we are retrieving the movies...")
  try{
    const response = await axios.get("https://jaheimfungo.alwaysdata.net/api/get_product")
    setProduct(response.data)
    setLoading("")
  } catch (error){
    setError(error.message)
  }
}


 // pre-allocate resources using useEffect

 useEffect(()=>{
  getProducts()

 },[]);

 return (

 <div className='row'>

 <h3 className='btn btn-danger'>Available Movies</h3>
  
     {Loading}
     {Error}
 

 {/* movies card design */}

 {product.map((get_product_details)=>(

 <div className='col-md-3 justify-content-center mb-4'>

 <div className='card shadow card-margin'>

 {/* movie image */}

 <img className="mt-4 .movie_img"  src={img_url+product.product_photo} alt={product.product_photo} />

 {/* movie details */}

 <div className='card-body'>

 <h5 className='mt-2'>{product.product_name}</h5>

 <p className='text-muted'>{product.product_description}</p>

 <b className='text-warning'>{product.product_cost}</b><br/>

 <button className='btn btn-dark mt-2 w-100'
 onClick={()=>navigate("/makepayment",{state:{product}})}
 >Purchase now</button>
 </div>
 </div>
 </div>
   ))}
 </div>

 )

}



export default GetProducts
