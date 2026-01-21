import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';


function Header() {
  return (
    <div >

         <Navbar className="bg-info">
        <Container>
          <Navbar.Brand href="#home">
           <i class="fa-solid fa-book fa-xl" style={{color: '#040f15ff'}}></i>
           <b className='text-white'> Task Managing App</b>
          </Navbar.Brand>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header