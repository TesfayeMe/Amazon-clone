import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 
'react-router-dom'
import Landing from './Pages/Landing/Landing'
import Auth from './Pages/Auth/Auth'
import Payment from './Pages/Payment/Payment'
import Orders from './Pages/Orders/Orders'
import Cart from './Pages/Cart/Cart'
import Results from './Pages/Results/Results'
import ProductDetail from './Pages/ProductDetail/ProductDetail'
// import {CheckoutProvider} from '@stripe/react-stripe-js/checkout';
import {loadStripe} from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js'
import ProtectedRout from './Components/ProtectedRoutes/ProtectedRout'
const Routing = () => {
  const stripePromise = loadStripe('pk_test_51SUnTiB8VTsdzd2pcRgrcMOWIWbsn3iZIo6j8U627mK7XMSM24NV64kvi1M7fH6RNXudbOHpNS4YAV1o0sQ5AdfN00QRZf8iKJ');
  return (
    <Router>
<Routes>
        <Route path="/" element={<Landing/>} />
        <Route path="/auth" element={<Auth/>} />
         
        <Route path="/payments" element={
          <ProtectedRout msg={'You must login to pay'} redirect={'/payments'}>
          <Elements stripe={stripePromise}>
          <Payment/>
           </Elements>
          </ProtectedRout>
          } />
        
        <Route path="/orders" element={
           <ProtectedRout msg={'You must login to login to see your orders'} redirect={'/orders'}>
          <Orders/>
           </ProtectedRout>
          } />
        <Route path = '/category/:categoryName' element ={<Results/>}/>
        <Route path = '/products/:productID' element ={<ProductDetail/>}/>
        <Route path="/cart" element={<Cart/>} />
</Routes>
    </Router>
  )
}

export default Routing