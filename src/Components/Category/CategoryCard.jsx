import React from 'react'
import classes from './category.module.css'
import {Link} from 'react-router-dom'
const CategoryCard = ({data}) => {
    const {title, imgLink} = data;
  return (
    <div className={classes.category}>
        <Link to={`/category/${data.name}`}>
            <h2>{title}</h2>
            <img src={imgLink} alt='category' />
            <p>Shop now</p>
        </Link>
    </div>
  )
}

export default CategoryCard