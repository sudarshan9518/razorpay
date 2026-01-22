import React , {useState, useEffect}from "react"
import axios from 'axios'
import ProductCard from './ProductCard'


function App() {

  const[product, setproduct]= useState(null)
  
  useEffect(()=>{
    axios.get('http://localhost:3000/api/products/get-item').then(response=>{
      setproduct(response.data.product)
      console.log(response.data.product);
      
    })
  },[])       

  return (
    <>
      {product && (
        <ProductCard 
          image={product.image} 
          title={product.title} 
          description={product.description} 
          price={product.price} 
        />
      )}
    </>
  )
}

export default App
