import React, { useContext } from "react";
import classes from "./Cart.module.css";
import LayOut from "../../Components/LayOut/LayOut";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import ProductCard from "../../Components/Product/ProductCard";
import CurrencyFormat from "../../Components/CurrencyFormat/CurrencyFormat";
import { Link } from "react-router-dom";
import {Type} from '../../Utility/action.type'
import { FaChevronUp } from "react-icons/fa6";
import { FaAngleDown } from "react-icons/fa6";
const Cart = () => {
  const [{ basket, user }, dispatch] = useContext(DataContext);
  const total = basket.reduce((amount, item) => {
    return item.price*item.amount + amount;
  }, 0);
  const increment = (item) =>{
    dispatch({
type: Type.ADD_TO_BASKET,
item
    })
  }
  const decrement = (id) =>{
    dispatch({
      type: Type.REMOVE_FROM_BASKET,
      id
    })
  }
  return (
    <LayOut>
      <section className={classes.container}>
        <div className={classes.cart_container}>
          <h2>Hello</h2>
          <h3>Your Shping basket</h3>
          <hr />
          {basket?.length === 0 ? (
            <p>Opps ! No item in your cart</p>
          ) : (
            basket?.map((item, index) => {
              return (
                <section className={classes.cart_product}>
                <ProductCard
                  product={item}
                  renderDesc={true}
                  flex={true}
                  renderAdd={false}
                  key={index}
                />
                <div className={classes.btn_container}>
                  <button className={classes.cart_add_sub_btn} onClick={()=>increment(item)}><FaChevronUp size={20} /></button>
                  <span>{item.amount}</span>
                  <button className={classes.cart_add_sub_btn} onClick={()=>decrement(item.id)}><FaAngleDown  size={20} /></button>
                </div>
                </section>
              );
            })
          )
          }
        </div>
        {basket?.length !== 0 && (
          <div className={classes.subtotal}>
            <div>
              <p>Subtotal ({basket?.length} items)</p>{" "}
              <CurrencyFormat amount={total} />
            </div>
            <span>
              <input type="checkbox" />
              <small>This order contains a gift</small>
            </span>
            <Link to="/payments">Continue to checkout</Link>
          </div>
        )}
      </section>
    </LayOut>
  );
};

export default Cart;
