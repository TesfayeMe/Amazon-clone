import React, { useContext, useEffect, useState } from 'react'
import classes from './Orders.module.css'
import LayOut from '../../Components/LayOut/LayOut'
import {db} from '../../Utility/firebase'
import { DataContext } from '../../Components/DataProvider/DataProvider'
// import { collection, doc, setDoc } from "firebase/firestore";
import { collection, doc, query, orderBy, onSnapshot } from "firebase/firestore";
import ProductCard from '../../Components/Product/ProductCard'
const Orders = () => {
  const [{user}, dispatch] = useContext(DataContext);
  const [orders, setOrders] = useState([])
  useEffect(() =>{
if(user)
{
// 1. Define the base collection reference
const ordersCollectionRef = collection(db, "users", user.uid, "orders");

// 2. Define the Query: Apply the ordering to the collection reference
const ordersQuery = query(
  ordersCollectionRef, 
  orderBy("created", 'desc')
);

// 3. Attach the listener to the V9 query object
onSnapshot(ordersQuery, (snapshot) => {
    console.log(snapshot);
    setOrders(snapshot.docs.map((doc) =>({
  id: doc.id,
  data: doc.data()
    })))
    // Process the snapshot data here
});

// db.collection("users").doc(user.uid).collection('orders').orderBy("created", 'desc').onSnapshot((snapshot) =>{
//   console.log(snapshot);
// })




}
else
{
setOrders([]);
}
  }, []);
  return (
    <LayOut>
      <section className={classes.container}>
        <div className={classes.order_container}>
          <h2>Your Orders</h2>
          {
            orders?.length === 0 && <div style={{padding: "20px"}}>
              You don't have orders yet.
            </div>
          }
          <div>
{

  orders?.map((eachOrders, index) =>{
    return(
      <div key={index}>
        <hr/>
        <p>Order ID :{eachOrders.id}</p>
        {
          eachOrders.data.basket?.map((order)=>(
            <ProductCard flex={true} product={order} key={order.id}/>
          ))
        }
      </div>
    )
  })
}
          </div>
        </div>
      </section>
      
    </LayOut>
  )
}

export default Orders