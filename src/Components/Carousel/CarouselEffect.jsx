import React from 'react'
import classes from './Carousel.module.css'
import { Carousel } from 'react-responsive-carousel';
import { images } from './img/data';
import "react-responsive-carousel/lib/styles/carousel.min.css";
const CarouselEffect = () => {
  return (
    <div>
       <Carousel
         infiniteLoop={true}
            showThumbs={false}
            autoPlay={true}
            showIndicators={false}
            > 
            {images.map((img, index) => (
                <div key={index}>
                    <img src={img} alt={`Slide ${index + 1}`} />
                </div>
            ))}
            </Carousel>
            <div className={classes.hero_img}>
              </div>
    </div>
  )
}

export default CarouselEffect;