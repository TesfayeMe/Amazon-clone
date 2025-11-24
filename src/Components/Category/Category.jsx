import React from 'react'
import CategoryCard from './CategoryCard.jsx'
import {categoryImage} from './CategoryFullInfos'
import classes from './category.module.css'
const Category = () => {
  return (
    <section className={classes.category_container}>
{categoryImage.map((infos, index) => {
  return <CategoryCard data={infos} key={index} />; 
})}
    </section>
  )
}

export default Category