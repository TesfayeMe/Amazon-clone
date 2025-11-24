import React, { useEffect, useState } from "react";
import classes from "./product.module.css";
import axios from "axios";
import ProductCard from "./ProductCard";
import Loader from '../Loader/Loader'
const Prodcut = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    setIsLoading(true);
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.log(err);
         setIsLoading(false)});
  },[]);
  return (
    <div>
       {isLoading?(<Loader/>)
      :(<section className={classes.product_container}>
       {products.map((singleProduct, index) => (
          <ProductCard renderAdd = {true}  product={singleProduct} key={index} />
        ))
        }
      </section>
      )}
    </div>
  );
};

export default Prodcut;
