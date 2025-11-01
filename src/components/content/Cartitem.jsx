import React from 'react';
import { Item } from './Item'

const CartItem = (props) => {
  return (
<div className='flax-card'>
  
    { 
      props.item.map(obj=>{
        return(
           <Item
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

export default CartItem


