import React from "react";
import Carousel from "react-bootstrap/Carousel";
import './slider.css'

const Slider = () => {
  return (
    <div>
      <Carousel>
        <Carousel.Item >
          <img
            className="d-block w-100"
            src="../Slider/sl-1.jpg"
            alt="First slide"
          />
        </Carousel.Item>

        <Carousel.Item >
          <img
            className="d-block w-100"
            src="../Slider/sl-2.jpg"
            alt="Second slide"
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="../Slider/sl-3.jpg"
            alt="Third slide"
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="../Slider/sl-4.jpg"
            alt="Third slide"
          />
        </Carousel.Item>
        
      </Carousel>
    </div>
  );
};

export default Slider;
