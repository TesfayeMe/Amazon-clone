import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {DataContext} from '../DataProvider/DataProvider'
const ProtectedRout = ({children, msg, redirect}) => {
    const navigate = useNavigate();
    const [{user}, dispatch] = useContext(DataContext);
    console.log(user)
    useEffect(() =>{
if(!user)
{
    navigate('/auth', {state: {msg, redirect}})
}
    }, [user]);
  return children
}

export default ProtectedRout