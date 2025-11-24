import React, { useContext } from "react";
import classes from "./product.module.css";
import Rating from "@mui/material/Rating";
import CurrencyFormat from "../CurrencyFormat/CurrencyFormat";
import { Link } from "react-router-dom";
import { DataContext } from "../DataProvider/DataProvider";
import { Type } from "../../Utility/action.type";
const ProductCard = ({ product, flex, renderDesc, renderAdd }) => {
    const {image, title, rating, id, price, description } = product;
 const [state, dispatch] = useContext(DataContext);
  
// console.log(state)
 const addToCart =()=>{
  dispatch({
    type: Type.ADD_TO_BASKET,
    item: {
      image, title, rating, id, price, description
    }
  })
 }

  return (
    <div className={`${classes.card_container} ${flex?classes.product_flexed: ''}`}>
      <Link to={`/products/${id}`}>
        <img src={image} alt="product image" />
      </Link>
      <div className={classes.product_description}>
      <div>
        <h3>{title}</h3>
        {renderDesc && <div className={classes.product_description_para}>{description}</div>}
      </div>
      <div>
        <div className={classes.rating}>
          {/* rating */}
          <Rating value={rating?.rate} precision={0.1} />
          {/* Count */}
          <small> {rating?.count} </small>
        </div>
        <div>
          {/* price */}
          <CurrencyFormat amount={price} />
        </div>
        <div className={classes.btn_container}>

{renderAdd && <button className={classes.button} onClick={addToCart}>Add to Cart</button>}
        
        </div>
      </div>
      </div>
    </div>
  );
};

export default ProductCard;
