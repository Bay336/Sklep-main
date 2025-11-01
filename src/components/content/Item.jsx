import React from 'react';
import './item.css'
import { Button, Nav } from 'react-bootstrap';
import {Link} from 'react-router-dom'


export const Item = (props) => {
  return (
<div>
    <main>
        <div className='row row-cols-md-3 row-cols-sm-2 text-center  '>
            <div className='col px-3 py-3 '>
                <div className='card main-wrapper '>

                
                    <div className='card-header py-2 px-3 '>
                        {/*<button onclick type='button' className=' btn btn-lg btn-primary'
                          >Открыть каталог</button>*/}
                       
                          <Nav>
                            <Nav.Link >
                              <Link to={'/product'} className=' btn btn-lg btn-primary'>
                               Открыть каталог
                               </Link>
                            </Nav.Link>
                          </Nav>
                        <p className='title-cart'>{props.title}</p>
                        <img className='rounded' src={props.img} width={'85%'}alt='#'></img>
                        <p className='item-cart'>{props.desc}</p>
                    </div>
                </div>

            </div>
        </div>
    </main>
    </div>

  )
}
