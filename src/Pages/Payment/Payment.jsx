import React, { useContext, useState } from "react";
import LayOut from "../../Components/LayOut/LayOut";
import classes from "./payment.module.css";
import { DataContext } from "../../Components/DataProvider/DataProvider";
import ProductCard from '../../Components/Product/ProductCard'
import CuyrrencyFormat from '../../Components/CurrencyFormat/CurrencyFormat'
// FIX: Import ALL necessary components/hooks from the root package name
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { axiosInstance } from "../../API/axios";
import { ClipLoader } from "react-spinners";
import { collection, doc, setDoc } from "firebase/firestore";
import { Type } from "../../Utility/action.type";
import { db } from '../../Utility/firebase'
import { useNavigate } from "react-router-dom";

const Payment = () => {
  const [{user, basket}, dispatch] = useContext(DataContext);
   const totalItem = basket?.reduce((amount, item) =>{
    return item.amount + amount
   }, 0)
     const total = basket.reduce((amount, item) => {
    return item.price*item.amount + amount;
  }, 0);
   const stripe = useStripe();
   const elements = useElements();
   const [cardError, setCradError] = useState('');
const [processing, setProcessing] = useState(false)
  const navigate = useNavigate();
   const handleChange =(e)=>{
// console.log(e)
e?.error?.message? setCradError(e.error.message): setCradError('');
}
console.log("CardError",cardError)
const handlePayment =async (e)=>{
  e.preventDefault();
if (!user || !user.uid || !basket || basket.length === 0) {
        console.error("User or basket data is missing. Payment aborted.");
        return; 
    }
  try {
  // 1. backend || functions -->contact to the client secret
  setProcessing(true);
  const response = await axiosInstance({
    method: "post",
    url: `/payment/create?total=${total*100}`
  });
  console.log(response);
  // const clientSecrete = response.data?.clientSecrete;
  const clientSecret = response.data?.clientSecrete; // <-- Correct: 'clientSecret'

// 2. client side/react side confirmation
const confirmationResult = await stripe.confirmCardPayment(clientSecret, {
    payment_method: { card: elements.getElement(CardElement) }
});

// Extract the paymentIntent object safely
const finalPaymentIntent = confirmationResult.paymentIntent;

// 3. after the confirmation --> order firestore database save, clear basket
if (finalPaymentIntent?.status === 'succeeded') { // Only save if payment succeeded
    try {
        const orderRef = doc(
            collection(db, "users", user.uid, "orders"), 
            finalPaymentIntent.id // <-- Use the correct ID property
        );

        await setDoc(orderRef, {
            basket: basket,
            amount: finalPaymentIntent.amount, // <-- Use the correct property
            created: finalPaymentIntent.created // <-- Use the correct property
        });
        //st empty the basket here
      dispatch({type: Type.EMPTY_BASKET})
        // TODO: Dispatch action to clear the basket and navigate user
        navigate('/orders', {state:{msg: "You have placed new order!"}})
    } catch (error) {
        console.error("Firestore save failed:", error);
    }
} else {
    // Handle confirmation failure or cancellation here
    console.error("Payment confirmation failed or was cancelled.");
}

setProcessing(false);
} catch (error) {
  console.error("Payment initiation failed:", error.response?.data || error.message);
  setProcessing(false);
}





} 
return (
    <LayOut>
      {/* Header */}
      <div className={classes.payment_header}>Checkout ({totalItem}) ietems</div>
      <section className={classes.payment}>
        {/* address */}
        <div className={classes.flex}>
<h3>Delivery Address</h3>
<div>
  <div> {user?.email}</div>
  <div>123 React L</div>
  <div>
    0736927299
  10.1.7.139:8087
  </div>
  <div>Addis Ababa, Ethiopia</div>
  
</div>
        </div>
        <hr />
        {/* Product */}

        <div  className={classes.flex}>
<h3>Review items and Deliveries</h3>   
<div>
  {
    basket?.map((item, index) =><ProductCard product={item} key={index} flex={true}/>)
  }
  </div>       
        </div>
        <hr />
        {/* Card form */}
        <div  className={classes.flex}>
          <h3>Payment methods</h3>
          <div className={classes.payment_card_container}>
            <div className={classes.payment_details}>
              <form onSubmit={handlePayment}>
                {/* error */}
                {cardError && <p className={classes.card_error}>{cardError}</p>}
                {/* Card Element */}
 <CardElement onChange={handleChange}/>
      {/* <button>Submit</button> */}
      {/* Price */}
      <div className={classes.payment_price}>
        <div>
          <span style={{display: 'flex',gap: '10px'}}>
            <p>Total order |</p>   <CuyrrencyFormat amount= {total}/>
          </span>
        </div>
        <button type="submit">
          {processing? (<div className={classes.loading}>
            <ClipLoader color="gray" size={15}/><p>Please wait ...</p>
          </div>):("Pay now")}
          </button>
      </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </LayOut>
  );
};

export default Payment;
