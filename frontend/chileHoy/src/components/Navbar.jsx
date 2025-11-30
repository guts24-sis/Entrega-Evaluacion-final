import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

function NavBar() {
return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
    <Container>
        <Navbar.Brand as={Link} to="/">Chile Hoy</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Inicio </Nav.Link>
            <Nav.Link as={Link} to="/indicadores">Indicadores </Nav.Link>
            <Nav.Link as={Link} to="/about"> Sobre Nosotros</Nav.Link>
            <Nav.Link as={Link} to="/contacto"> Contacto</Nav.Link>
        </Nav>
        </Navbar.Collapse>
    </Container>
    </Navbar>
);
}

export default NavBar;
