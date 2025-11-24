import React from 'react'
// import classes from './currencyFormat.module.css'
import numeral from 'numeral'
const CurrencyFormat = ({amount}) => {
    const formatAmunt = numeral(amount).format('$0,0.00')
  return (
    <div>{formatAmunt}</div>
  )
}

export default CurrencyFormat