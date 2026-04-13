import React from 'react';
import { Navbar, Nav, NavDropdown, Badge } from 'react-bootstrap';
import { FaBars, FaBell, FaUserCircle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminHeader = ({ onMenuClick }) => {
  const { user, adminUser, adminLogout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    adminLogout();
    navigate('/admin/login');
  };

  return (
    <Navbar bg="white" className="shadow-sm px-3 py-2 border-bottom" style={{ minHeight: 64 }}>
      <button
        onClick={onMenuClick}
        className="btn btn-light me-3"
      >
        <FaBars />
      </button>

      <Navbar.Brand className="fw-bold text-danger me-auto">
        Alloy<span className="text-dark">Hub</span> Admin
      </Navbar.Brand>

      <Nav className="align-items-center gap-2">
        <NavDropdown
          title={<><FaBell size={18} /><Badge bg="danger" pill className="ms-1" style={{ fontSize: 9 }}>3</Badge></>}
          align="end"
          id="notifications-dropdown"
        >
          <NavDropdown.Item className="small">New order received</NavDropdown.Item>
          <NavDropdown.Item className="small">Low stock alert</NavDropdown.Item>
          <NavDropdown.Item className="small">New user registered</NavDropdown.Item>
        </NavDropdown>

        <NavDropdown
          title={<><FaUserCircle size={22} className="me-1" /><span className="small">{adminUser?.name || 'Admin'}</span></>}
          align="end"
          id="profile-dropdown"
        >
          <NavDropdown.Item className="text-danger" onClick={handleLogout}>
            Logout
          </NavDropdown.Item>
        </NavDropdown>
      </Nav>
    </Navbar>
  );
};

export default AdminHeader;
