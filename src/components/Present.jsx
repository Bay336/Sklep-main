import React from "react";
import "./present.css";
import Slider from "./Slider";
import CartItem from "./content/Cartitem";

export const Present = (props) => 
  
  
  {
  return (
    <div className="present">
      <div className="container">
        <Slider />
        <CartItem item={props.item} />

      </div>
    </div>
  );
};
