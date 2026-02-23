import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from "axios";

function Product() {
    const {id} = useParams();
    const [product,setProduct]=useState(null)

    const fetchProduct= async ()=>{
      try{
       const response= await  axios.get(`https://fakestoreapi.com/products/3`)
       
    }
    console.log(response.data);
  } catch (error) {
    console.log("failed to fetch data")
  }

    useEffect(()=>{
      fetchProduct()
    },[])

    //https://fakestoreapi.com/products/3

  return (
    <div>
        <h1>Product Component</h1>
    </div>
  )
}

export default Product