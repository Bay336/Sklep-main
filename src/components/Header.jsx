import React from 'react'
import { Button } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import {Link} from 'react-router-dom';
import './header.css'

import "../App.css"
import { header } from 'motion/react-client';

const Header = () => {
  return (

   <>

    <Navbar>
      <div className='navbar-item'>
        <img className='logo' src='../avatar2.jpg' alt='#' />
      </div>

      <div className='navbar-item'>

            <Nav className="me-auto nav">
              <Nav.Link>
               <Link to={'/'}>
                  Главная
               </Link>
              </Nav.Link>
               <Nav.Link> 
                <Link to={'/present'}>
                   Каталог
                </Link>
               </Nav.Link>
               <Nav.Link>
                <Link  to={'/form'}>
                   Отзывы
                 </Link>
               </Nav.Link>
            </Nav>
      </div>
            

    </Navbar>
   </>
 

    

    

/*
    <div>
      <Navbar>
          <img class="Navbar-img" src="../avatar2.jpg" alt="#" />
          <Nav className="me-auto">
            <Nav.Link>
              <Link to={'/'}>
              Главная
              </Link>
            </Nav.Link>
             <Nav.Link> 
            <Link to={'/favorites'}>
              Каталог
            </Link>
             </Nav.Link>
             <Nav.Link>
              <Link to={'/description'}>
              Описание
              </Link>
              </Nav.Link>
             <Nav.Link>
               <Link  to={'/form'}>
              Отзывы
            </Link>
             </Nav.Link>
          </Nav>
      </Navbar>
  
      
    </div>

    */
  )

}

export default Header