import React, {useEffect, useState} from 'react'
// import classes from './ProductDetail.module.css'
import LayOut from '../../Components/LayOut/LayOut'
import { useParams } from 'react-router-dom'
import { productUrl } from "../../API/endPoints";
import ProductCard from '../../Components/Product/ProductCard';
import axios from 'axios';
import Loader from '../../Components/Loader/Loader';
const ProductDetail = () => {
  const {productID} = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [productDetails, setProductDetails] = useState({})
 useEffect(()=>{
  setIsLoading(true);
  axios.get(`${productUrl}/products/${productID}`)
       .then((res) =>{
        setProductDetails(res.data); 
        setIsLoading(false)
      })
       .catch((err) =>{
        console.log(err); 
        setIsLoading(false)
      })
 },[productID])
 console.log(`${productUrl}/products/${productID}`)
 console.log(productDetails);
  return (
    <LayOut>
      {isLoading?(<Loader/>):(<ProductCard product={productDetails} flex={true} renderDesc={true} renderAdd = {true} />)}
      
      </LayOut>
  )
}

export default ProductDetail