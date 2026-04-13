import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Navbar, Nav, Container, Badge, NavDropdown, Button } from 'react-bootstrap';
import { FaShoppingCart, FaUser, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const AppNavbar = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { cart } = useCart();
  const cartCount = cart?.reduce((t, i) => t + i.quantity, 0) || 0;

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4">
          <span className="text-danger">Alloy</span>Wheels
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            {[12, 14, 16, 18, 20].map(s => (
              <Nav.Link key={s} as={Link} to={`/collections/${s}-inch`}>{s}"</Nav.Link>
            ))}
          </Nav>

          <Nav className="align-items-center gap-2">
            <Nav.Link as={Link} to="/cart" className="position-relative">
              <FaShoppingCart size={20} />
              {cartCount > 0 && (
                <Badge bg="danger" pill className="position-absolute" style={{ top: -4, right: -6, fontSize: 10 }}>
                  {cartCount}
                </Badge>
              )}
            </Nav.Link>

            {isAuthenticated ? (
              <NavDropdown
                title={<><FaUser className="me-1" />{user?.name?.split(' ')[0] || 'User'}</>}
                align="end"
                id="user-dropdown"
              >
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={() => { logout(); navigate('/'); }} className="text-danger">
                  <FaSignOutAlt className="me-2" />Logout
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <Link to="/login">
                <Button variant="danger" size="sm" className="rounded-pill px-3">Login</Button>
              </Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
