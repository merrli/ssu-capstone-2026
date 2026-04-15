import React, {useEffect, useState} from 'react';
import getUserInfo from '../utilities/decodeJwt';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import ReactNavbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';

export default function NavBar() {
    const [user, setUser] = useState({});
    useEffect(() => {
        setUser(getUserInfo());}, []);

    return (
        <ReactNavbar bg = "dark" variant = "dark">
            <Container>
                <Nav className = "me-auto">
                    <Nav.Link as={Link} to="/home">Home</Nav.Link>
                    <Nav.Link as={Link} to="/match">Match</Nav.Link>
                    <Nav.Link as={Link} to="/">Housing Information</Nav.Link>
                    <Nav.Link as={Link} to="/">Profile</Nav.Link>
                </Nav>
            </Container>
        </ReactNavbar>
    );
}