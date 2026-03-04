import { NavLink } from 'react-router-dom';
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';

function NavBar() {
  return (
    <Navbar bg="secondary" variant="dark" expand="lg" className="p-3 mb-4">
      <Navbar.Brand href="/">ALEXANDER'S WHACK API CLOTHES</Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav>
          <Nav.Link as={NavLink} to="/home" activeclassname="active">
            Home
          </Nav.Link>
          <Nav.Link as={NavLink} to="/products" activeclassname="active">
            Products
          </Nav.Link>
          <Nav.Link as={NavLink} to="/contact" activeclassname="active">
            Contact
          </Nav.Link>
          <NavDropdown title="Product Adjustments" id="basic-nav-dropdown">
            <NavDropdown.Item href="/products">View a Product</NavDropdown.Item>
            <NavDropdown.Item href="/products/add">Add a Product</NavDropdown.Item>
            <NavDropdown.Item href="/EditProducts">Edit a Product</NavDropdown.Item>
          </NavDropdown>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}

export default NavBar;