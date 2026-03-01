import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

import {Person,BagFill,HeartFill} from "react-bootstrap-icons"

function Header() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        
        <img  style={{width:50}} src="https://static.vecteezy.com/system/resources/previews/000/585/194/non_2x/reading-book-logo-and-symbols-silhouette-illustration-black-vector.jpg" alt="" />
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
        <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link style={{fontWeight:"bold", color:"darkblue"}} href="/">Readly</Nav.Link>
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="#action2">Categories</Nav.Link>
            <Nav.Link href="#action2">Authors</Nav.Link>
            <Nav.Link href="/ebookform">Sell your books</Nav.Link>
            <Nav.Link href="/listbooks">Book list</Nav.Link>
            
            </Nav>
            
            <Nav
            className="ms-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Browse Books?"
              className="me-2"
              aria-label="Search"
            />
            </Form>
            <Nav.Link href="#action2"> <BagFill/> </Nav.Link>
            <Nav.Link href="#action2"> <HeartFill/> </Nav.Link>
            <Nav.Link href="#action2"> <Person/> </Nav.Link>
           
            </Nav>
            
        </Navbar.Collapse>
      </Container>
    </Navbar>
    
  );
}

export default Header;