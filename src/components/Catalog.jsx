import React from 'react'
import './catalog.css';
import { Things } from './Things';


export const Catalog = (props) => {
  return (
    <div id='product' className='flax-card'>
     
         { 
              props.item.map(obj=>{
                return(
                   <Things
                   key={obj.id}
                   id={obj.id}
                   myId={obj.myId}
                   title={obj.title}
                   desc={obj.desc}
                   price={obj.price}
                   img={obj.img}
                   />
                )
              })
            }





    </div>
  )
}
