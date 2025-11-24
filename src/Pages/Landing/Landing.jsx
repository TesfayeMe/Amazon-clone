import React from "react";
import LayOut from "../../Components/LayOut/LayOut";
import Carousel from "../../Components/Carousel/CarouselEffect";
import Category from "../../Components/Category/Category";
import Prodcut from "../../Components/Product/Prodcut";
const Landing = () => {
  return (
      <LayOut>
        <Carousel />
        <Category />
        <Prodcut />
      </LayOut>
    
  );
};

export default Landing;
