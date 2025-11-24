import React, { useContext, useEffect } from 'react'
import Routing from './Router'
import Header from './Components/Header/Header.jsx'
import CarouselEffect from './Components/Carousel/CarouselEffect'
import Prodcut from './Components/Product/Prodcut'
import Category from './Components/Category/Category'
import { DataContext } from './Components/DataProvider/DataProvider.jsx'
// import {Type} from './Utility/firebase.js'
// import {auth} from './Utility/firebase.js'
import { auth } from "./Utility/firebase";
import { Type } from "./Utility/action.type";
function App() {

  const [{user}, dispatch] = useContext(DataContext);

useEffect(() =>{
auth.onAuthStateChanged((authUser)=>{

  if(authUser)
{
  // console.log(authUser);
  dispatch({
    type: Type.SET_USER,
    user: authUser
  })
}
else{
  dispatch({
    type: Type.SET_USER,
    user: null
  })
}
})

}, [])

  return <Routing />
}

export default App
