import React from 'react'
import './things.css'

export const Things = (props) => {
  return (
    <div>

          <div className='row row-cols-md-3 row-cols-sm-2 text-center  '>
            <div className='col px-3 py-3 '>
                <div className='card main-wrapper '>

                
                    <div className='card-header py-2 px-3 '>
                        {/*<button onclick type='button' className=' btn btn-lg btn-primary'
                          >Открыть каталог</button>*/}

                        <p className='title-cart'>{props.title}</p>
                        <img className='rounded' src={props.img} width={'85%'}alt='#'></img>
                        <p className='item-cart'>{props.desc}</p>
                        <p className='price-cart'>{props.price}</p>
                    </div>
                </div>

            </div>
        </div>
      


    </div>
  )
}
