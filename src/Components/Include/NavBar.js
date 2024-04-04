import React from 'react';
import { Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import './NavBar.css';
import CultureCompassIconNBG from '../Images/CCLogoNBG.png';
import SearchBar from './SearchBar';
import DropdownMenu from './DropdownMenu';

function NavBar() {
  return (
    <Navbar expand="lg" className=" bg-light-green custom-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" className="custom-brand"> <img src={CultureCompassIconNBG} alt="Culture Compass Icon" className="brand-icon" /><strong className="custom-brand-text">Culture Compass</strong>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav" className="navbar-collapse">
          {/* <Nav className="me-auto">
          </Nav> */}
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/" className="custom-nav-link"><strong>Home</strong></Nav.Link>
            <Nav.Link as={Link} to="/surveys" className="custom-nav-link"><strong>Surveys</strong></Nav.Link>
            <Nav.Link as={Link} to="/scoreboard" className="custom-nav-link"><strong>Scoreboard</strong></Nav.Link>
          </Nav>
          <div className='searchBar'>
            {/* Include the SearchBar component here */}
            <SearchBar className="custom-search-bar" />
            <DropdownMenu className="dropdown-countries-button"></DropdownMenu>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
