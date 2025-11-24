import React from 'react'
import Header from '../Header/Header'

// Corrected prop name: 'children'
const LayOut = ({ children }) => { 
  return (
    <div>
      <Header />
      {children} {/* Rendering the correct prop */}
    </div>
  )
}

export default LayOut;